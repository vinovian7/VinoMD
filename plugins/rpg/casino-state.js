import { getDatabase } from "../../src/lib/vino-database.js";

const pluginConfig = {
  name: "casinostate",
  alias: ["bj", "hit", "stand", "double", "mines", "buka", "cashout", "hilo", "hi", "lo", "achievement"],
  category: "rpg",
  description: "Game kasino sesi aktif dan bank balance virtual",
  usage: ".bj <bet>",
  example: ".bj 100",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 2,
  energi: 0,
  isEnabled: true,
};

const sessions = global.casinoStateSessions || (global.casinoStateSessions = new Map());
const fmt = (n) => Number(n || 0).toLocaleString("id-ID");
const rng = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function user(db, jid) {
  return db.getUser(jid) || db.setUser(jid, { balance: 0, koin: 0 });
}

function balance(db, jid) {
  return db.getBalance(jid);
}

function add(db, jid, amount) {
  const result = db.updateBalance(jid, amount);
  db.save();
  return result;
}

function rankCard() {
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  return ranks[rng(0, ranks.length - 1)];
}

function blackjackValue(cards) {
  let total = 0;
  let aces = 0;
  for (const card of cards) {
    if (card === "A") { aces++; total += 11; }
    else if (["J", "Q", "K"].includes(card)) total += 10;
    else total += parseInt(card);
  }
  while (total > 21 && aces > 0) { total -= 10; aces--; }
  return total;
}

async function handler(m) {
  const db = getDatabase();
  const command = String(m.command || "").toLowerCase();
  const args = m.args || [];
  const jid = m.sender;

  if (["bank", "deposit", "withdraw"].includes(command)) {
    const u = user(db, jid);
    u.rpg ||= {};
    u.rpg.bank ||= 0;
    const amount = parseInt(args.find((v) => /^\d+$/.test(v))) || 0;
    if (command === "bank") {
      return m.reply(`🏦 *BANK VIRTUAL*\nTunai: *${fmt(balance(db, jid))}*\nDeposito: *${fmt(u.rpg.bank)}*\n\n.deposit <jumlah>\n.withdraw <jumlah>`);
    }
    if (amount <= 0) return m.reply(`Format: \`.${command} <jumlah>\``);
    if (command === "deposit") {
      if (balance(db, jid) < amount) return m.reply("Balance tunai tidak cukup.");
      add(db, jid, -amount);
      u.rpg.bank += amount;
      db.setUser(jid, u);
      db.save();
      return m.reply(`🏦 Deposit *${fmt(amount)}* koin berhasil.`);
    }
    if (u.rpg.bank < amount) return m.reply("Saldo bank tidak cukup.");
    u.rpg.bank -= amount;
    db.setUser(jid, u);
    add(db, jid, amount);
    return m.reply(`🏦 Withdraw *${fmt(amount)}* koin berhasil.`);
  }

  if (command === "achievement") {
    const u = user(db, jid);
    const wins = u.rpg?.casinoWins || 0;
    const losses = u.rpg?.casinoLosses || 0;
    let title = "Pejuang Koin";
    if (balance(db, jid) >= 1000000) title = "Sultan Grup";
    else if (wins >= 20) title = "Hoki Parah";
    else if (losses >= 20) title = "Raja Rungkad";
    return m.reply(`🏅 *GELAR*\n${title}\nMenang: ${wins}\nKalah: ${losses}\nSaldo: ${fmt(balance(db, jid))}`);
  }

  if (["bj", "blackjack"].includes(command)) {
    const bet = parseInt(args[0]);
    if (!bet || bet <= 0) return m.reply("Format: `.bj <bet>`");
    if (balance(db, jid) < bet) return m.reply("Balance tidak cukup.");
    add(db, jid, -bet);
    const session = { type: "bj", bet, player: [rankCard(), rankCard()], bot: [rankCard(), rankCard()] };
    sessions.set(jid, session);
    const value = blackjackValue(session.player);
    if (value === 21) {
      sessions.delete(jid);
      const payout = bet * 3;
      add(db, jid, payout);
      return m.reply(`🃏 *BLACKJACK!*\nKartu: ${session.player.join(" ")}\nMenang *${fmt(payout)}* koin.`);
    }
    return m.reply(`🃏 *BLACKJACK*\nKartu kamu: ${session.player.join(" ")} = *${value}*\nBot: ${session.bot[0]} ?\nGunakan \`.hit\`, \`.stand\`, atau \`.double\``);
  }

  if (["hit", "stand", "double"].includes(command)) {
    const session = sessions.get(jid);
    if (!session || session.type !== "bj") return m.reply("Tidak ada sesi Blackjack. Mulai dengan `.bj <bet>`.");
    if (command === "double") {
      if (balance(db, jid) < session.bet) {
        sessions.delete(jid);
        return m.reply("Balance tidak cukup untuk double.");
      }
      add(db, jid, -session.bet);
      session.bet *= 2;
      session.player.push(rankCard());
      session.bot.push(rankCard());
      command === "double";
    }
    if (command === "hit") session.player.push(rankCard());

    let pv = blackjackValue(session.player);
    if (command === "hit" && pv < 21) {
      return m.reply(`🃏 Kartu: ${session.player.join(" ")} = *${pv}*\nLanjut \`.hit\`, \`.stand\`, atau \`.double\``);
    }

    while (blackjackValue(session.bot) < 17) session.bot.push(rankCard());
    const bv = blackjackValue(session.bot);
    sessions.delete(jid);
    const u = user(db, jid);
    u.rpg ||= {};
    let won = pv <= 21 && (pv > bv || bv > 21);
    let payout = won ? session.bet * 2 : 0;
    if (won) add(db, jid, payout);
    u.rpg.casinoWins = (u.rpg.casinoWins || 0) + (won ? 1 : 0);
    u.rpg.casinoLosses = (u.rpg.casinoLosses || 0) + (won ? 0 : 1);
    db.setUser(jid, u);
    db.save();
    return m.reply(`🃏 *HASIL*\nKamu: ${session.player.join(" ")} = ${pv}\nBot: ${session.bot.join(" ")} = ${bv}\n${won ? `✅ Menang ${fmt(payout)}` : "❌ Kalah"}`);
  }

  if (["mines", "ranjau"].includes(command)) {
    const bet = parseInt(args[0]);
    if (!bet || bet <= 0) return m.reply("Format: `.mines <bet>`");
    if (balance(db, jid) < bet) return m.reply("Balance tidak cukup.");
    add(db, jid, -bet);
    const bombs = new Set();
    while (bombs.size < 5) bombs.add(rng(1, 25));
    sessions.set(jid, { type: "mines", bet, opened: new Set(), bombs, multiplier: 1 });
    return m.reply(`💣 *MINES 5x5*\nGrid 1-25, 5 ranjau.\nBuka: \`.buka <angka>\`\nCashout: \`.cashout\``);
  }

  if (command === "buka") {
    const s = sessions.get(jid);
    if (!s || s.type !== "mines") return m.reply("Belum ada sesi Mines.");
    const cell = parseInt(args[0]);
    if (!cell || cell < 1 || cell > 25) return m.reply("Pilih angka 1-25.");
    if (s.opened.has(cell)) return m.reply("Kotak itu sudah dibuka.");
    s.opened.add(cell);
    if (s.bombs.has(cell)) {
      sessions.delete(jid);
      const u = user(db, jid); u.rpg ||= {}; u.rpg.casinoLosses = (u.rpg.casinoLosses || 0) + 1; db.setUser(jid, u); db.save();
      return m.reply(`💥 Boom! Kotak ${cell} adalah ranjau. Taruhan hangus.`);
    }
    s.multiplier = +(s.multiplier * 1.25).toFixed(2);
    return m.reply(`✅ Aman! Kotak ${cell}\nPengali: *${s.multiplier}x*\nCashout: \`.cashout\``);
  }

  if (command === "cashout") {
    const s = sessions.get(jid);
    if (!s) return m.reply("Tidak ada sesi aktif untuk cashout.");
    sessions.delete(jid);
    if (s.type === "mines") {
      const payout = Math.floor(s.bet * s.multiplier);
      add(db, jid, payout);
      const u = user(db, jid); u.rpg ||= {}; u.rpg.casinoWins = (u.rpg.casinoWins || 0) + 1; db.setUser(jid, u); db.save();
      return m.reply(`💰 Cashout *${s.multiplier}x*\nPayout: *${fmt(payout)}* koin`);
    }
    if (s.type === "hilo") {
      const payout = Math.floor(s.bet * s.multiplier);
      add(db, jid, payout);
      const u = user(db, jid); u.rpg ||= {}; u.rpg.casinoWins = (u.rpg.casinoWins || 0) + 1; db.setUser(jid, u); db.save();
      return m.reply(`💰 Hi-Lo cashout *${s.multiplier}x*\nPayout: *${fmt(payout)}* koin`);
    }
    return m.reply("Sesi ini tidak mendukung cashout.");
  }

  if (["hilo", "highlow"].includes(command)) {
    const bet = parseInt(args[0]);
    if (!bet || bet <= 0) return m.reply("Format: `.hilo <bet>`");
    if (balance(db, jid) < bet) return m.reply("Balance tidak cukup.");
    add(db, jid, -bet);
    const first = rng(2, 14);
    sessions.set(jid, { type: "hilo", bet, current: first, multiplier: 1 });
    return m.reply(`🎴 Kartu terbuka: *${first}*\nTebak \`.hi\` atau \`.lo\`.\nCashout: \`.cashout\``);
  }

  if (command === "hi" || command === "lo") {
    const s = sessions.get(jid);
    if (!s || s.type !== "hilo") return m.reply("Mulai dengan `.hilo <bet>`.");
    const next = rng(2, 14);
    const win = command === "hi" ? next >= s.current : next <= s.current;
    if (!win) {
      sessions.delete(jid);
      return m.reply(`🎴 Kartu berikutnya *${next}* — kalah. Taruhan hangus.`);
    }
    s.current = next;
    s.multiplier = +(s.multiplier * 1.25).toFixed(2);
    return m.reply(`🎴 Kartu berikutnya *${next}* aman!\nPengali: *${s.multiplier}x*\n.hi / .lo / .cashout`);
  }
}

export { pluginConfig as config, handler };
