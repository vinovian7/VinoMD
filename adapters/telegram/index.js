import path from "path";

export const name = "telegram";

export const capabilities = {
  sticker: true,
  voiceNote: true,
  reaction: true,
  buttons: true,
  editMessage: true,
  quotedReply: true,
  mention: false,
};

const MAX_TEXT_LENGTH = 4096;
const MAX_DOWNLOAD_BYTES = 20 * 1024 * 1024; // 20 MB batas Bot API
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB batas Bot API
const ADMIN_CACHE_TTL_MS = 60 * 1000;

let activeBot = null;
let activeInputFile = null;
let botToken = "";
let botUsername = "";
let shutdownRegistered = false;

const groupCache = new Map();
const rateLimitLogAt = new Map();

function stripPlatformPrefix(id) {
  const str = String(id ?? "").trim();
  return str.startsWith("telegram:") ? str.slice("telegram:".length) : str;
}

function toTelegramId(id) {
  return `telegram:${stripPlatformPrefix(id)}`;
}

/**
 * Pecah teks panjang (>4096 karakter) menjadi beberapa potongan rapi.
 */
export function splitText(text, maxLen = MAX_TEXT_LENGTH) {
  const value = String(text ?? "");
  if (value.length <= maxLen) return [value];

  const chunks = [];
  let remaining = value;
  while (remaining.length > maxLen) {
    let splitIdx = remaining.lastIndexOf("\n", maxLen);
    if (splitIdx < Math.floor(maxLen * 0.5)) {
      splitIdx = remaining.lastIndexOf(" ", maxLen);
    }
    if (splitIdx < 1) splitIdx = maxLen;
    chunks.push(remaining.slice(0, splitIdx).trimEnd());
    remaining = remaining.slice(splitIdx).trimStart();
  }
  if (remaining.length > 0) chunks.push(remaining);
  return chunks;
}

/**
 * Parse command Telegram:
 * - mendukung prefix config (default ".")
 * - mendukung "/menu" dan "/menu@NamaBot"
 */
export function parseTelegramCommand(rawText, defaultPrefix = ".", myUsername = "") {
  const text = String(rawText ?? "").trim();
  if (!text) return null;

  let prefixUsed = "";
  if (text.startsWith("/")) {
    prefixUsed = "/";
  } else if (defaultPrefix && text.startsWith(defaultPrefix)) {
    prefixUsed = defaultPrefix;
  } else if (text.startsWith(".")) {
    prefixUsed = ".";
  } else {
    return null;
  }

  const withoutPrefix = text.slice(prefixUsed.length).trim();
  if (!withoutPrefix) return null;

  const firstSpace = withoutPrefix.search(/\s/);
  const rawToken = firstSpace === -1 ? withoutPrefix : withoutPrefix.slice(0, firstSpace);
  const rest = firstSpace === -1 ? "" : withoutPrefix.slice(firstSpace).trim();

  let command = rawToken;
  if (prefixUsed === "/" && rawToken.includes("@")) {
    const [cmdPart, mentionPart] = rawToken.split("@", 2);
    if (
      myUsername &&
      mentionPart.toLowerCase() !== String(myUsername).toLowerCase()
    ) {
      return null;
    }
    command = cmdPart;
  }

  command = command.trim().toLowerCase();
  if (!command || !/^[a-z0-9_-]+$/.test(command)) return null;

  const args = rest ? rest.split(/\s+/) : [];
  return { prefix: prefixUsed, command, text: rest, args };
}

function handleTelegramError(err, contextLabel = "telegram") {
  const code = err?.error_code ?? err?.response?.error_code;
  if (code === 403) {
    // Bot diblokir oleh user atau dikeluarkan dari grup -> abaikan diam-diam
    return { ignored: true, code: 403 };
  }
  if (code === 429) {
    const retryAfter = err?.parameters?.retry_after ?? 5;
    const now = Date.now();
    const last = rateLimitLogAt.get(contextLabel) || 0;
    if (now - last > 15000) {
      rateLimitLogAt.set(contextLabel, now);
      console.warn(
        `[telegram] Rate limit (429) pada ${contextLabel}, retry_after=${retryAfter}s`,
      );
    }
    return { ignored: true, code: 429, retryAfter };
  }
  console.error(`[telegram] Error (${contextLabel}):`, err?.message || err);
  return { ignored: false, code };
}

function detectMediaType(source, opts = {}) {
  if (opts.type) return String(opts.type).toLowerCase();
  const mime = String(opts.mimetype || "").toLowerCase();
  if (mime.includes("webp")) return "sticker";
  if (mime.startsWith("image/")) return "image";
  if (mime.startsWith("video/")) return "video";
  if (mime.startsWith("audio/")) return opts.ptt ? "ptt" : "audio";

  const ext = path
    .extname(String(opts.fileName || (typeof source === "string" ? source : "")))
    .toLowerCase();
  if (ext === ".webp") return "sticker";
  if ([".jpg", ".jpeg", ".png", ".gif"].includes(ext)) return "image";
  if ([".mp4", ".mkv", ".mov", ".webm"].includes(ext)) return "video";
  if ([".mp3", ".ogg", ".opus", ".wav", ".m4a"].includes(ext)) return "audio";
  return "document";
}

function extractMediaInfo(msg) {
  if (!msg) return null;
  if (Array.isArray(msg.photo) && msg.photo.length > 0) {
    const largest = msg.photo[msg.photo.length - 1];
    return { type: "image", fileId: largest.file_id, fileSize: largest.file_size || 0, fileName: "photo.jpg" };
  }
  if (msg.video) {
    return { type: "video", fileId: msg.video.file_id, fileSize: msg.video.file_size || 0, fileName: msg.video.file_name || "video.mp4" };
  }
  if (msg.document) {
    return { type: "document", fileId: msg.document.file_id, fileSize: msg.document.file_size || 0, fileName: msg.document.file_name || "file" };
  }
  if (msg.sticker) {
    return { type: "sticker", fileId: msg.sticker.file_id, fileSize: msg.sticker.file_size || 0, fileName: msg.sticker.is_video ? "sticker.webm" : "sticker.webp" };
  }
  if (msg.voice) {
    return { type: "ptt", fileId: msg.voice.file_id, fileSize: msg.voice.file_size || 0, fileName: "voice.ogg" };
  }
  if (msg.audio) {
    return { type: "audio", fileId: msg.audio.file_id, fileSize: msg.audio.file_size || 0, fileName: msg.audio.file_name || "audio.mp3" };
  }
  return null;
}

async function resolveUploadBuffer(bufferOrUrl) {
  if (Buffer.isBuffer(bufferOrUrl)) {
    if (bufferOrUrl.length > MAX_UPLOAD_BYTES) {
      throw new Error("FILE_TOO_LARGE_UPLOAD");
    }
    return bufferOrUrl;
  }

  if (typeof bufferOrUrl === "string" && /^https?:\/\//i.test(bufferOrUrl)) {
    const res = await fetch(bufferOrUrl);
    if (!res.ok) {
      throw new Error(`URL_FETCH_FAILED:${res.status}`);
    }
    const contentLength = Number(res.headers.get("content-length") || 0);
    if (contentLength > MAX_UPLOAD_BYTES) {
      throw new Error("FILE_TOO_LARGE_UPLOAD");
    }
    const arr = await res.arrayBuffer();
    const buf = Buffer.from(arr);
    if (buf.length > MAX_UPLOAD_BYTES) {
      throw new Error("FILE_TOO_LARGE_UPLOAD");
    }
    return buf;
  }

  if (bufferOrUrl?.url) {
    return resolveUploadBuffer(bufferOrUrl.url);
  }

  return bufferOrUrl;
}

function getQuotedReplyParams(opts = {}) {
  const replyId =
    opts.quoted?.message_id ??
    opts.quoted?.key?.id ??
    opts.replyToMessageId;
  if (!replyId) return {};
  return { reply_parameters: { message_id: Number(replyId) } };
}

export async function sendText(chatId, text, opts = {}) {
  if (!activeBot) throw new Error("Telegram bot belum aktif");
  const tgChatId = stripPlatformPrefix(chatId);
  const chunks = splitText(String(text ?? ""), MAX_TEXT_LENGTH);
  const replyParams = getQuotedReplyParams(opts);
  let lastMsg = null;

  for (let i = 0; i < chunks.length; i++) {
    try {
      // Plain text tanpa parse_mode agar karakter spesial WA (*, _, `, dll) tidak bikin gagal kirim
      lastMsg = await activeBot.api.sendMessage(
        tgChatId,
        chunks[i],
        i === 0 ? replyParams : {},
      );
    } catch (err) {
      handleTelegramError(err, "sendText");
      break;
    }
  }
  return lastMsg;
}

export async function sendMedia(chatId, bufferOrUrl, opts = {}) {
  if (!activeBot) throw new Error("Telegram bot belum aktif");
  const tgChatId = stripPlatformPrefix(chatId);
  const type = detectMediaType(bufferOrUrl, opts);
  const caption = opts.caption ? String(opts.caption).slice(0, 1024) : undefined;
  const replyParams = getQuotedReplyParams(opts);
  const extra = { ...(caption ? { caption } : {}), ...replyParams };

  let data;
  try {
    data = await resolveUploadBuffer(bufferOrUrl);
  } catch (err) {
    if (err.message === "FILE_TOO_LARGE_UPLOAD") {
      await sendText(
        tgChatId,
        "File terlalu besar untuk dikirim ke Telegram (batas maksimal 50 MB).",
        opts,
      );
      return null;
    }
    console.warn(`[telegram] Gagal mengambil media URL/buffer: ${err.message}`);
    await sendText(
      tgChatId,
      "Maaf, gagal mengambil media dari sumbernya untuk dikirim ke Telegram.",
      opts,
    );
    return null;
  }

  const fileName =
    opts.fileName ||
    (type === "sticker"
      ? opts.isVideo ? "sticker.webm" : "sticker.webp"
      : type === "image"
        ? "image.jpg"
        : type === "video"
          ? "video.mp4"
          : type === "ptt"
            ? "voice.ogg"
            : type === "audio"
              ? "audio.mp3"
              : "file");

  const input =
    Buffer.isBuffer(data) && activeInputFile
      ? new activeInputFile(data, fileName)
      : data;

  try {
    if (type === "sticker") {
      try {
        return await activeBot.api.sendSticker(tgChatId, input, replyParams);
      } catch (stickerErr) {
        console.warn(`[telegram] sendSticker fallback ke media biasa: ${stickerErr.message}`);
        const fallbackInput =
          Buffer.isBuffer(data) && activeInputFile
            ? new activeInputFile(data, opts.isVideo ? "media.mp4" : "media.png")
            : data;
        if (opts.isVideo) {
          return await activeBot.api.sendVideo(tgChatId, fallbackInput, extra);
        }
        return await activeBot.api.sendPhoto(tgChatId, fallbackInput, extra);
      }
    }
    if (type === "image") {
      return await activeBot.api.sendPhoto(tgChatId, input, extra);
    }
    if (type === "video") {
      return await activeBot.api.sendVideo(tgChatId, input, extra);
    }
    if (type === "ptt") {
      return await activeBot.api.sendVoice(tgChatId, input, extra);
    }
    if (type === "audio") {
      return await activeBot.api.sendAudio(tgChatId, input, extra);
    }
    return await activeBot.api.sendDocument(tgChatId, input, extra);
  } catch (err) {
    handleTelegramError(err, `sendMedia:${type}`);
    throw err;
  }
}

export async function downloadMedia(messageOrInfo) {
  if (!activeBot) throw new Error("Telegram bot belum aktif");
  const info = messageOrInfo?.fileId
    ? messageOrInfo
    : messageOrInfo?._media || extractMediaInfo(messageOrInfo?._raw || messageOrInfo);
  if (!info?.fileId) {
    throw new Error("Pesan tidak mengandung media yang dapat diunduh.");
  }
  if (info.fileSize && info.fileSize > MAX_DOWNLOAD_BYTES) {
    throw new Error("File terlalu besar untuk diunduh dari Telegram (maksimal 20 MB).");
  }

  const file = await activeBot.api.getFile(info.fileId);
  if (file.file_size && file.file_size > MAX_DOWNLOAD_BYTES) {
    throw new Error("File terlalu besar untuk diunduh dari Telegram (maksimal 20 MB).");
  }
  if (!file.file_path) {
    throw new Error("Telegram tidak mengembalikan path file.");
  }

  const url = `https://api.telegram.org/file/bot${botToken}/${file.file_path}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Gagal mengunduh file Telegram (HTTP ${res.status}).`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_DOWNLOAD_BYTES) {
    throw new Error("File terlalu besar untuk diunduh dari Telegram (maksimal 20 MB).");
  }
  return buf;
}

export async function react(chatId, emoji, targetMessage) {
  if (!activeBot) return null;
  const tgChatId = stripPlatformPrefix(chatId);
  const messageId = targetMessage?.message_id ?? targetMessage?.key?.id;
  if (!messageId || !emoji) return null;
  try {
    await activeBot.api.setMessageReaction(tgChatId, Number(messageId), [
      { type: "emoji", emoji: String(emoji) },
    ]);
  } catch {
    // Emoji tidak didukung Telegram -> abaikan diam-diam
    return null;
  }
  return true;
}

export async function profilePictureUrl(userId) {
  if (!activeBot) return null;
  const tgUserId = Number(stripPlatformPrefix(userId));
  if (!Number.isFinite(tgUserId)) return null;
  try {
    const photos = await activeBot.api.getUserProfilePhotos(tgUserId, { limit: 1 });
    if (!photos.total_count) return null;
    const fileId = photos.photos[0][photos.photos[0].length - 1].file_id;
    const file = await activeBot.api.getFile(fileId);
    return file.file_path
      ? `https://api.telegram.org/file/bot${botToken}/${file.file_path}`
      : null;
  } catch {
    return null;
  }
}

export async function groupMetadata(chatId) {
  if (!activeBot) return null;
  const tgChatId = stripPlatformPrefix(chatId);
  const cached = groupCache.get(tgChatId);
  if (cached && Date.now() - cached.ts < ADMIN_CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    const [chat, admins] = await Promise.all([
      activeBot.api.getChat(tgChatId),
      activeBot.api.getChatAdministrators(tgChatId).catch(() => []),
    ]);
    const data = {
      id: toTelegramId(chat.id),
      subject: chat.title || "",
      desc: chat.description || "",
      participants: admins.map((a) => ({
        id: toTelegramId(a.user.id),
        admin: a.status === "creator" ? "superadmin" : "admin",
        name: [a.user.first_name, a.user.last_name].filter(Boolean).join(" "),
      })),
      adminIds: new Set(admins.map((a) => String(a.user.id))),
    };
    groupCache.set(tgChatId, { ts: Date.now(), data });
    return data;
  } catch (err) {
    handleTelegramError(err, "groupMetadata");
    return null;
  }
}

/**
 * Bangun objek pesan m standar dari pesan Telegram (bisa dipanggil dari unit test mock).
 */
export function buildTelegramMessage(msg, parsed, adapter, meta = null) {
  const rawChatId = String(msg.chat?.id ?? "");
  const rawUserId = String(msg.from?.id ?? "");
  const pushName = [msg.from?.first_name, msg.from?.last_name]
    .filter(Boolean)
    .join(" ")
    .trim() || msg.from?.username || "User";

  const isGroup = msg.chat?.type === "group" || msg.chat?.type === "supergroup";
  const isAdmin = Boolean(isGroup && meta?.adminIds?.has(rawUserId));
  const mediaInfo = extractMediaInfo(msg);

  let quoted = null;
  if (msg.reply_to_message) {
    const q = msg.reply_to_message;
    const qMedia = extractMediaInfo(q);
    quoted = {
      message_id: q.message_id,
      key: { id: String(q.message_id), remoteJid: toTelegramId(q.chat?.id ?? rawChatId) },
      chat: toTelegramId(q.chat?.id ?? rawChatId),
      sender: toTelegramId(q.from?.id ?? ""),
      pushName: [q.from?.first_name, q.from?.last_name].filter(Boolean).join(" ").trim(),
      text: q.text || q.caption || "",
      isMedia: Boolean(qMedia),
      isImage: qMedia?.type === "image",
      isVideo: qMedia?.type === "video",
      isAudio: qMedia?.type === "audio" || qMedia?.type === "ptt",
      isSticker: qMedia?.type === "sticker",
      _media: qMedia,
      _raw: q,
      download: async () => adapter.downloadMedia({ _media: qMedia, _raw: q }),
    };
  }

  return {
    platform: "telegram",
    message_id: msg.message_id,
    key: { id: String(msg.message_id), remoteJid: toTelegramId(rawChatId), fromMe: false },
    chat: toTelegramId(rawChatId),
    sender: toTelegramId(rawUserId),
    normalizedSender: toTelegramId(rawUserId),
    pushName,
    body: msg.text || msg.caption || "",
    text: parsed?.text ?? "",
    prefix: parsed?.prefix ?? ".",
    command: parsed?.command ?? "",
    args: parsed?.args ?? [],
    isCommand: Boolean(parsed),
    isGroup,
    isAdmin,
    groupMetadata: meta,
    isMedia: Boolean(mediaInfo),
    isImage: mediaInfo?.type === "image",
    isVideo: mediaInfo?.type === "video",
    isAudio: mediaInfo?.type === "audio" || mediaInfo?.type === "ptt",
    isSticker: mediaInfo?.type === "sticker",
    quoted,
    mentionedJid: [],
    _media: mediaInfo,
    _raw: msg,
  };
}

/**
 * Handler pesan masuk Telegram (dipisahkan agar mudah diuji dengan mock tanpa token asli).
 */
export function createTelegramMessageHandler({ adapter, core, myUsername = "" }) {
  const defaultPrefix = core?.legacyConfig?.command?.prefix || ".";

  return async function handleIncoming(msg) {
    if (!msg || !msg.chat || msg.from?.is_bot) return { handled: false, reason: "ignored" };

    const rawText = msg.text || msg.caption || "";
    const parsed = parseTelegramCommand(rawText, defaultPrefix, myUsername);
    if (!parsed) return { handled: false, reason: "not_command" };

    const isGroup = msg.chat?.type === "group" || msg.chat?.type === "supergroup";
    const meta = isGroup ? await adapter.groupMetadata(String(msg.chat.id)) : null;
    const m = buildTelegramMessage(msg, parsed, adapter, meta);

    // Command bawaan khusus Telegram: /id dan .id
    if (parsed.command === "id") {
      const userId = stripPlatformPrefix(m.sender);
      const chatId = stripPlatformPrefix(m.chat);
      const text =
        `ID Telegram Kamu:\n` +
        `User ID: ${userId}\n` +
        `Chat ID: ${chatId}\n\n` +
        `Untuk menjadikan dirimu owner Telegram, isi di config.json:\n` +
        `"ownerIds": ["${userId}"]`;
      await adapter.sendText(m.chat, text, { quoted: m });
      return { handled: true, builtin: "id" };
    }

    // Menu Telegram yang otomatis menyembunyikan plugin khusus WA & import haidar
    if (parsed.command === "menu" || parsed.command === "allmenu") {
      const menuText = core.buildPlatformMenuText("telegram", parsed.prefix);
      await adapter.sendText(m.chat, menuText, { quoted: m });
      return { handled: true, builtin: "menu" };
    }

    return core.dispatchCommand(m, adapter, null);
  };
}

/**
 * Jalankan adapter Telegram (mode long polling, NON-BLOCKING terhadap adapter lain).
 */
export async function start(cfg, core) {
  const token = String(cfg?.token || "").trim();
  if (!token) {
    console.error(
      "[telegram] Token kosong di config.json (platforms.telegram.token). Adapter Telegram tidak dijalankan.",
    );
    return null;
  }

  const ownerIds = Array.isArray(cfg?.ownerIds) ? cfg.ownerIds : [];
  if (ownerIds.length === 0) {
    console.warn(
      "[telegram] Peringatan: platforms.telegram.ownerIds masih kosong. Kirim /id ke bot Telegram lalu masukkan User ID kamu ke config.json.",
    );
  }

  const { Bot, InputFile } = await import("grammy");
  activeInputFile = InputFile;
  botToken = token;

  const bot = new Bot(token);
  activeBot = bot;

  // Verifikasi token dulu tanpa memblokir lama
  const me = await bot.api.getMe();
  botUsername = me.username || "";

  const adapter = {
    name,
    capabilities,
    user: { id: toTelegramId(me.id), name: me.first_name || "Telegram Bot", username: botUsername },
    sendText,
    sendMedia,
    downloadMedia,
    react,
    profilePictureUrl,
    groupMetadata,
  };

  core?.registerAdapter?.(name, adapter);

  const handleIncoming = createTelegramMessageHandler({
    adapter,
    core,
    myUsername: botUsername,
  });

  bot.on("message", async (ctx) => {
    try {
      await handleIncoming(ctx.message);
    } catch (err) {
      handleTelegramError(err, "messageHandler");
    }
  });

  // Error boundary terpusat agar polling tidak mati atau menjatuhkan proses
  bot.catch((err) => {
    handleTelegramError(err.error || err, "bot.catch");
  });

  // Graceful shutdown saat panel mengirim SIGINT/SIGTERM
  if (!shutdownRegistered) {
    shutdownRegistered = true;
    const stopBot = () => {
      try {
        activeBot?.stop();
      } catch {}
    };
    process.once("SIGINT", stopBot);
    process.once("SIGTERM", stopBot);
  }

  // Long polling dijalankan TANPA await agar tidak memblokir adapter lain (mis. WhatsApp / Discord).
  // drop_pending_updates: true agar bot tidak membanjiri grup dengan pesan lama saat baru menyala.
  bot
    .start({
      drop_pending_updates: true,
      onStart: (botInfo) => {
        console.log(`[telegram] Polling aktif sebagai @${botInfo.username}`);
      },
    })
    .catch((err) => {
      handleTelegramError(err, "polling");
    });

  return adapter;
}
