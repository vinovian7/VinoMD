import axios from "axios";

const pluginConfig = {
  name: "fact",
  alias: ["fakta", "faktaunik"],
  category: "fun",
  description: "Kirim fakta unik random yang menarik",
  usage: ".fact",
  example: ".fakta",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const LOCAL_FACTS = [
  "Madu alami tidak pernah basi — madu berusia 3.000 tahun yang ditemukan di makam Mesir kuno masih bisa dimakan!",
  "Gurita memiliki 3 jantung, 9 otak, dan darah berwarna biru.",
  "Pisang secara botani termasuk kategori buah beri (berry), sedangkan stroberi bukan!",
  "Satu hari di planet Venus lebih lama daripada satu tahunnya (Venus berotasi sangat lambat).",
  "Lumba-lumba memberi nama unik satu sama lain menggunakan siulan khusus.",
  "Menara Eiffel bisa bertambah tinggi hingga 15 cm di musim panas karena pemuaian besi.",
  "Sidik jari koala sangat mirip dengan sidik jari manusia hingga bisa mengecoh mikroskop forensik.",
];

async function handler(m) {
  let fact = LOCAL_FACTS[Math.floor(Math.random() * LOCAL_FACTS.length)];
  try {
    if (Math.random() > 0.65) {
      const res = await axios.get("https://uselessfacts.jsph.pl/random.json?language=en", { timeout: 4000 });
      if (res.data?.text) fact = res.data.text;
    }
  } catch {}
  await m.reply(`💡 *FAKTA UNIK*\n\n${fact}`);
}

export { pluginConfig as config, handler };
