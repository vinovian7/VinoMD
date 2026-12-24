import { getDatabase } from "../../src/lib/vino-database.js";
import { getPlanName } from "../../src/lib/vino-plan-limits.js";

const pluginConfig = {
  name: "addmybalance",
  alias: ["claimbalance", "probalance"],
  category: "rpg",
  description: "Premium menambahkan balance virtual ke saldo sendiri",
  usage: ".addmybalance <jumlah>",
  example: ".addmybalance 100000",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 0,
  energi: 0,
  isEnabled: true,
};

async function handler(m) {
  const db = getDatabase();
  const user = db.getUser(m.sender);

  if (getPlanName(user, m.isOwner, m.isPremium) !== "premium" && !m.isOwner) {
    return m.reply("Fitur menambah balance sendiri hanya tersedia untuk plan Premium.");
  }

  if (!user?.isRegistered) {
    return m.reply(`Daftar terlebih dahulu dengan \`${m.prefix}daftar\`.`);
  }

  const amountText = (m.args || []).find((arg) => /^\d+$/.test(arg));
  const amount = Number(amountText);
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    return m.reply(
      `Masukkan jumlah positif yang valid.\nContoh: \`${m.prefix}addmybalance 100000\``,
    );
  }

  const previousBalance = db.getBalance(m.sender);
  const balance = db.updateBalance(m.sender, amount);
  const added = balance - previousBalance;
  db.save();

  if (added <= 0) {
    return m.reply("Saldo sudah mencapai batas maksimum balance virtual.");
  }

  return m.reply(
    `✅ Balance virtual ditambahkan: *${added.toLocaleString("id-ID")}*\n` +
      `💳 Saldo sekarang: *${balance.toLocaleString("id-ID")}*` +
      (added < amount
        ? "\nSaldo sudah mencapai batas maksimum balance virtual."
        : ""),
  );
}

export { pluginConfig as config, handler };
