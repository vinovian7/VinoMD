import { getDatabase } from "../../src/lib/vino-database.js";
import config from "../../config.js";

const pluginConfig = {
  name: "aksesbot",
  alias: ["botakses", "botaccess", "accessbot"],
  category: "owner",
  description: "Mengatur siapa dan dari chat mana bot dapat digunakan",
  usage: ".aksesbot <group|private|owner|all>",
  example: ".aksesbot group",
  isOwner: true,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const modeAliases = {
  group: "group",
  grup: "group",
  gc: "group",
  private: "private",
  privat: "private",
  pribadi: "private",
  pc: "private",
  owner: "owner",
  self: "owner",
  all: "all",
  semua: "all",
  public: "all",
};

const modeLabels = {
  group: "Grup saja",
  private: "Private chat saja",
  owner: "Owner saja",
  all: "Semua chat dan pengguna",
};

function getCurrentMode(db) {
  const savedMode = db.setting("chatAccessMode");
  if (Object.hasOwn(modeLabels, savedMode)) return savedMode;
  if (db.setting("onlyGc")) return "group";
  if (db.setting("onlyPc")) return "private";
  if (db.setting("botMode") === "self" || config.mode === "self")
    return "owner";
  return "all";
}

async function handler(m) {
  const db = getDatabase();
  const requestedMode = (m.args?.[0] || "").trim().toLowerCase();

  if (!requestedMode) {
    const currentMode = getCurrentMode(db);
    const options = Object.entries(modeLabels)
      .map(
        ([mode, label]) =>
          `> ${mode === currentMode ? "✅ " : ""}\`${m.prefix}aksesbot ${mode}\` — ${label}`,
      )
      .join("\n");
    return m.reply(`🔐 *Mode akses bot*\n\n${options}`);
  }

  const mode = Object.hasOwn(modeAliases, requestedMode)
    ? modeAliases[requestedMode]
    : null;
  if (!mode) {
    return m.reply(
      `❌ Mode tidak valid.\n\nPilih: \`group\`, \`private\`, \`owner\`, atau \`all\`.`,
    );
  }

  db.setting("chatAccessMode", mode);
  db.setting("onlyGc", false);
  db.setting("onlyPc", false);
  db.save();

  await m.react("✅");
  return m.reply(
    `✅ Mode akses bot diubah menjadi *${modeLabels[mode]}*.\n\n` +
      (mode === "owner"
        ? "Hanya owner yang dapat menggunakan bot."
        : mode === "group"
          ? "Pengguna lain hanya dapat menggunakan bot di grup. Owner tetap dapat mengakses dari chat pribadi."
          : mode === "private"
            ? "Pengguna lain hanya dapat menggunakan bot di chat pribadi. Owner tetap dapat mengakses dari grup."
            : "Semua pengguna dapat menggunakan bot dari grup maupun chat pribadi."),
  );
}

export { pluginConfig as config, handler };
