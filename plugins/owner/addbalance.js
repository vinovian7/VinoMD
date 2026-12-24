import { getDatabase } from "../../src/lib/vino-database.js";

const pluginConfig = {
  name: "addbalance",
  alias: ["givebalance", "setbalance", "setsaldo"],
  category: "owner",
  description: "Memberikan atau mengatur balance virtual user",
  usage: ".addbalance <jumlah> @user",
  example: ".addbalance 100000 @user",
  isOwner: true,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 2,
  energi: 0,
  isEnabled: true,
};

async function handler(m) {
  const db = getDatabase();
  const amount = parseInt((m.args || []).find((arg) => /^-?\d+$/.test(arg)));
  const target = m.mentionedJid?.[0] || m.quoted?.sender || m.sender;

  if (!Number.isFinite(amount) || amount === 0) {
    return m.reply(
      `💰 *KELOLA BALANCE VIRTUAL*\n\n` +
      `> \`.addbalance <jumlah> @user\`\n` +
      `> Tambah: \`.addbalance 100000 @user\`\n` +
      `> Kurangi: \`.addbalance -10000 @user\``,
    );
  }

  db.getUser(target) || db.setUser(target, { isRegistered: true, balance: 0, koin: 0 });
  const balance = db.updateBalance(target, amount);
  db.save();

  await m.react("✅");
  return m.reply(
    `✅ Balance virtual ${amount >= 0 ? "ditambahkan" : "dikurangi"} *${Math.abs(amount).toLocaleString("id-ID")}*\n` +
    `👤 @${target.split("@")[0]}\n` +
    `💳 Saldo sekarang: *${balance.toLocaleString("id-ID")}*`,
    { mentions: [target] },
  );
}

export { pluginConfig as config, handler };
