import config from "../../config.js";
import { startConnection } from "../../src/connection.js";
import {
  messageHandler,
  groupHandler,
  messageUpdateHandler,
  groupSettingsHandler,
  handleAntiRemoveFromUpsert,
} from "../../src/handler.js";
import { getDatabase } from "../../src/lib/vino-database.js";
import {
  initScheduler,
  loadScheduledMessages,
  startGroupScheduleChecker,
  startSewaChecker,
} from "../../src/lib/vino-scheduler.js";
import { handleAntiTagSW } from "../../src/lib/vino-group-protection.js";
import { startMemoryMonitor } from "../../src/lib/vino-memory-monitor.js";
import { startTempCleaner } from "../../src/lib/vino-temp-cleaner.js";
import {
  logger,
  c,
  spinText,
  logConnection,
  divider,
} from "../../src/lib/vino-logger.js";

let activeSock = null;

export const capabilities = {
  sticker: true,
  voiceNote: true,
  reaction: true,
  buttons: true,
  editMessage: true,
  quotedReply: true,
  mention: true,
};

export const name = "whatsapp";

export async function sendText(chatId, text, opts = {}) {
  if (!activeSock) throw new Error("WhatsApp socket belum terhubung");
  const content = { text: String(text ?? "") };
  if (Array.isArray(opts.mentions) && opts.mentions.length > 0) {
    content.mentions = opts.mentions;
  }
  return activeSock.sendMessage(chatId, content, opts.quoted ? { quoted: opts.quoted } : {});
}

export async function sendMedia(chatId, bufferOrUrl, opts = {}) {
  if (!activeSock) throw new Error("WhatsApp socket belum terhubung");
  const type = String(opts.type || "document").toLowerCase();
  const payload =
    typeof bufferOrUrl === "string" ? { url: bufferOrUrl } : bufferOrUrl;

  if (type === "sticker") {
    return activeSock.sendImageAsSticker(chatId, bufferOrUrl, opts.quoted || null, opts);
  }
  if (type === "image") {
    return activeSock.sendMessage(
      chatId,
      { image: payload, caption: opts.caption || "" },
      opts.quoted ? { quoted: opts.quoted } : {},
    );
  }
  if (type === "video") {
    return activeSock.sendMessage(
      chatId,
      { video: payload, caption: opts.caption || "" },
      opts.quoted ? { quoted: opts.quoted } : {},
    );
  }
  if (type === "audio" || type === "ptt") {
    return activeSock.sendMessage(
      chatId,
      { audio: payload, ptt: type === "ptt" },
      opts.quoted ? { quoted: opts.quoted } : {},
    );
  }
  return activeSock.sendMessage(
    chatId,
    {
      document: payload,
      fileName: opts.fileName || "file",
      caption: opts.caption || "",
    },
    opts.quoted ? { quoted: opts.quoted } : {},
  );
}

export async function downloadMedia(message) {
  if (typeof message?.download === "function") {
    return message.download();
  }
  throw new Error("Pesan WhatsApp tidak memiliki method download()");
}

export async function react(chatId, emoji, targetMessage) {
  if (!activeSock) return null;
  const key = targetMessage?.key || targetMessage;
  if (!key) return null;
  return activeSock.sendMessage(chatId, { react: { text: emoji, key } });
}

export async function profilePictureUrl(jid) {
  if (!activeSock) return null;
  return activeSock.profilePictureUrl(jid, "image").catch(() => null);
}

export async function groupMetadata(chatId) {
  if (!activeSock) return null;
  return activeSock.groupMetadata(chatId).catch(() => null);
}

export function getSocket() {
  return activeSock;
}

/**
 * Jalankan adapter WhatsApp membungkus src/connection.js & src/handler.js apa adanya.
 * Path session (storage/<folderName || "session">) tidak diubah sama sekali.
 */
export async function start(cfg, core) {
  const adapter = {
    name,
    capabilities,
    sendText,
    sendMedia,
    downloadMedia,
    react,
    profilePictureUrl,
    groupMetadata,
  };

  core?.registerAdapter?.(name, adapter);

  await spinText("network", "Opening WhatsApp connection tunnel...", {
    duration: 900,
    tone: "accent",
  });
  logConnection("connecting", "Establishing session and handshake protocol");
  console.log("");

  await startConnection({
    onRawMessage: async (msg, sock) => {
      activeSock = sock;
      try {
        const db = getDatabase();
        await handleAntiTagSW(msg, sock, db);
      } catch (error) {}
    },

    onMessage: async (msg, sock) => {
      activeSock = sock;
      let timeoutId;
      try {
        const handlerPromise = messageHandler(msg, sock);
        const timeoutPromise = new Promise((_, reject) => {
          timeoutId = setTimeout(
            () => reject(new Error("Handler timeout")),
            60000,
          );
        });
        await Promise.race([handlerPromise, timeoutPromise]);
      } catch (error) {
        if (error.message === "Handler timeout") {
          logger.warn(
            "HANDLER",
            `Message handler timed out for ${msg.key?.id || "unknown message"}`,
          );
        } else {
          logger.error("HANDLER", error.message);
          if (config.dev?.debugLog) console.error(c.gray(error.stack));
        }
      } finally {
        if (timeoutId) clearTimeout(timeoutId);
      }
    },

    onGroupUpdate: async (update, sock) => {
      activeSock = sock;
      try {
        await groupHandler(update, sock);
      } catch (error) {
        logger.error("GROUP", error.message);
      }
    },

    onMessageUpdate: async (updates, sock) => {
      activeSock = sock;
      try {
        await messageUpdateHandler(updates, sock);
      } catch (error) {
        logger.error("MSG", error.message);
      }
    },

    onGroupSettingsUpdate: async (update, sock) => {
      activeSock = sock;
      try {
        await groupSettingsHandler(update, sock);
      } catch (error) {
        logger.error("GROUP", error.message);
      }
    },

    onStubMessage: async (msg, sock) => {
      activeSock = sock;
      try {
        const db = getDatabase();
        await handleAntiRemoveFromUpsert(msg, sock, db);
      } catch (error) {
        logger.error("ANTIDELETE", error.message);
      }
    },

    onConnectionUpdate: async (update, sock) => {
      activeSock = sock;
      if (update.connection === "open") {
        logConnection("connected", sock.user?.name || "Bot");
        loadScheduledMessages(sock);
        startGroupScheduleChecker(sock);
        startSewaChecker(sock);
        initScheduler(config, sock);

        try {
          const { getAllJadibotSessions, restartJadibotSession } =
            await import("../../src/lib/vino-jadibot-manager.js");
          const sessions = getAllJadibotSessions();
          if (sessions.length > 0) {
            logger.info("JADIBOT", `Restoring ${sessions.length} session(s)`);
            for (const session of sessions) {
              try {
                await restartJadibotSession(sock, session.id);
                await new Promise((r) => setTimeout(r, 3000));
              } catch (e) {
                logger.error(
                  "JADIBOT",
                  `Failed restore ${session.id}: ${e.message}`,
                );
              }
            }
          }
        } catch (e) {
          logger.error("JADIBOT", `Gagal memulihkan: ${e.message}`);
        }

        const devLabel = config.dev?.enabled ? ` ${c.yellow("• dev")}` : "";
        startMemoryMonitor();
        startTempCleaner();
        logger.success("ready", `All subsystems are fully operational${devLabel}`);
        divider();
      }
    },
  });

  return adapter;
}
