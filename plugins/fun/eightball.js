const pluginConfig = {
  name: "8ball",
  alias: ["eightball", "bola8", "ramal"],
  category: "fun",
  description: "Tanya Magic 8-Ball untuk jawaban acak seru",
  usage: ".8ball <pertanyaan>",
  example: ".8ball apakah hari ini aku hoki?",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const RESPONSES = [
  "Ya, sudah pasti! ✨",
  "Mustahil banget sih ini 😂",
  "Coba tanya lagi nanti ya 🤔",
  "Sudah bisa dipastikan 100%!",
  "Kayaknya sih meragukan banget...",
  "Tanpa ragu lagi, JAWABANNYA YA!",
  "Menurut penerawangan, tidak.",
  "Tanda-tandanya mengarah ke YA 👀",
  "Fokus dulu, lalu tanya ulang nanti 🔮",
  "Mending jangan berharap terlalu tinggi 😅",
  "Sangat mungkin terjadi! Gas aja 🔥",
  "Better not tell you now 🤫",
];

async function handler(m) {
  const question = m.text?.trim();
  if (!question) {
    return m.reply(`🎱 *MAGIC 8-BALL*\n\nAjukan pertanyaan!\nContoh: \`${m.prefix || "."}8ball apakah aku bakal menang?\``);
  }
  const answer = RESPONSES[Math.floor(Math.random() * RESPONSES.length)];
  await m.reply(`🎱 *Pertanyaan:* ${question}\n🔮 *Jawaban:* ${answer}`);
}

export { pluginConfig as config, handler };
