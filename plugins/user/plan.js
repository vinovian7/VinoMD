import { getDatabase } from "../../src/lib/vino-database.js";
import { formatPlanStatus, getPlanStatus } from "../../src/lib/vino-plan-limits.js";

const pluginConfig = {
  name: "plan",
  alias: ["paket", "kuota"],
  category: "user",
  description: "Melihat plan dan sisa kuota command main harian",
  usage: ".plan",
  example: ".plan",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 2,
  energi: 0,
  isEnabled: true,
};

async function handler(m) {
  const db = getDatabase();
  const user = db.getUser(m.sender);
  const status = getPlanStatus(user, m.isOwner, Date.now(), m.isPremium);
  return m.reply(
    `📦 *PLAN & KUOTA*\n\n${formatPlanStatus(status)}\n\n` +
    `🎮 Game (game/RPG/battle): tanpa kuota.\n` +
    `🧰 Main: request yang berhasil memakai kuota harian.\n` +
    `💰 Pro dapat menambah balance sendiri dengan \`.addmybalance <jumlah>\`.\n` +
    `Paket hanya dapat diubah owner bot.`,
  );
}

export { pluginConfig as config, handler };
