import axios from "axios";

const pluginConfig = {
  name: "joke",
  alias: ["jokes", "lelucon", "receh"],
  category: "fun",
  description: "Kirim jokes atau tebak-tebakan receh random",
  usage: ".joke",
  example: ".receh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const LOCAL_JOKES = [
  "Kenapa zombie kalau nyerang selalu bareng-bareng? Soalnya kalau sendirian namanya zomblo 😭",
  "Apa bedanya kamu sama tugas sekolah? Kalau tugas sekolah dikerjain, kalau kamu diperjuangin ✨",
  "Kenapa nyamuk bunyinya 'nguuung'? Soalnya kalau bunyinya 'assalamualaikum' nanti disuruh masuk 😂",
  "Ikan apa yang paling sering berhenti? Ikan pause 🐋",
  "Kenapa kalender selalu sedih? Karena hari-harinya selalu dihitung mundur.",
  "Sayur apa yang jago nyanyi? Kol-play 🥬🎸",
  "Kenapa matahari tenggelam? Karena gak bisa berenang 🌞",
];

async function handler(m) {
  let joke = LOCAL_JOKES[Math.floor(Math.random() * LOCAL_JOKES.length)];
  try {
    if (Math.random() > 0.65) {
      const res = await axios.get("https://icanhazdadjoke.com/", {
        headers: { Accept: "application/json" },
        timeout: 4000,
      });
      if (res.data?.joke) joke = res.data.joke;
    }
  } catch {}
  await m.reply(`🤣 *JOKES RECEH*\n\n${joke}`);
}

export { pluginConfig as config, handler };
