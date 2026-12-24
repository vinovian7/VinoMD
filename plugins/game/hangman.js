import { getDatabase } from "../../src/lib/vino-database.js";
import { addExpWithLevelCheck } from "../../src/lib/vino-level.js";

const pluginConfig = {
  name: "hangman",
  alias: ["hm", "guess", "tebakhuruf"],
  category: "game",
  description: "Main tebak kata Hangman (ketik huruf atau reply pesan)",
  usage: ".hangman | .guess <huruf>",
  example: ".hangman",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const WORDS = [
  "javascript", "whatsapp", "indonesia", "komputer", "algoritma", "android",
  "internet", "keyboard", "monitor", "program", "petualang", "rahasia",
  "samudra", "pelangi", "bintang", "galaksi", "astronot", "gunung",
  "kucing", "harimau", "naga", "phoenix", "juara", "legenda",
  "pahlawan", "misteri", "teka", "permainan", "musik", "gitar",
  "kopi", "coklat", "martabak", "rendang", "bakso", "hangman",
];

const HANGMAN_STAGES = [
  "```\n  +---+\n  |   |\n      |\n      |\n      |\n      |\n=========```",
  "```\n  +---+\n  |   |\n  O   |\n      |\n      |\n      |\n=========```",
  "```\n  +---+\n  |   |\n  O   |\n  |   |\n      |\n      |\n=========```",
  "```\n  +---+\n  |   |\n  O   |\n /|   |\n      |\n      |\n=========```",
  "```\n  +---+\n  |   |\n  O   |\n /|\\  |\n      |\n      |\n=========```",
  "```\n  +---+\n  |   |\n  O   |\n /|\\  |\n /    |\n      |\n=========```",
  "```\n  +---+\n  |   |\n  O   |\n /|\\  |\n / \\  |\n      |\n=========```",
];

if (!global.hangmanGames) global.hangmanGames = new Map();

function formatState(game) {
  const stage = HANGMAN_STAGES[Math.min(game.wrongGuesses, HANGMAN_STAGES.length - 1)];
  const tried = game.guessedLetters.length > 0 ? game.guessedLetters.join(", ").toUpperCase() : "-";
  return (
    `🪢 *HANGMAN GAME*\n\n` +
    `${stage}\n\n` +
    `🔤 Kata: \`${game.maskedWord.join(" ")}\` (${game.word.length} huruf)\n` +
    `❌ Salah: *${game.wrongGuesses}/${game.maxWrongGuesses}*\n` +
    `📝 Huruf dicoba: ${tried}\n\n` +
    `_Reply pesan ini dengan 1 huruf (atau ketik \`guess <huruf>\`, atau \`nyerah\`)_`
  );
}

async function processGuess(m, sock, chatId, letterRaw) {
  const game = global.hangmanGames.get(chatId);
  if (!game) return false;

  const letter = (letterRaw || "").trim().toLowerCase();
  if (["nyerah", "menyerah", "give up", "skip"].includes(letter)) {
    if (game.timer) clearTimeout(game.timer);
    global.hangmanGames.delete(chatId);
    await m.reply(`🏳️ *HANGMAN BERAKHIR*\n\nKamu menyerah! Kata yang benar adalah: *${game.word.toUpperCase()}*`);
    return true;
  }

  if (!/^[a-z]$/.test(letter)) return false;

  if (game.guessedLetters.includes(letter)) {
    await m.reply(`⚠️ Huruf *${letter.toUpperCase()}* sudah pernah ditebak!`);
    return true;
  }

  game.guessedLetters.push(letter);

  if (game.word.includes(letter)) {
    for (let i = 0; i < game.word.length; i++) {
      if (game.word[i] === letter) game.maskedWord[i] = letter.toUpperCase();
    }

    if (!game.maskedWord.includes("_")) {
      if (game.timer) clearTimeout(game.timer);
      global.hangmanGames.delete(chatId);

      const db = getDatabase();
      const koinReward = 1000 + Math.max(0, (game.maxWrongGuesses - game.wrongGuesses) * 200);
      const expReward = 800;
      db.updateKoin(m.sender, koinReward);
      const user = db.getUser(m.sender) || db.setUser(m.sender);
      if (user) {
        if (!user.rpg) user.rpg = {};
        await addExpWithLevelCheck(sock, m, db, user, expReward);
      }
      db.save();

      await m.react("🎉");
      await m.reply(
        `🎉 *SELAMAT! KATA TERTEBAK!*\n\n` +
          `🔤 Kata: *${game.word.toUpperCase()}*\n` +
          `🏆 Pemenang: @${m.sender.split("@")[0]}\n` +
          `🎁 Hadiah: *+${koinReward} Koin*, *+${expReward} EXP*`,
        { mentions: [m.sender] },
      );
      return true;
    }

    const sent = await m.reply(`✅ Huruf *${letter.toUpperCase()}* benar!\n\n` + formatState(game));
    if (sent?.key?.id) game.messageId = sent.key.id;
    return true;
  } else {
    game.wrongGuesses += 1;
    if (game.wrongGuesses >= game.maxWrongGuesses) {
      if (game.timer) clearTimeout(game.timer);
      global.hangmanGames.delete(chatId);
      await m.react("💀");
      await m.reply(
        `💀 *GAME OVER!*\n\n${HANGMAN_STAGES[6]}\n\nKata yang benar adalah: *${game.word.toUpperCase()}*`,
      );
      return true;
    }

    const sent = await m.reply(`❌ Huruf *${letter.toUpperCase()}* tidak ada!\n\n` + formatState(game));
    if (sent?.key?.id) game.messageId = sent.key.id;
    return true;
  }
}

async function handler(m, { sock }) {
  const chatId = m.chat;
  const cmd = (m.command || "").toLowerCase();

  if (cmd === "guess") {
    if (!global.hangmanGames.has(chatId)) {
      return m.reply(`❌ Belum ada game Hangman aktif. Mulai dengan \`${m.prefix || "."}hangman\``);
    }
    const letter = m.args?.[0];
    if (!letter || !/^[a-z]$/i.test(letter)) {
      return m.reply(`⚠️ Masukkan 1 huruf! Contoh: \`${m.prefix || "."}guess a\``);
    }
    return processGuess(m, sock, chatId, letter);
  }

  if (global.hangmanGames.has(chatId)) {
    const active = global.hangmanGames.get(chatId);
    return m.reply(`⚠️ Masih ada sesi Hangman berjalan!\n\n` + formatState(active));
  }

  const word = WORDS[Math.floor(Math.random() * WORDS.length)];
  const game = {
    word,
    maskedWord: Array(word.length).fill("_"),
    guessedLetters: [],
    wrongGuesses: 0,
    maxWrongGuesses: 6,
    messageId: null,
    timer: setTimeout(() => {
      if (global.hangmanGames.has(chatId)) {
        global.hangmanGames.delete(chatId);
        sock.sendMessage(chatId, {
          text: `⏱️ *WAKTU HANGMAN HABIS!*\n\nKata yang benar adalah: *${word.toUpperCase()}*`,
        }).catch(() => {});
      }
    }, 120000),
  };

  global.hangmanGames.set(chatId, game);
  const sent = await m.reply(formatState(game));
  if (sent?.key?.id) game.messageId = sent.key.id;
}

async function hangmanAnswerHandler(m, sock) {
  const game = global.hangmanGames.get(m.chat);
  if (!game) return false;
  if (m.isCommand && m.prefix !== "") return false;

  const text = (m.body || "").trim();
  if (!text) return false;

  const isReplyToHangman =
    m.quoted &&
    (m.quoted.id === game.messageId || m.quoted.fromMe);

  if (/^(nyerah|menyerah|give up|skip)$/i.test(text) && isReplyToHangman) {
    return processGuess(m, sock, m.chat, text);
  }

  if (/^[a-z]$/i.test(text) && isReplyToHangman) {
    return processGuess(m, sock, m.chat, text);
  }

  return false;
}

export { pluginConfig as config, handler, hangmanAnswerHandler };
