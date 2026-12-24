import { normalizeUserId } from "./config.js";

/**
 * Ubah mention @628xxx pada teks agar sesuai format platform tujuan.
 * Jika platform tidak mendukung mention native, ubah menjadi teks biasa tanpa mention rusak.
 */
export function formatMentions(text, mentions = [], adapter = null) {
  const value = String(text ?? "");
  if (!adapter || adapter.name === "whatsapp") {
    return value;
  }

  if (typeof adapter.formatMention === "function" && mentions?.length) {
    let result = value;
    for (const jid of mentions) {
      const bare = String(jid).split("@")[0].split(":")[0];
      if (!bare) continue;
      result = result.replaceAll(`@${bare}`, adapter.formatMention(jid));
    }
    return result;
  }

  // Untuk platform seperti Telegram, ubah "@628xxxxxxxxxx" menjadi teks nomor biasa
  // supaya tidak dianggap mention username rusak.
  return value.replace(/@(\d{8,15})\b/g, "$1");
}

/**
 * Ekstrak teks dari payload interactive/buttons/viewOnce/template khas WhatsApp
 * agar bisa dikirim sebagai teks biasa di platform non-WhatsApp tanpa crash.
 */
export function extractInteractiveText(payload) {
  if (!payload) return "";
  if (typeof payload === "string") return payload;

  const lines = [];
  const seen = new Set();

  function add(text) {
    if (typeof text !== "string") return;
    const trimmed = text.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    lines.push(trimmed);
  }

  function walk(node, depth = 0) {
    if (!node || typeof node !== "object" || depth > 8) return;
    if (Array.isArray(node)) {
      for (const item of node) walk(item, depth + 1);
      return;
    }

    if (typeof node.text === "string") add(node.text);
    if (typeof node.caption === "string") add(node.caption);
    if (typeof node.contentText === "string") add(node.contentText);
    if (typeof node.footerText === "string") add(node.footerText);
    if (typeof node.title === "string" && depth > 1) add(node.title);
    if (typeof node.displayText === "string") add(`• ${node.displayText}`);
    if (typeof node.body?.text === "string") add(node.body.text);
    if (typeof node.footer?.text === "string") add(node.footer.text);
    if (typeof node.header?.title === "string") add(node.header.title);

    for (const key of [
      "viewOnceMessage",
      "viewOnceMessageV2",
      "ephemeralMessage",
      "message",
      "interactiveMessage",
      "buttonsMessage",
      "templateMessage",
      "hydratedTemplate",
      "listMessage",
      "nativeFlowMessage",
      "buttons",
      "sections",
      "rows",
    ]) {
      if (node[key]) walk(node[key], depth + 1);
    }
  }

  walk(payload);
  return lines.join("\n").trim();
}

/**
 * Kirim media dengan fallback berurutan:
 * tipe asli (mis. sticker) -> image/video -> document/file -> teks penjelasan singkat.
 */
async function sendMediaWithFallback(adapter, chatId, source, opts = {}) {
  const caps = adapter.capabilities || {};
  const requestedType = String(opts.type || "document").toLowerCase();
  const caption = opts.caption || "";
  const fileName = opts.fileName || "file";

  const attemptTypes = [];
  if (requestedType === "sticker") {
    if (caps.sticker) attemptTypes.push("sticker");
    attemptTypes.push(opts.isVideo ? "video" : "image", "document");
  } else if ((requestedType === "audio" || requestedType === "ptt") && !caps.voiceNote) {
    attemptTypes.push("audio", "document");
  } else {
    attemptTypes.push(requestedType);
    if (requestedType !== "document") attemptTypes.push("document");
  }

  let lastError = null;
  for (const type of attemptTypes) {
    try {
      return await adapter.sendMedia(chatId, source, {
        ...opts,
        type,
        caption,
        fileName,
      });
    } catch (error) {
      lastError = error;
    }
  }

  const fallbackText =
    caption ||
    `Maaf, media (${requestedType}) tidak dapat dikirim di platform ${adapter.name || "ini"}.`;
  await adapter.sendText(chatId, fallbackText, { quoted: opts.quoted });
  if (lastError) {
    console.warn(
      `[compat] Fallback teks dipakai di ${adapter.name}: ${lastError.message}`,
    );
  }
  return null;
}

/**
 * Normalisasi objek pesan m agar memiliki properti standar lintas platform
 * tanpa menghapus properti asli WhatsApp.
 */
export function normalizeMessage(rawMessage, adapter = null) {
  const platform = adapter?.name || rawMessage?.platform || "whatsapp";
  const m = rawMessage || {};

  if (!m.platform) m.platform = platform;
  if (m.sender && !m.normalizedSender) {
    m.normalizedSender = normalizeUserId(platform, m.sender);
  }

  if (typeof m.reply !== "function" && adapter) {
    m.reply = async (payload, opts = {}) => {
      if (Buffer.isBuffer(payload)) {
        return sendMediaWithFallback(adapter, m.chat, payload, {
          type: opts.type || "image",
          caption: opts.caption || "",
          quoted: m,
        });
      }
      if (payload && typeof payload === "object" && !Array.isArray(payload)) {
        const sock = createSockShim(adapter);
        return sock.sendMessage(m.chat, payload, { quoted: m, ...opts });
      }
      const formatted = formatMentions(payload, opts?.mentions, adapter);
      return adapter.sendText(m.chat, formatted, { quoted: m, ...opts });
    };
  }

  if (typeof m.react !== "function") {
    m.react = async (emoji) => {
      if (adapter?.capabilities?.reaction && typeof adapter.react === "function") {
        try {
          return await adapter.react(m.chat, emoji, m);
        } catch {
          return null;
        }
      }
      return null;
    };
  }

  if (typeof m.download !== "function") {
    m.download = async () => {
      if (typeof adapter?.downloadMedia === "function") {
        return adapter.downloadMedia(m);
      }
      return null;
    };
  }

  if (m.isGroup === undefined) {
    m.isGroup = typeof m.chat === "string" ? m.chat.endsWith("@g.us") : false;
  }

  return m;
}

/**
 * Buat shim sock yang kompatibel dengan plugin lama.
 * - Untuk WhatsApp: teruskan langsung ke sock asli (Baileys/haidar) TANPA mengubah perilaku.
 * - Untuk platform lain: terjemahkan sendMessage/sendMedia/sendText/sendImageAsSticker/relayMessage/dll
 *   ke method adapter standar dengan fallback aman.
 */
export function createSockShim(adapter, rawSock = null) {
  const platform = adapter?.name || "whatsapp";

  if (platform === "whatsapp" && rawSock) {
    return new Proxy(rawSock, {
      get(target, prop, receiver) {
        const value = Reflect.get(target, prop, receiver);
        if (typeof value === "function") {
          return value.bind(target);
        }
        return value;
      },
    });
  }

  const warnUnsupported = (method) => async () => {
    console.warn(
      `[compat] sock.${method}() tidak didukung di platform ${platform}; diabaikan.`,
    );
    return null;
  };

  return {
    platform,
    user: adapter?.user || { id: `${platform}:bot`, name: "Bot" },

    async sendText(chatId, text, opts = {}) {
      const formatted = formatMentions(text, opts?.mentions, adapter);
      return adapter.sendText(chatId, formatted, opts);
    },

    async sendMedia(chatId, bufferOrUrl, opts = {}) {
      return sendMediaWithFallback(adapter, chatId, bufferOrUrl, opts);
    },

    async sendFile(chatId, bufferOrUrl, fileName = "file", caption = "", quoted = null, opts = {}) {
      return sendMediaWithFallback(adapter, chatId, bufferOrUrl, {
        ...opts,
        fileName,
        caption,
        quoted,
        type: opts.type || "document",
      });
    },

    async sendImageAsSticker(chatId, source, quoted = null, opts = {}) {
      return sendMediaWithFallback(adapter, chatId, source, {
        ...opts,
        type: "sticker",
        isVideo: false,
        quoted,
      });
    },

    async sendVideoAsSticker(chatId, source, quoted = null, opts = {}) {
      return sendMediaWithFallback(adapter, chatId, source, {
        ...opts,
        type: "sticker",
        isVideo: true,
        quoted,
      });
    },

    async sendMessage(chatId, content = {}, opts = {}) {
      if (typeof content === "string") {
        return adapter.sendText(chatId, formatMentions(content, opts?.mentions, adapter), opts);
      }

      if (content.react?.text) {
        if (adapter.capabilities?.reaction && typeof adapter.react === "function") {
          try {
            return await adapter.react(chatId, content.react.text, content.react.key || opts.quoted);
          } catch {
            return null;
          }
        }
        return null;
      }

      const caption = formatMentions(
        content.caption || "",
        content.mentions || content.contextInfo?.mentionedJid || [],
        adapter,
      );

      if (content.sticker) {
        return sendMediaWithFallback(adapter, chatId, content.sticker, {
          type: "sticker",
          caption,
          quoted: opts.quoted,
        });
      }

      if (content.image) {
        return sendMediaWithFallback(adapter, chatId, content.image, {
          type: "image",
          caption,
          quoted: opts.quoted,
        });
      }

      if (content.video) {
        return sendMediaWithFallback(adapter, chatId, content.video, {
          type: "video",
          caption,
          quoted: opts.quoted,
        });
      }

      if (content.audio) {
        return sendMediaWithFallback(adapter, chatId, content.audio, {
          type: content.ptt ? "ptt" : "audio",
          caption,
          quoted: opts.quoted,
        });
      }

      if (content.document) {
        return sendMediaWithFallback(adapter, chatId, content.document, {
          type: "document",
          fileName: content.fileName || "file",
          caption,
          quoted: opts.quoted,
        });
      }

      if (content.text !== undefined) {
        const mentions = content.mentions || content.contextInfo?.mentionedJid || [];
        const formatted = formatMentions(content.text, mentions, adapter);
        return adapter.sendText(chatId, formatted, opts);
      }

      // Payload interactive/buttons/template/list khas WA -> ekstrak teks saja
      const extracted = extractInteractiveText(content);
      if (extracted) {
        return adapter.sendText(chatId, formatMentions(extracted, [], adapter), opts);
      }

      return adapter.sendText(
        chatId,
        `Pesan dengan format ini belum didukung di platform ${platform}.`,
        opts,
      );
    },

    async relayMessage(chatId, message, opts = {}) {
      const extracted = extractInteractiveText(message);
      if (extracted) {
        return adapter.sendText(chatId, formatMentions(extracted, [], adapter), opts);
      }
      console.warn(
        `[compat] sock.relayMessage() tidak memiliki teks yang bisa diekstrak di ${platform}; diabaikan.`,
      );
      return null;
    },

    async profilePictureUrl(jid) {
      if (typeof adapter.profilePictureUrl === "function") {
        return adapter.profilePictureUrl(jid);
      }
      return null;
    },

    async groupMetadata(chatId) {
      if (typeof adapter.groupMetadata === "function") {
        return adapter.groupMetadata(chatId);
      }
      return null;
    },

    waUploadToServer: warnUnsupported("waUploadToServer"),
    groupParticipantsUpdate: warnUnsupported("groupParticipantsUpdate"),
    groupFetchAllParticipating: async () => ({}),
    sendPresenceUpdate: async () => null,
  };
}
