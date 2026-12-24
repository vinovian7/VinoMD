import { getDatabase } from "../../src/lib/vino-database.js";

const pluginConfig = {
  name: "onlypc",
  alias: ["onlyprivate", "privateonly"],
  category: "owner",
  description: "Toggle mode bot hanya di private chat",
  usage: ".onlypc on/off",
  example: ".onlypc on",
  isOwner: true,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 0,
  isEnabled: true,
};

async function handler(m, { sock }) {
  const db = getDatabase();
  const option = m.text?.toLowerCase()?.trim();

  if (!option) {
    const current =
      db.setting("chatAccessMode") === "private" || db.setting("onlyPc");
    return m.reply(
      `💬 *Only Private*\n\n` +
        `> Status: *${current ? "Aktif ✅" : "Nonaktif ❌"}*\n\n` +
        `*PENGGUNAAN:*\n` +
        `> *${m.prefix}onlypc on* — Bot hanya bisa diakses di private chat\n` +
        `> *${m.prefix}onlypc off* — Bot bisa diakses di mana saja\n\n` +
        `Atur semua mode dengan \`${m.prefix}aksesbot\`.`
    );
  }

  if (option === "on") {
    db.setting("chatAccessMode", "private");
    db.setting("onlyPc", true);
    db.setting("onlyGc", false);
    db.save();
    await m.react("✅");
    return m.reply(
      `💬 *Only Private Aktif*\n\n` +
        `> Bot hanya bisa diakses di private chat\n` +
        `> Mode Only Group dinonaktifkan`
    );
  }

  if (option === "off") {
    db.setting("chatAccessMode", "all");
    db.setting("onlyPc", false);
    db.setting("onlyGc", false);
    db.save();
    await m.react("❌");
    return m.reply(
      `💬 *Only Private Nonaktif*\n\n` +
        `> Bot bisa diakses di mana saja`
    );
  }

  return m.reply(
    `❌ *Opsi Tidak Valid*\n\n> Guvinon *${m.prefix}onlypc on* atau *${m.prefix}onlypc off*`
  );
}

export { pluginConfig as config, handler };
