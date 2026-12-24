import path from "path";

export const name = "discord";

export const capabilities = {
  sticker: false,
  voiceNote: false,
  reaction: true,
  buttons: false,
  editMessage: true,
  quotedReply: true,
  mention: false,
};

const MAX_TEXT_LENGTH = 2000;
const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB batas upload server biasa
const GUILD_CACHE_TTL_MS = 60 * 1000;
const EMPTY_CONTENT_WARN_THRESHOLD = 3;

let activeClient = null;
let AttachmentBuilderCtor = null;
let shutdownRegistered = false;
let emptyContentStreak = 0;
let messageContentWarned = false;

const guildCache = new Map();
const permissionWarnedChannels = new Set();

function stripPlatformPrefix(id) {
  const str = String(id ?? "").trim();
  return str.startsWith("discord:") ? str.slice("discord:".length) : str;
}

function toDiscordId(id) {
  return `discord:${stripPlatformPrefix(id)}`;
}

/**
 * Bangun allowedMentions yang aman:
 * - parse: [] -> @everyone, @here, dan mention liar dari teks TIDAK PERNAH aktif.
 * - users: hanya ID eksplisit yang dikirim lewat opsi mentions.
 */
export function buildSafeAllowedMentions(explicitMentions = []) {
  const users = [
    ...new Set(
      (Array.isArray(explicitMentions) ? explicitMentions : [])
        .map((id) => stripPlatformPrefix(id).replace(/[^\d]/g, ""))
        .filter((id) => /^\d{15,22}$/.test(id)),
    ),
  ];
  return { parse: [], users, repliedUser: false };
}

/**
 * Pecah teks panjang (>2000 karakter) menjadi beberapa potongan rapi.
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
 * Parse command prefix Discord (tanpa slash command).
 */
export function parseDiscordCommand(rawText, defaultPrefix = ".") {
  const text = String(rawText ?? "").trim();
  if (!text) return null;

  let prefixUsed = "";
  if (defaultPrefix && text.startsWith(defaultPrefix)) {
    prefixUsed = defaultPrefix;
  } else if (text.startsWith(".")) {
    prefixUsed = ".";
  } else {
    return null;
  }

  const withoutPrefix = text.slice(prefixUsed.length).trim();
  if (!withoutPrefix) return null;

  const firstSpace = withoutPrefix.search(/\s/);
  const command = (
    firstSpace === -1 ? withoutPrefix : withoutPrefix.slice(0, firstSpace)
  )
    .trim()
    .toLowerCase();
  if (!command || !/^[a-z0-9_-]+$/.test(command)) return null;

  const rest = firstSpace === -1 ? "" : withoutPrefix.slice(firstSpace).trim();
  const args = rest ? rest.split(/\s+/) : [];
  return { prefix: prefixUsed, command, text: rest, args };
}

function handleDiscordError(err, contextLabel = "discord", channelId = "") {
  const code = err?.code;
  if (code === 10008) {
    // Unknown Message (pesan sudah dihapus) -> abaikan diam-diam
    return { ignored: true, code };
  }
  if (code === 50013 || code === 50001) {
    // Missing Permissions / Missing Access -> log sekali per channel lalu diam
    const key = `${code}:${channelId || contextLabel}`;
    if (!permissionWarnedChannels.has(key)) {
      permissionWarnedChannels.add(key);
      console.warn(
        `[discord] Tidak punya izin/akses (${code}) di ${channelId || contextLabel}; pesan diabaikan.`,
      );
    }
    return { ignored: true, code };
  }
  console.error(`[discord] Error (${contextLabel}):`, err?.message || err);
  return { ignored: false, code };
}

function detectFileName(source, opts = {}) {
  if (opts.fileName) return String(opts.fileName);
  const type = String(opts.type || "").toLowerCase();
  const mime = String(opts.mimetype || "").toLowerCase();

  if (typeof source === "string") {
    try {
      const cleanPath = source.split("?")[0];
      const base = path.basename(cleanPath);
      if (base && base.includes(".")) return base;
    } catch {}
  }

  if (type === "image" || mime.startsWith("image/")) {
    return mime.includes("png") ? "image.png" : mime.includes("webp") ? "image.webp" : "image.jpg";
  }
  if (type === "video" || mime.startsWith("video/")) return "video.mp4";
  if (type === "audio" || type === "ptt" || mime.startsWith("audio/")) return "audio.mp3";
  return "file";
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
    const buf = Buffer.from(await res.arrayBuffer());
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

async function resolveChannel(chatId) {
  if (!activeClient) throw new Error("Discord client belum aktif");
  const channelId = stripPlatformPrefix(chatId);
  return (
    activeClient.channels.cache.get(channelId) ||
    (await activeClient.channels.fetch(channelId))
  );
}

export async function sendText(chatId, text, opts = {}) {
  const channelId = stripPlatformPrefix(chatId);
  const chunks = splitText(String(text ?? ""), MAX_TEXT_LENGTH);
  const allowedMentions = buildSafeAllowedMentions(opts.mentions);
  const replyObj = opts.quoted?._raw;
  let lastSent = null;

  try {
    const channel = await resolveChannel(channelId);
    if (!channel || typeof channel.send !== "function") return null;

    for (let i = 0; i < chunks.length; i++) {
      const payload = {
        content: chunks[i],
        allowedMentions,
      };
      if (i === 0 && replyObj && typeof replyObj.reply === "function") {
        try {
          lastSent = await replyObj.reply({
            ...payload,
            failIfNotExists: false,
          });
          continue;
        } catch (err) {
          const handled = handleDiscordError(err, "reply", channelId);
          if (handled.code === 50013 || handled.code === 50001) return null;
        }
      }
      lastSent = await channel.send(payload);
    }
  } catch (err) {
    handleDiscordError(err, "sendText", channelId);
  }

  return lastSent;
}

export async function sendMedia(chatId, bufferOrUrl, opts = {}) {
  const channelId = stripPlatformPrefix(chatId);
  let data;
  try {
    data = await resolveUploadBuffer(bufferOrUrl);
  } catch (err) {
    if (err.message === "FILE_TOO_LARGE_UPLOAD") {
      await sendText(
        channelId,
        "File terlalu besar untuk dikirim ke Discord (batas server biasa 25 MB).",
        opts,
      );
      return null;
    }
    console.warn(`[discord] Gagal mengambil media URL/buffer: ${err.message}`);
    await sendText(
      channelId,
      "Maaf, gagal mengambil media dari sumbernya untuk dikirim ke Discord.",
      opts,
    );
    return null;
  }

  const fileName = detectFileName(bufferOrUrl, opts);
  const attachment = AttachmentBuilderCtor
    ? new AttachmentBuilderCtor(data, { name: fileName })
    : { attachment: data, name: fileName };

  const content = opts.caption ? String(opts.caption).slice(0, MAX_TEXT_LENGTH) : undefined;
  const payload = {
    ...(content ? { content } : {}),
    files: [attachment],
    allowedMentions: buildSafeAllowedMentions(opts.mentions),
  };

  try {
    const replyObj = opts.quoted?._raw;
    if (replyObj && typeof replyObj.reply === "function") {
      return await replyObj.reply({ ...payload, failIfNotExists: false });
    }
    const channel = await resolveChannel(channelId);
    if (!channel || typeof channel.send !== "function") return null;
    return await channel.send(payload);
  } catch (err) {
    handleDiscordError(err, "sendMedia", channelId);
    return null;
  }
}

export async function downloadMedia(messageOrAttachment) {
  const raw = messageOrAttachment?._raw || messageOrAttachment;
  const firstAttachment =
    raw?.attachments?.first?.() ||
    (Array.isArray(raw?.attachments) ? raw.attachments[0] : null) ||
    messageOrAttachment?._attachment;

  if (!firstAttachment?.url) {
    throw new Error("Pesan tidak mengandung attachment yang dapat diunduh.");
  }
  if (firstAttachment.size && firstAttachment.size > MAX_UPLOAD_BYTES) {
    throw new Error("File terlalu besar untuk diproses (maksimal 25 MB).");
  }

  const res = await fetch(firstAttachment.url);
  if (!res.ok) {
    throw new Error(`Gagal mengunduh attachment Discord (HTTP ${res.status}).`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_UPLOAD_BYTES) {
    throw new Error("File terlalu besar untuk diproses (maksimal 25 MB).");
  }
  return buf;
}

export async function react(chatId, emoji, targetMessage) {
  const raw = targetMessage?._raw;
  if (!raw || typeof raw.react !== "function" || !emoji) return null;
  try {
    await raw.react(String(emoji));
    return true;
  } catch {
    // Emoji custom WA / tidak dikenal Discord -> abaikan diam-diam
    return null;
  }
}

export async function profilePictureUrl(userId) {
  if (!activeClient) return null;
  const discordUserId = stripPlatformPrefix(userId);
  try {
    const user = await activeClient.users.fetch(discordUserId);
    return user.displayAvatarURL({ extension: "png", size: 512 });
  } catch {
    return null;
  }
}

export async function groupMetadata(guildOrChannelId) {
  if (!activeClient) return null;
  const id = stripPlatformPrefix(guildOrChannelId);
  const cached = guildCache.get(id);
  if (cached && Date.now() - cached.ts < GUILD_CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    let guild = activeClient.guilds.cache.get(id);
    if (!guild) {
      const ch = activeClient.channels.cache.get(id);
      guild = ch?.guild || null;
    }
    if (!guild) return null;

    const admins = [];
    for (const member of guild.members?.cache?.values?.() || []) {
      const perms = member.permissions;
      if (perms?.has?.("Administrator") || perms?.has?.("ManageGuild")) {
        admins.push({
          id: toDiscordId(member.id),
          admin: perms.has("Administrator") ? "superadmin" : "admin",
          name: member.displayName || member.user?.username || "",
        });
      }
    }

    const data = {
      id: toDiscordId(guild.id),
      subject: guild.name || "",
      size: guild.memberCount || 0,
      participants: admins,
    };
    guildCache.set(id, { ts: Date.now(), data });
    return data;
  } catch {
    return null;
  }
}

/**
 * Bangun objek pesan m standar dari pesan Discord.
 */
export async function buildDiscordMessage(message, parsed, adapter) {
  const isGroup = Boolean(message.guild);
  const member = message.member;
  const perms = member?.permissions;
  const isAdmin = Boolean(
    isGroup && (perms?.has?.("Administrator") || perms?.has?.("ManageGuild")),
  );

  const meta = isGroup && message.guild
    ? await adapter.groupMetadata(message.guild.id)
    : null;

  const firstAtt =
    message.attachments?.first?.() ||
    (Array.isArray(message.attachments) ? message.attachments[0] : null);
  const mime = String(firstAtt?.contentType || "").toLowerCase();

  let quoted = null;
  if (message.reference?.messageId && typeof message.channel?.messages?.fetch === "function") {
    try {
      const refMsg = await message.channel.messages.fetch(message.reference.messageId);
      if (refMsg) {
        const refAtt =
          refMsg.attachments?.first?.() ||
          (Array.isArray(refMsg.attachments) ? refMsg.attachments[0] : null);
        const refMime = String(refAtt?.contentType || "").toLowerCase();
        quoted = {
          message_id: refMsg.id,
          key: { id: String(refMsg.id), remoteJid: toDiscordId(refMsg.channelId) },
          chat: toDiscordId(refMsg.channelId),
          sender: toDiscordId(refMsg.author?.id || ""),
          pushName: refMsg.member?.displayName || refMsg.author?.username || "",
          text: refMsg.content || "",
          isMedia: Boolean(refAtt),
          isImage: refMime.startsWith("image/"),
          isVideo: refMime.startsWith("video/"),
          isAudio: refMime.startsWith("audio/"),
          isSticker: false,
          _attachment: refAtt,
          _raw: refMsg,
          download: async () => adapter.downloadMedia({ _attachment: refAtt, _raw: refMsg }),
        };
      }
    } catch {
      // Pesan yang di-reply sudah dihapus atau tidak bisa di-fetch -> biarkan quoted = null
      quoted = null;
    }
  }

  const mentionedUsers = [];
  if (message.mentions?.users) {
    const iter =
      typeof message.mentions.users.values === "function"
        ? message.mentions.users.values()
        : message.mentions.users;
    for (const u of iter) {
      if (u?.id) mentionedUsers.push(toDiscordId(u.id));
    }
  }

  return {
    platform: "discord",
    message_id: message.id,
    key: { id: String(message.id), remoteJid: toDiscordId(message.channelId), fromMe: false },
    chat: toDiscordId(message.channelId),
    sender: toDiscordId(message.author?.id || ""),
    normalizedSender: toDiscordId(message.author?.id || ""),
    pushName:
      member?.displayName ||
      message.author?.globalName ||
      message.author?.username ||
      "User",
    body: message.content || "",
    text: parsed?.text ?? "",
    prefix: parsed?.prefix ?? ".",
    command: parsed?.command ?? "",
    args: parsed?.args ?? [],
    isCommand: Boolean(parsed),
    isGroup,
    isAdmin,
    groupMetadata: meta,
    isMedia: Boolean(firstAtt),
    isImage: mime.startsWith("image/"),
    isVideo: mime.startsWith("video/"),
    isAudio: mime.startsWith("audio/"),
    isSticker: false,
    quoted,
    mentionedJid: mentionedUsers,
    _attachment: firstAtt,
    _raw: message,
  };
}

/**
 * Handler pesan masuk Discord (dipisahkan agar mudah diuji dengan mock tanpa token asli).
 */
export function createDiscordMessageHandler({ adapter, core }) {
  const defaultPrefix = core?.legacyConfig?.command?.prefix || ".";

  return async function handleIncoming(message) {
    if (!message || message.author?.bot) return { handled: false, reason: "bot_ignored" };
    if (activeClient?.user?.id && message.author?.id === activeClient.user.id) {
      return { handled: false, reason: "self_ignored" };
    }

    const rawText = String(message.content || "");
    const hasAttachment = Boolean(
      message.attachments?.size > 0 || (Array.isArray(message.attachments) && message.attachments.length > 0),
    );
    const hasEmbed = Boolean(Array.isArray(message.embeds) && message.embeds.length > 0);

    // Deteksi indikasi MessageContent intent belum aktif di Developer Portal
    if (message.guild && !rawText.trim() && !hasAttachment && !hasEmbed) {
      emptyContentStreak++;
      if (!messageContentWarned && emptyContentStreak >= EMPTY_CONTENT_WARN_THRESHOLD) {
        messageContentWarned = true;
        console.warn(
          "[discord] Peringatan: Bot menerima beberapa pesan kosong di server. Kemungkinan Message Content Intent belum diaktifkan di Discord Developer Portal (Bot -> Privileged Gateway Intents -> Message Content Intent).",
        );
      }
      return { handled: false, reason: "empty_content" };
    }
    if (rawText.trim()) emptyContentStreak = 0;

    const parsed = parseDiscordCommand(rawText, defaultPrefix);
    if (!parsed) return { handled: false, reason: "not_command" };

    const m = await buildDiscordMessage(message, parsed, adapter);

    // Command bawaan khusus Discord: .id
    if (parsed.command === "id") {
      const userId = stripPlatformPrefix(m.sender);
      const channelId = stripPlatformPrefix(m.chat);
      const guildId = message.guild?.id || "(DM)";
      const text =
        `ID Discord Kamu:\n` +
        `User ID: ${userId}\n` +
        `Channel ID: ${channelId}\n` +
        `Guild ID: ${guildId}\n\n` +
        `Untuk menjadikan dirimu owner Discord, isi di config.json:\n` +
        `"ownerIds": ["${userId}"]`;
      await adapter.sendText(m.chat, text, { quoted: m });
      return { handled: true, builtin: "id" };
    }

    // Menu Discord otomatis menyembunyikan plugin khusus WA & import haidar
    if (parsed.command === "menu" || parsed.command === "allmenu") {
      const menuText = core.buildPlatformMenuText("discord", parsed.prefix);
      await adapter.sendText(m.chat, menuText, { quoted: m });
      return { handled: true, builtin: "menu" };
    }

    return core.dispatchCommand(m, adapter, null);
  };
}

/**
 * Jalankan adapter Discord (NON-BLOCKING terhadap adapter lain, hemat RAM).
 */
export async function start(cfg, core) {
  const token = String(cfg?.token || "").trim();
  if (!token) {
    console.error(
      "[discord] Token kosong di config.json (platforms.discord.token). Adapter Discord tidak dijalankan.",
    );
    return null;
  }

  const ownerIds = Array.isArray(cfg?.ownerIds) ? cfg.ownerIds : [];
  if (ownerIds.length === 0) {
    console.warn(
      "[discord] Peringatan: platforms.discord.ownerIds masih kosong. Kirim .id di Discord lalu masukkan User ID kamu ke config.json.",
    );
  }

  const {
    Client,
    GatewayIntentBits,
    Partials,
    Options,
    Events,
    AttachmentBuilder,
  } = await import("discord.js");

  AttachmentBuilderCtor = AttachmentBuilder;

  // Intents minimal sesuai kebutuhan (tanpa GuildPresences)
  // Cache dibatasi + sweepers berkala agar hemat RAM saat jalan bareng WA & Telegram
  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.DirectMessages,
      GatewayIntentBits.MessageContent,
      GatewayIntentBits.GuildMembers,
    ],
    partials: [Partials.Channel],
    allowedMentions: { parse: [], repliedUser: false },
    makeCache: Options.cacheWithLimits({
      MessageManager: 25,
      PresenceManager: 0,
      ReactionManager: 0,
      ReactionUserManager: 0,
      GuildEmojiManager: 0,
      GuildStickerManager: 0,
      GuildInviteManager: 0,
      GuildScheduledEventManager: 0,
      StageInstanceManager: 0,
      VoiceStateManager: 0,
      AutoModerationRuleManager: 0,
      ThreadMemberManager: 0,
    }),
    sweepers: {
      messages: { interval: 300, lifetime: 600 },
      users: {
        interval: 600,
        filter: () => (user) => user.id !== client.user?.id,
      },
    },
  });

  activeClient = client;

  const adapter = {
    name,
    capabilities,
    user: { id: "discord:bot", name: "Discord Bot" },
    sendText,
    sendMedia,
    downloadMedia,
    react,
    profilePictureUrl,
    groupMetadata,
  };

  core?.registerAdapter?.(name, adapter);

  const handleIncoming = createDiscordMessageHandler({ adapter, core });

  client.once(Events.ClientReady, (readyClient) => {
    adapter.user = {
      id: toDiscordId(readyClient.user.id),
      name: readyClient.user.tag || readyClient.user.username,
    };
    console.log(`[discord] Login berhasil sebagai ${readyClient.user.tag}`);
  });

  client.on(Events.MessageCreate, async (message) => {
    try {
      await handleIncoming(message);
    } catch (err) {
      handleDiscordError(err, "MessageCreate", message?.channelId);
    }
  });

  client.on(Events.Error, (err) => handleDiscordError(err, "client.error"));
  client.on(Events.ShardError, (err) => handleDiscordError(err, "shardError"));

  if (!shutdownRegistered) {
    shutdownRegistered = true;
    const stopClient = () => {
      try {
        activeClient?.destroy();
      } catch {}
    };
    process.once("SIGINT", stopClient);
    process.once("SIGTERM", stopClient);
  }

  // Login dijalankan TANPA await agar tidak memblokir adapter lain (WA / Telegram).
  client.login(token).catch((err) => {
    console.error(`[discord] Gagal login (token salah atau diblokir): ${err.message}`);
    try {
      client.destroy();
    } catch {}
  });

  return adapter;
}
