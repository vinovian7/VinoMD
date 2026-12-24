const pluginConfig = {
  name: "compliment",
  alias: ["puji", "pujian"],
  category: "fun",
  description: "Beri pujian manis ke teman yang di-tag atau di-reply",
  usage: ".compliment @user",
  example: ".compliment @628xxx",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const COMPLIMENTS = [
  "Kamu itu keren banget apa adanya!",
  "Selera humormu selalu bikin suasana jadi seru!",
  "Kebaikan hatimu itu bikin orang di sekitarmu nyaman.",
  "Kamu jauh lebih hebat dari yang kamu kira!",
  "Kehadiranmu selalu membawa energi positif ✨",
  "Kamu teman yang tulus dan bisa diandalkan.",
  "Kreativitasmu tuh gak ada batasnya!",
  "Senyummu bikin hari orang lain jadi lebih cerah 😊",
  "Kamu punya bakat luar biasa di banyak hal.",
  "Terus bersinar ya, dunia butuh lebih banyak orang sepertimu 🌟",
  "Gaya bicaramu selalu bikin orang betah ngobrol!",
  "Kamu itu paket lengkap: pintar, asik, dan baik hati!",
];

async function handler(m) {
  const target = m.mentionedJid?.[0] || m.quoted?.sender;
  if (!target) {
    return m.reply(`💐 Mention atau reply pesan seseorang untuk memujinya!\nContoh: \`${m.prefix || "."}compliment @user\``);
  }
  const text = COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)];
  await m.reply(`💐 Hai @${target.split("@")[0]}, ${text}`, { mentions: [target] });
}

export { pluginConfig as config, handler };
