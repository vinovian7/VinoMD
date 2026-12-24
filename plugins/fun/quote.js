import axios from "axios";

const pluginConfig = {
  name: "quote",
  alias: ["quotes", "katabijak", "motivasi"],
  category: "fun",
  description: "Kirim quotes atau kata bijak random",
  usage: ".quote",
  example: ".quotes",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const LOCAL_QUOTES = [
  "Jangan takut gagal; yang penting kamu berani mencoba dan belajar darinya.",
  "Kesuksesan adalah kumpulan langkah kecil yang dilakukan dengan konsisten setiap hari.",
  "Tetaplah jadi dirimu sendiri, karena versi terbaikmu tidak perlu meniru orang lain.",
  "Waktu terbaik untuk memulai adalah kemarin. Waktu terbaik kedua adalah sekarang.",
  "Istirahat sebentar boleh, menyerah jangan.",
  "Kegagalan bukan akhir dari cerita, melainkan bab latihan sebelum kemenangan.",
];

async function handler(m) {
  let quote = LOCAL_QUOTES[Math.floor(Math.random() * LOCAL_QUOTES.length)];
  try {
    if (Math.random() > 0.65) {
      const res = await axios.get("https://shizoapi.onrender.com/api/texts/quotes?apikey=shizo", { timeout: 4000 });
      if (res.data?.result) quote = res.data.result;
    }
  } catch {}
  await m.reply(`✨ *QUOTE HARI INI*\n\n_"${quote}"_`);
}

export { pluginConfig as config, handler };
