import axios from "axios";

const pluginConfig = {
  name: "flirt",
  alias: ["gombalan"],
  category: "fun",
  description: "Kirim gombalan random seru",
  usage: ".flirt [@user]",
  example: ".gombal",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const LOCAL_FLIRTS = [
  "Kamu tahu bedanya kamu sama WiFi? Kalau WiFi nyambungin internet, kalau kamu nyambungin hati aku ke masa depan 💕",
  "Aku gak butuh GPS, soalnya arah hidupku selalu menuju ke kamu 🧭",
  "Kopi pahit aja bisa manis kalau diminum sambil lihat senyummu ☕",
  "Jangan lama-lama di pikiranku dong, nanti kamu capek lari-larian terus 😄",
  "Kamu kayak charger HP, kalau jauh rasanya lowbat terus 🔋",
  "Seandainya kamu bintang, aku rela begadang tiap malam cuma buat lihat kamu ✨",
];

async function handler(m) {
  const target = m.mentionedJid?.[0] || m.quoted?.sender;
  let msgText = LOCAL_FLIRTS[Math.floor(Math.random() * LOCAL_FLIRTS.length)];
  try {
    const res = await axios.get("https://shizoapi.onrender.com/api/texts/flirt?apikey=shizo", { timeout: 4000 });
    if (res.data?.result && Math.random() > 0.6) {
      msgText = res.data.result;
    }
  } catch {}

  const prefixMention = target ? `@${target.split("@")[0]} ` : "";
  await m.reply(`💘 ${prefixMention}${msgText}`, {
    mentions: target ? [target] : [],
  });
}

export { pluginConfig as config, handler };
