import axios from "axios";
import fs from "fs";
import config from "../../config.js";

const pluginConfig = {
  name: "character",
  alias: ["karakter", "ceksifat"],
  category: "fun",
  description: "Analisis sifat & kepribadian random seorang member",
  usage: ".character @user",
  example: ".karakter @628xxx",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 0,
  isEnabled: true,
};

const TRAITS = [
  "Cerdas", "Kreatif", "Humoris", "Setia", "Kharismatik",
  "Percaya Diri", "Empati Tinggi", "Energik", "Ramah", "Dermawan",
  "Jujur", "Santai", "Imajinatif", "Mandiri", "Sabar",
  "Gigih", "Dapat Diandalkan", "Romantis", "Optimis", "Bijaksana",
];

async function handler(m, { sock }) {
  const target = m.mentionedJid?.[0] || m.quoted?.sender || m.sender;

  const numTraits = Math.floor(Math.random() * 3) + 3;
  const picked = [];
  while (picked.length < numTraits) {
    const t = TRAITS[Math.floor(Math.random() * TRAITS.length)];
    if (!picked.includes(t)) picked.push(t);
  }

  const lines = picked.map((t) => `• *${t}:* ${Math.floor(Math.random() * 41) + 60}%`);
  const overall = Math.floor(Math.random() * 21) + 80;

  const caption =
    `🔮 *ANALISIS KARAKTER*\n\n` +
    `👤 *Target:* @${target.split("@")[0]}\n\n` +
    `✨ *Sifat Dominan:*\n${lines.join("\n")}\n\n` +
    `🎯 *Rating Keseluruhan:* *${overall}%*\n\n` +
    `_Catatan: Ini cuma seru-seruan ya, jangan dianggap terlalu serius 😄_`;

  let imgBuffer = null;
  try {
    const ppUrl = await sock.profilePictureUrl(target, "image");
    if (ppUrl) {
      const res = await axios.get(ppUrl, { responseType: "arraybuffer", timeout: 5000 });
      imgBuffer = Buffer.from(res.data);
    }
  } catch {}

  if (!imgBuffer) {
    try {
      const fallbackPath = config.assets?.["pp-kosong"] || config.assets?.["vino"];
      if (fallbackPath && fs.existsSync(fallbackPath)) {
        imgBuffer = fs.readFileSync(fallbackPath);
      }
    } catch {}
  }

  if (imgBuffer) {
    await sock.sendMessage(
      m.chat,
      { image: imgBuffer, caption, mentions: [target] },
      { quoted: m },
    );
  } else {
    await m.reply(caption, { mentions: [target] });
  }
}

export { pluginConfig as config, handler };
