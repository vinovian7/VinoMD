import { getDatabase } from "../../src/lib/vino-database.js";

const pluginConfig = {
  name: "casino",
  alias: [
    "casinosuite", "diceduel",
    "sicbo", "roulette", "baccarat", "dragontiger",
    "redblack", "suitguess", "wheel", "limbo", "plinko", "oddeven",
    "ganjilgenap", "numberguess", "tebakangka", "fishguess", "mysterybox",
    "balance", "bal",
    "transfercoin", "giftcoin", "tfcoin", "dailybalance", "dailycoin",
    "workcoin", "begcoin", "robcoin"
  ],
  category: "rpg",
  description: "Suite game kasino dan ekonomi balance virtual",
  usage: ".casino <game> <taruhan> [pilihan]",
  example: ".roulette merah 1000",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 2,
  energi: 0,
  isEnabled: true,
};

const fmt = (n) => Number(n || 0).toLocaleString("id-ID");
const rng = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function ensureUser(db, jid) {
  let user = db.getUser(jid);
  if (!user) user = db.setUser(jid, { balance: 0, koin: 0, isRegistered: false });
  if (user.balance === undefined) user.balance = user.koin || 0;
  return user;
}

function settle(db, jid, delta) {
  const next = db.updateBalance(jid, delta);
  db.save();
  return next;
}

function card() {
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const suits = ["♠", "♥", "♦", "♣"];
  const rank = pick(ranks);
  const suit = pick(suits);
  return {
    rank, suit,
    value: rank === "A" ? 1 : ["J", "Q", "K"].includes(rank) ? 10 : parseInt(rank)
  };
}

// Pisahkan taruhan dari pilihan.
// Aturan: angka bulat TERAKHIR = taruhan, sisanya = pilihan.
// Jadi ".roulette 7 1000" -> pilihan "7", taruhan 1000
// ".roulette merah 1000" -> pilihan "merah", taruhan 1000
// ".limbo 2.5 1000" -> pilihan "2.5", taruhan 1000
function parseBetAndChoice(args) {
  const clean = args.map(a => String(a).toLowerCase());
  let betIndex = -1;
  for (let i = clean.length - 1; i >= 0; i--) {
    if (/^\d+$/.test(clean[i])) { betIndex = i; break; }
  }
  if (betIndex === -1) return { bet: 0, choice: clean[0] || "", rest: clean };
  const bet = parseInt(clean[betIndex]);
  const rest = clean.filter((_, i) => i !== betIndex);
  return { bet, choice: rest[0] || "", rest };
}

async function handler(m) {
  const db = getDatabase();
  const command = String(m.command || "casino").toLowerCase();
  const args = m.args || [];
  const user = ensureUser(db, m.sender);

  if (["balance", "saldo", "bal"].includes(command)) {
    return m.reply(`💳 *BALANCE VIRTUAL*\n\nSaldo kamu: *${fmt(db.getBalance(m.sender))}* koin\n> Bukan uang asli`);
  }

  if (["leaderboard", "topbalance", "topbal"].includes(command)) {
    const rows = Object.entries(db.getAllUsers())
      .map(([jid, u]) => ({ jid: jid.includes("@") ? jid : jid + "@s.whatsapp.net", balance: u.balance ?? u.koin ?? 0 }))
      .sort((a, b) => b.balance - a.balance)
      .slice(0, 10);
    let text = `🏆 *TOP 10 BALANCE VIRTUAL*\n\n`;
    rows.forEach((row, i) => {
      text += `${i + 1}. @${row.jid.split("@")[0]} — *${fmt(row.balance)}*\n`;
    });
    return m.reply(text, { mentions: rows.map(r => r.jid) });
  }

  if (["dailybalance", "dailycoin"].includes(command)) {
    const rpg = user.rpg || {};
    const now = Date.now();
    if (now - (rpg.lastCasinoDaily || 0) < 86400000) {
      const left = 86400000 - (now - (rpg.lastCasinoDaily || 0));
      return m.reply(`⏳ Daily balance sudah klaim. Tunggu *${Math.ceil(left / 3600000)} jam* lagi.`);
    }
    rpg.lastCasinoDaily = now;
    rpg.casinoStreak = (rpg.casinoStreak || 0) + 1;
    const reward = 5000 + Math.min(rpg.casinoStreak, 30) * 500;
    const next = db.getBalance(m.sender) + reward;
    db.setUser(m.sender, { rpg, balance: next, koin: next });
    db.save();
    return m.reply(`🎁 *DAILY BALANCE*\n+${fmt(reward)} koin\nStreak: *${rpg.casinoStreak} hari*\n💳 Balance: *${fmt(next)}*`);
  }

  if (["workcoin", "begcoin", "kerja"].includes(command)) {
    const reward = rng(500, 2500);
    const next = settle(db, m.sender, reward);
    return m.reply(`🧹 Kerja selesai. Kamu mendapat *${fmt(reward)}* koin.\nSaldo: *${fmt(next)}*`);
  }

  if (["robcoin", "rampok"].includes(command)) {
    const target = m.mentionedJid?.[0] || m.quoted?.sender;
    if (!target || target === m.sender) return m.reply("Tag user yang ingin dirampok secara virtual.");
    ensureUser(db, target);
    if (Math.random() >= 0.55) {
      const fine = Math.min(rng(500, 2000), db.getBalance(m.sender));
      settle(db, m.sender, -fine);
      return m.reply(`🚔 Rob gagal! Kamu kena denda *${fmt(fine)}* koin.`);
    }
    const stolen = Math.min(rng(500, 3000), db.getBalance(target));
    if (stolen <= 0) return m.reply("Target tidak punya balance.");
    settle(db, target, -stolen);
    settle(db, m.sender, stolen);
    return m.reply(`🥷 Berhasil mengambil *${fmt(stolen)}* koin dari @${target.split("@")[0]} secara virtual.`, { mentions: [target] });
  }

  if (["transfercoin", "giftcoin", "tfcoin"].includes(command)) {
    const { bet: amount } = parseBetAndChoice(args);
    const target = m.mentionedJid?.[0] || m.quoted?.sender;
    if (!target || target === m.sender || amount <= 0) return m.reply("Format: `.transfercoin 500 @user`");
    ensureUser(db, target);
    if (db.getBalance(m.sender) < amount) return m.reply("Balance virtual tidak cukup.");
    settle(db, m.sender, -amount);
    settle(db, target, amount);
    return m.reply(`💸 Transfer *${fmt(amount)}* koin ke @${target.split("@")[0]} berhasil.`, { mentions: [target] });
  }

  if (["casino", "casinosuite"].includes(command)) {
    return m.reply(
      `🎰 *CASINO SUITE*\n` +
      `.slot <bet> | .flip <head/tail> <bet>\n` +
      `.dice <over/under> <target> <bet>\n` +
      `.diceduel <bet> | .sicbo <besar/kecil> <bet>\n` +
      `.roulette <merah/hitam/hijau/0-36> <bet>\n` +
      `.baccarat <player/banker/tie> <bet>\n` +
      `.dragontiger <dragon/tiger/tie> <bet> | .war <bet>\n` +
      `.rps <batu/gunting/kertas> <bet> | .redblack <merah/hitam> <bet>\n` +
      `.suitguess <sekop/hati/keriting/wajik> <bet> | .wheel <bet>\n` +
      `.limbo <targetx> <bet> | .plinko <bet>\n` +
      `.oddeven <ganjil/genap> <bet> | .numberguess <1-50> <bet>\n` +
      `.fishguess <bet> | .mysterybox <bet>\n` +
      `\n💳 .balance | .dailybalance | .leaderboard | .transfercoin`
    );
  }

  const { bet, choice, rest } = parseBetAndChoice(args);
  if (bet <= 0) return m.reply(`Masukkan taruhan. Contoh: \`.${command} 1000\`\nKetik \`.casino\` buat lihat format tiap game.`);
  if (db.getBalance(m.sender) < bet) return m.reply(`Balance tidak cukup. Saldo: *${fmt(db.getBalance(m.sender))}*`);

  let multiplier = 0;
  let detail = "";

  if (["slot", "slots"].includes(command)) {
    const symbols = ["🍒", "🍋", "🍊", "🍇", "💎", "7️⃣"];
    const reels = [pick(symbols), pick(symbols), pick(symbols)];
    detail = `[ ${reels.join(" | ")} ]`;
    if (reels.every(x => x === reels[0])) multiplier = reels[0] === "7️⃣" ? 10 : reels[0] === "💎" ? 5 : 3;
    else if (new Set(reels).size === 2) multiplier = 1.5;

  } else if (["flip", "coinflip"].includes(command)) {
    const normalized = { head: "head", heads: "head", h: "head", tail: "tail", tails: "tail", t: "tail" }[choice];
    if (!normalized) return m.reply("Format: `.flip head 1000` atau `.flip tail 1000`");
    const side = pick(["head", "tail"]);
    multiplier = normalized === side ? 2 : 0;
    detail = `Koin: *${side.toUpperCase()}*`;

  } else if (command === "dice") {
    const mode = choice;
    const target = parseInt(rest[1]);
    if (!["over", "under"].includes(mode) || !Number.isFinite(target) || target < 2 || target > 98) {
      return m.reply("Format: `.dice over 50 1000` (target 2-98)");
    }
    const value = rng(1, 100);
    const win = mode === "over" ? value > target : value < target;
    const chance = mode === "over" ? (100 - target) / 100 : (target - 1) / 100;
    multiplier = win ? Math.max(1.05, 0.95 / chance) : 0;
    detail = `Dadu: *${value}* | Target: ${mode} ${target}`;

  } else if (command === "diceduel") {
    const a = rng(1, 6), b = rng(1, 6);
    multiplier = a > b ? 2 : a === b ? 1 : 0;
    detail = `Kamu ${a} vs Bot ${b}${a === b ? " — seri, taruhan kembali" : ""}`;

  } else if (command === "sicbo") {
    if (!["besar", "kecil"].includes(choice)) return m.reply("Format: `.sicbo besar 1000` atau `.sicbo kecil 1000`");
    const dice = [rng(1, 6), rng(1, 6), rng(1, 6)];
    const total = dice.reduce((a, b) => a + b, 0);
    const win = choice === "besar" ? total >= 11 && total <= 17 : total >= 4 && total <= 10;
    multiplier = win ? 2 : 0;
    detail = `Dadu ${dice.join("-")} | Total ${total}`;

  } else if (command === "roulette") {
    const isNumber = /^\d+$/.test(choice) && parseInt(choice) >= 0 && parseInt(choice) <= 36;
    const isColor = ["merah", "hitam", "hijau"].includes(choice);
    if (!isNumber && !isColor) return m.reply("Format: `.roulette merah 1000` atau `.roulette 7 1000` (angka 0-36)");
    const value = rng(0, 36);
    const reds = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
    const color = value === 0 ? "hijau" : reds.includes(value) ? "merah" : "hitam";
    if (isNumber) multiplier = parseInt(choice) === value ? 36 : 0;
    else multiplier = choice === color ? (color === "hijau" ? 14 : 2) : 0;
    detail = `Angka *${value}* • ${color} | Pilihanmu: ${choice}`;

  } else if (["baccarat", "dragontiger"].includes(command)) {
    const valid = command === "baccarat" ? ["player", "banker", "tie"] : ["dragon", "tiger", "tie"];
    if (!valid.includes(choice)) return m.reply(`Format: \`.${command} ${valid.join("/")} 1000\``);
    const c1 = card(), c2 = card();
    const v1 = c1.value % 10, v2 = c2.value % 10;
    const first = command === "baccarat" ? "player" : "dragon";
    const second = command === "baccarat" ? "banker" : "tiger";
    const winner = v1 === v2 ? "tie" : v1 > v2 ? first : second;
    multiplier = choice === winner ? (winner === "tie" ? 8 : 2) : 0;
    detail = `${first} ${c1.rank}${c1.suit} (${v1}) vs ${second} ${c2.rank}${c2.suit} (${v2}) — menang *${winner}*`;

  } else if (command === "war") {
    const a = rng(2, 14), b = rng(2, 14);
    multiplier = a > b ? 2 : a === b ? 1 : 0;
    detail = `Kartu kamu ${a} vs Bot ${b}${a === b ? " — seri, taruhan kembali" : ""}`;

  } else if (["rps", "suit"].includes(command)) {
    if (!["batu", "gunting", "kertas"].includes(choice)) return m.reply("Format: `.rps batu 1000`");
    const bot = pick(["batu", "gunting", "kertas"]);
    const win = (choice === "batu" && bot === "gunting") || (choice === "gunting" && bot === "kertas") || (choice === "kertas" && bot === "batu");
    multiplier = choice === bot ? 1 : win ? 2 : 0;
    detail = `Kamu *${choice}* vs Bot *${bot}*${choice === bot ? " — seri, taruhan kembali" : ""}`;

  } else if (command === "redblack") {
    if (!["merah", "hitam"].includes(choice)) return m.reply("Format: `.redblack merah 1000`");
    const color = pick(["merah", "hitam"]);
    multiplier = choice === color ? 2 : 0;
    detail = `Kartu: *${color}*`;

  } else if (command === "suitguess") {
    if (!["sekop", "hati", "keriting", "wajik"].includes(choice)) return m.reply("Format: `.suitguess hati 1000`");
    const suit = pick(["sekop", "hati", "keriting", "wajik"]);
    multiplier = choice === suit ? 3.8 : 0;
    detail = `Jenis kartu: *${suit}*`;

  } else if (command === "wheel") {
    multiplier = pick([0, 0, 0.5, 1, 1.5, 2, 5, 10]);
    detail = `Roda berhenti di *${multiplier}x*`;

  } else if (command === "limbo") {
    const target = parseFloat(choice);
    if (!Number.isFinite(target) || target < 1.01 || target > 100) return m.reply("Format: `.limbo 2.5 1000` (target 1.01-100)");
    const crash = Math.min(100, Math.max(1, 0.99 / (1 - Math.random())));
    const result = +crash.toFixed(2);
    multiplier = result >= target ? target : 0;
    detail = `Limbo *${result}x* | Target ${target}x`;

  } else if (command === "plinko") {
    let right = 0;
    const path = [];
    for (let i = 0; i < 6; i++) {
      const goRight = Math.random() < 0.5;
      if (goRight) right++;
      path.push(goRight ? "↘" : "↙");
    }
    const slots = [10, 3, 1.5, 0.5, 0.5, 1.5, 3];
    multiplier = slots[right];
    detail = `Lintasan ${path.join(" ")} | Kotak *${multiplier}x*`;

  } else if (["oddeven", "ganjilgenap"].includes(command)) {
    if (!["ganjil", "genap"].includes(choice)) return m.reply("Format: `.oddeven ganjil 1000`");
    const value = rng(1, 100);
    multiplier = (choice === "ganjil") === (value % 2 === 1) ? 2 : 0;
    detail = `Angka acak: *${value}* (${value % 2 ? "ganjil" : "genap"})`;

  } else if (["numberguess", "tebakangka"].includes(command)) {
    const target = parseInt(choice);
    if (!Number.isFinite(target) || target < 1 || target > 50) return m.reply("Format: `.numberguess 25 1000` (angka 1-50)");
    const value = rng(1, 50);
    multiplier = target === value ? 50 : 0;
    detail = `Angka bot: *${value}* | Tebakanmu: ${target}`;

  } else if (command === "fishguess") {
    const fish = pick(["Ikan Lele", "Ikan Lele", "Ikan Mas", "Ikan Mas", "Ikan Hiu", "Naga Laut"]);
    const map = { "Ikan Lele": 1.2, "Ikan Mas": 2, "Ikan Hiu": 5, "Naga Laut": 20 };
    multiplier = map[fish];
    detail = `Dapat *${fish}* (${multiplier}x)`;

  } else if (command === "mysterybox") {
    const roll = rng(1, 100);
    multiplier = roll <= 55 ? 0 : roll <= 85 ? 1 : roll <= 97 ? 3 : 10;
    detail = multiplier === 0 ? "Kotak berisi sampah (zonk)" : `Isi kotak: *${multiplier}x*`;

  } else {
    return m.reply(`Game \`${command}\` tidak dikenal. Ketik \`.casino\` buat daftarnya.`);
  }

  const payout = Math.floor(bet * multiplier);
  settle(db, m.sender, payout - bet);
  const net = payout - bet;
  const finalBalance = db.getBalance(m.sender);
  const status = net > 0 ? "✅ MENANG" : net === 0 ? "➖ BALIK MODAL" : "❌ KALAH";

  return m.reply(
    `🎲 *HASIL ${command.toUpperCase()}*\n${detail}\n\n` +
    `${status}\n` +
    `Taruhan: ${fmt(bet)} | Payout: ${fmt(payout)}\n` +
    `Saldo bersih: ${net >= 0 ? "+" : ""}${fmt(net)}\n` +
    `💳 Balance: *${fmt(finalBalance)}*`
  );
}

export { pluginConfig as config, handler };