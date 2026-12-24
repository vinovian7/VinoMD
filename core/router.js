import { createSockShim, normalizeMessage } from "./compat.js";
import { isOwner } from "./config.js";
import {
  getPlugin,
  getPluginCount,
  getCommandsByCategoryForPlatform,
  isPluginAvailableOnPlatform,
} from "./plugin-loader.js";

/**
 * Buat objek core yang dibagikan ke setiap adapter.
 */
export function createCore({ legacyConfig = {}, platformConfig = {}, db = null, getUptime = () => 0 } = {}) {
  const adapters = new Map();

  function registerAdapter(name, adapter) {
    adapters.set(name, adapter);
  }

  function getAdapter(name) {
    return adapters.get(name) || null;
  }

  function getMenuByCategory(platform = "whatsapp") {
    return getCommandsByCategoryForPlatform(platform, platformConfig);
  }

  function buildPlatformMenuText(platform = "whatsapp", prefix = ".") {
    const categories = getCommandsByCategoryForPlatform(platform, platformConfig);
    const entries = Object.entries(categories).sort(([a], [b]) => a.localeCompare(b));
    if (entries.length === 0) {
      return `Belum ada plugin yang tersedia untuk platform ${platform}.`;
    }

    const totalCommands = entries.reduce((sum, [, cmds]) => sum + cmds.length, 0);
    const botName = legacyConfig?.bot?.name || "Bot";
    const lines = [
      `${botName} - MENU (${platform.toUpperCase()})`,
      `Total fitur tersedia: ${totalCommands}`,
      "",
    ];

    for (const [cat, cmds] of entries) {
      lines.push(`[${cat.toUpperCase()}]`);
      lines.push(cmds.map((cmd) => `${prefix}${cmd}`).join(", "));
      lines.push("");
    }

    if (platform === "telegram") {
      lines.push("Tip: Gunakan /id untuk melihat User ID & Chat ID kamu.");
    }

    return lines.join("\n").trim();
  }

  /**
   * Bangun context handler sesuai format asli plugin bot ini:
   *   export { pluginConfig as config, handler }
   *   handler(m, { sock, conn, m, args, text, command, prefix, config, db, uptime, plugins, ... })
   * `conn` hanyalah alias tambahan untuk shim `sock`.
   */
  function buildContext(rawMessage, adapter, rawSock = null, extra = {}) {
    const platform = adapter?.name || rawMessage?.platform || "whatsapp";
    const sock = createSockShim(adapter, rawSock);
    const m = normalizeMessage(rawMessage, adapter);

    if (m.isOwner === undefined) {
      m.isOwner = isOwner(m.normalizedSender || m.sender, legacyConfig, platformConfig);
    }

    const prefix = m.prefix || legacyConfig?.command?.prefix || ".";
    const context = {
      sock,
      conn: sock,
      m,
      args: m.args || [],
      text: m.text || "",
      command: m.command || "",
      prefix,
      config: legacyConfig,
      platformConfig,
      platform,
      adapter,
      db,
      uptime: typeof getUptime === "function" ? getUptime() : 0,
      plugins: {
        count: extra.pluginCount ?? getPluginCount(),
      },
      jadibotId: extra.jadibotId || null,
      isJadibot: Boolean(extra.isJadibot),
    };

    return { m, context };
  }

  /**
   * Jalankan plugin berdasarkan nama/alias command dengan guard platform, owner, & try/catch.
   */
  async function dispatchCommand(rawMessage, adapter, rawSock = null, extra = {}) {
    const platform = adapter?.name || rawMessage?.platform || "whatsapp";
    const commandName = String(rawMessage?.command || extra.command || "").trim().toLowerCase();
    if (!commandName) return { handled: false, reason: "empty_command" };

    const plugin = extra.plugin || getPlugin(commandName);
    if (!plugin) return { handled: false, reason: "not_found" };

    const { m, context } = buildContext(rawMessage, adapter, rawSock, extra);

    if (!isPluginAvailableOnPlatform(plugin, platform, platformConfig)) {
      await m.reply(
        `Maaf, fitur ${commandName} hanya tersedia di WhatsApp.`,
      );
      return { handled: true, skipped: true, reason: "platform_restricted" };
    }

    if (plugin.config?.isOwner && !m.isOwner) {
      await m.reply("Maaf, perintah ini hanya untuk owner bot.");
      return { handled: true, skipped: true, reason: "owner_only" };
    }

    try {
      const handlerFn =
        typeof plugin.handler === "function"
          ? plugin.handler
          : typeof plugin.default === "function"
            ? plugin.default
            : typeof plugin.default?.handler === "function"
              ? plugin.default.handler
              : null;

      if (!handlerFn) {
        return { handled: false, reason: "invalid_handler" };
      }

      await handlerFn(m, context);
      return { handled: true, plugin: plugin.config?.name || commandName };
    } catch (error) {
      console.error(`[ROUTER:${platform}] Error pada plugin "${commandName}":`, error);
      try {
        await m.reply(`Terjadi error saat menjalankan ${commandName}: ${error.message}`);
      } catch {}
      return { handled: true, error };
    }
  }

  return {
    legacyConfig,
    platformConfig,
    db,
    registerAdapter,
    getAdapter,
    getMenuByCategory,
    buildPlatformMenuText,
    buildContext,
    dispatchCommand,
    isOwner: (senderId) => isOwner(senderId, legacyConfig, platformConfig),
    isPluginAvailableOnPlatform: (plugin, platform) =>
      isPluginAvailableOnPlatform(plugin, platform, platformConfig),
  };
}
