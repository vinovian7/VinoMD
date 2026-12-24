const pluginConfig = {
  name: "insult",
  alias: ["roast", "roasting", "sindir"],
  category: "fun",
  description: "Roasting bercanda ke teman yang di-tag atau di-reply",
  usage: ".roast @user",
  example: ".roast @628xxx",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const ROASTS = [
  "Kamu tuh kayak awan mendung — pas kamu pergi, hari langsung cerah ☀️",
  "Aku mau setuju sama kamu, tapi nanti kita berdua sama-sama salah 😂",
  "Kamu gak bodoh kok, cuma lagi kurang beruntung aja pas mikir.",
  "Rahasia kamu aman di aku, soalnya aku gak pernah dengerin.",
  "Kamu bukti nyata kalau evolusi juga butuh istirahat.",
  "Kamu tuh kayak update software — tiap muncul bikin mikir 'perlu banget gak sih ini?'",
  "Ide kamu original banget ya, yakin banget pasti udah pernah denger sebelumnya.",
  "Otakmu kayaknya masih jalan di Windows 95, loadingnya lama amat 🖥️",
  "Kamu gak malas kok, cuma sangat termotivasi untuk tidak ngapa-ngapain.",
  "Sinyal WiFi aja masih lebih stabil daripada mood kamu.",
  "Kalau kepo itu olimpiade, kamu udah dapet medali emas tiap tahun 🏅",
  "Tenang, ini cuma bercanda kok — jangan baper ya 😆",
];

async function handler(m) {
  const target = m.mentionedJid?.[0] || m.quoted?.sender;
  if (!target) {
    return m.reply(`🔥 Mention atau reply pesan seseorang untuk di-roast bercanda!\nContoh: \`${m.prefix || "."}roast @user\``);
  }
  const text = ROASTS[Math.floor(Math.random() * ROASTS.length)];
  await m.reply(`🔥 Hai @${target.split("@")[0]}, ${text}`, { mentions: [target] });
}

export { pluginConfig as config, handler };
