import { getDatabase } from "../../src/lib/vino-database.js";

const pluginConfig = {
  name: "pmblocker",
  alias: ["blockpm", "antipm"],
  category: "owner",
  description: "Blokir chat pribadi (DM) dari non-owner jika aktif",
  usage: ".pmblocker <on|off|status|setmsg teks>",
  example: ".pmblocker on",
  isOwner: true,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const DEFAULT_PM_MSG =
  "⚠️ *PM BLOCKER AKTIF*\n\nMaaf, bot ini tidak melayani chat pribadi. Silakan gunakan bot di dalam grup!";

async function handler(m) {
  const db = getDatabase();
  const args = m.args || [];
  const sub = (args[0] || "").toLowerCase();
  const state = db.setting("pmBlocker") || { enabled: false, message: DEFAULT_PM_MSG };

  if (!sub || !["on", "off", "status", "setmsg"].includes(sub)) {
    return m.reply(
      `🛡️ *PM BLOCKER (Owner)*\n\n` +
        `• Status: *${state.enabled ? "AKTIF ✅" : "NONAKTIF ❌"}*\n\n` +
        `*Perintah:*\n` +
        `• \`${m.prefix || "."}pmblocker on\`\n` +
        `• \`${m.prefix || "."}pmblocker off\`\n` +
        `• \`${m.prefix || "."}pmblocker status\`\n` +
        `• \`${m.prefix || "."}pmblocker setmsg <pesan>\``,
    );
  }

  if (sub === "status") {
    return m.reply(
      `🛡️ *PM Blocker:* *${state.enabled ? "AKTIF ✅" : "NONAKTIF ❌"}*\nPesan: ${state.message || DEFAULT_PM_MSG}`,
    );
  }

  if (sub === "setmsg") {
    const newMsg = args.slice(1).join(" ").trim();
    if (!newMsg) return m.reply(`Contoh: \`${m.prefix || "."}pmblocker setmsg Maaf tidak menerima DM!\``);
    db.setting("pmBlocker", { ...state, message: newMsg });
    await db.save();
    return m.reply("✅ Pesan peringatan PM Blocker diperbarui!");
  }

  const enabled = sub === "on";
  db.setting("pmBlocker", { ...state, enabled });
  await db.save();
  return m.reply(`🛡️ PM Blocker sekarang *${enabled ? "AKTIF ✅" : "NONAKTIF ❌"}*.`);
}

export { pluginConfig as config, handler };
