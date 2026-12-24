import axios from "axios";
import he from "he";
import { getDatabase } from "../../src/lib/vino-database.js";
import { addExpWithLevelCheck } from "../../src/lib/vino-level.js";

const pluginConfig = {
  name: "trivia",
  alias: ["kuis", "quiz", "answer", "jawabkuis"],
  category: "game",
  description: "Kuis Trivia pilihan ganda seru berhadiah Koin & EXP",
  usage: ".trivia | .answer <A/B/C/D atau jawaban>",
  example: ".trivia",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 0,
  isEnabled: true,
};

const LOCAL_TRIVIA = [
  {
    question: "Planet terbesar di tata surya kita adalah...",
    correct: "Jupiter",
    incorrect: ["Saturnus", "Mars", "Neptunus"],
    category: "Sains",
  },
  {
    question: "Siapakah penemu bola lampu pijar yang paling terkenal?",
    correct: "Thomas Alva Edison",
    incorrect: ["Nikola Tesla", "Albert Einstein", "Alexander Graham Bell"],
    category: "Sejarah",
  },
  {
    question: "Ibu kota negara Australia adalah...",
    correct: "Canberra",
    incorrect: ["Sydney", "Melbourne", "Perth"],
    category: "Geografi",
  },
  {
    question: "Unsur kimia dengan simbol 'Au' adalah...",
    correct: "Emas",
    incorrect: ["Perak", "Aluminium", "Argon"],
    category: "Kimia",
  },
  {
    question: "Berapa jumlah provinsi di Indonesia saat ini (sejak pemekaran Papua)?",
    correct: "38",
    incorrect: ["34", "36", "37"],
    category: "Pengetahuan Umum",
  },
  {
    question: "Bahasa pemrograman apa yang berjalan secara native di browser web?",
    correct: "JavaScript",
    incorrect: ["Python", "C++", "Java"],
    category: "Teknologi",
  },
  {
    question: "Mamalia yang dapat terbang secara alami adalah...",
    correct: "Kelelawar",
    incorrect: ["Tupai Terbang", "Burung Hantu", "Platipus"],
    category: "Biologi",
  },
  {
    question: "Gunung tertinggi di dunia di atas permukaan laut adalah...",
    correct: "Mount Everest",
    incorrect: ["K2", "Kilimanjaro", "Jayawijaya"],
    category: "Geografi",
  },
];

if (!global.triviaGames) global.triviaGames = new Map();

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

async function fetchTriviaQuestion() {
  try {
    const res = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple", {
      timeout: 5000,
    });
    const item = res.data?.results?.[0];
    if (item && Math.random() > 0.45) {
      return {
        category: he.decode(item.category || "General"),
        question: he.decode(item.question),
        correct: he.decode(item.correct_answer),
        incorrect: (item.incorrect_answers || []).map((x) => he.decode(x)),
      };
    }
  } catch {}
  return LOCAL_TRIVIA[Math.floor(Math.random() * LOCAL_TRIVIA.length)];
}

function buildQuestionText(game) {
  const letters = ["A", "B", "C", "D"];
  const optionsText = game.options
    .map((opt, idx) => `*${letters[idx]}.* ${opt}`)
    .join("\n");

  return (
    `🧠 *TRIVIA QUIZ*\n` +
    `📂 Kategori: _${game.category}_\n\n` +
    `❓ ${game.question}\n\n` +
    `${optionsText}\n\n` +
    `⏱️ Waktu: *45 detik*\n` +
    `_Reply pesan ini dengan huruf A/B/C/D (atau ketik \`answer A\`)_`
  );
}

async function evaluateTriviaAnswer(m, sock, chatId, rawAnswer) {
  const game = global.triviaGames.get(chatId);
  if (!game) return false;

  const ans = (rawAnswer || "").trim();
  if (!ans) return false;

  if (/^(nyerah|menyerah|skip)$/i.test(ans)) {
    clearTimeout(game.timer);
    global.triviaGames.delete(chatId);
    await m.reply(`🏳️ Sesi Trivia dibatalkan. Jawaban benar: *${game.correctLetter}. ${game.correctAnswer}*`);
    return true;
  }

  const letters = ["a", "b", "c", "d"];
  let chosen = ans.toLowerCase();
  const letterIndex = letters.indexOf(chosen);
  let isMatch = false;

  if (letterIndex !== -1 && game.options[letterIndex]) {
    isMatch = game.options[letterIndex].toLowerCase() === game.correctAnswer.toLowerCase();
  } else {
    isMatch = chosen === game.correctAnswer.toLowerCase();
  }

  clearTimeout(game.timer);
  global.triviaGames.delete(chatId);

  if (isMatch) {
    const db = getDatabase();
    const koinReward = 1200;
    const expReward = 1000;
    db.updateKoin(m.sender, koinReward);
    const user = db.getUser(m.sender) || db.setUser(m.sender);
    if (user) {
      if (!user.rpg) user.rpg = {};
      await addExpWithLevelCheck(sock, m, db, user, expReward);
    }
    db.save();

    await m.react("🎉");
    await m.reply(
      `✅ *BENAR SEKALI!*\n\n` +
        `🎯 Jawaban: *${game.correctLetter}. ${game.correctAnswer}*\n` +
        `🏆 Pemenang: @${m.sender.split("@")[0]}\n` +
        `🎁 Hadiah: *+${koinReward} Koin*, *+${expReward} EXP*`,
      { mentions: [m.sender] },
    );
  } else {
    await m.react("❌");
    await m.reply(
      `❌ *SALAH!*\n\nJawaban yang benar adalah: *${game.correctLetter}. ${game.correctAnswer}*`,
    );
  }
  return true;
}

async function handler(m, { sock }) {
  const chatId = m.chat;
  const cmd = (m.command || "").toLowerCase();

  if (cmd === "answer" || cmd === "jawabkuis") {
    if (!global.triviaGames.has(chatId)) {
      return m.reply(`❌ Tidak ada kuis Trivia aktif. Mulai dengan \`${m.prefix || "."}trivia\``);
    }
    const ans = m.text?.trim();
    if (!ans) {
      return m.reply(`⚠️ Contoh: \`${m.prefix || "."}${cmd} A\``);
    }
    return evaluateTriviaAnswer(m, sock, chatId, ans);
  }

  if (global.triviaGames.has(chatId)) {
    const existing = global.triviaGames.get(chatId);
    return m.reply(`⚠️ Masih ada kuis Trivia aktif!\n\n` + buildQuestionText(existing));
  }

  const q = await fetchTriviaQuestion();
  const options = shuffle([q.correct, ...q.incorrect]);
  const correctIdx = options.findIndex((o) => o === q.correct);
  const letters = ["A", "B", "C", "D"];

  const game = {
    category: q.category,
    question: q.question,
    options,
    correctAnswer: q.correct,
    correctLetter: letters[correctIdx] || "A",
    messageId: null,
    timer: setTimeout(() => {
      if (global.triviaGames.has(chatId)) {
        global.triviaGames.delete(chatId);
        sock.sendMessage(chatId, {
          text: `⏱️ *WAKTU TRIVIA HABIS!*\n\nJawaban yang benar: *${letters[correctIdx] || "A"}. ${q.correct}*`,
        }).catch(() => {});
      }
    }, 45000),
  };

  global.triviaGames.set(chatId, game);
  const sent = await m.reply(buildQuestionText(game));
  if (sent?.key?.id) game.messageId = sent.key.id;
}

async function triviaAnswerHandler(m, sock) {
  const game = global.triviaGames.get(m.chat);
  if (!game) return false;
  if (m.isCommand && m.prefix !== "") return false;

  const isReplyToTrivia =
    m.quoted &&
    (m.quoted.id === game.messageId || m.quoted.fromMe);

  if (!isReplyToTrivia) return false;
  const text = (m.body || "").trim();
  if (!text) return false;

  return evaluateTriviaAnswer(m, sock, m.chat, text);
}

export { pluginConfig as config, handler, triviaAnswerHandler };
