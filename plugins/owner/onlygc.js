import { getDatabase } from "../../src/lib/vino-database.js";

const pluginConfig = {
  name: "onlygc",
  alias: ["onlygroup", "grouponly"],
  category: "owner",
  description: "Toggle mode bot hanya di grup",
  usage: ".onlygc on/off",
  example: ".onlygc on",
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
      db.setting("chatAccessMode") === "group" || db.setting("onlyGc");
    return m.reply(
      `🏘️ *Only Group*\n\n` +
        `> Status: *${current ? "Aktif ✅" : "Nonaktif ❌"}*\n\n` +
        `*PENGGUNAAN:*\n` +
        `> *${m.prefix}onlygc on* — Bot hanya bisa diakses di grup\n` +
        `> *${m.prefix}onlygc off* — Bot bisa diakses di mana saja\n\n` +
        `Atur semua mode dengan \`${m.prefix}aksesbot\`.`
    );
  }

  if (option === "on") {
    db.setting("chatAccessMode", "group");
    db.setting("onlyGc", true);
    db.setting("onlyPc", false);
    db.save();
    await m.react("✅");
    return m.reply(
      `🏘️ *Only Group Aktif*\n\n` +
        `> Bot hanya bisa diakses di grup\n` +
        `> Mode Only Private dinonaktifkan`
    );
  }

  if (option === "off") {
    db.setting("chatAccessMode", "all");
    db.setting("onlyGc", false);
    db.setting("onlyPc", false);
    db.save();
    await m.react("❌");
    return m.reply(
      `🏘️ *Only Group Nonaktif*\n\n` +
        `> Bot bisa diakses di mana saja`
    );
  }

  return m.reply(
    `❌ *Opsi Tidak Valid*\n\n> Guvinon *${m.prefix}onlygc on* atau *${m.prefix}onlygc off*`
  );
}

export { pluginConfig as config, handler };
