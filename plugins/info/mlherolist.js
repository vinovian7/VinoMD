import { mlHeroList } from "../../src/scraper/mlbb.js";

const pluginConfig = {
  name: "mlherolist",
  alias: ["listml", "mlbbherolist"],
  category: "info",
  description: "Daftar semua hero Mobile Legends",
  usage: ".mlherolist",
  example: ".mlherolist",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 1,
  isEnabled: true,
};

async function handler(m) {
  await m.react("🕕");
  try {
    const list = await mlHeroList();
    const lines = list.map(
      (h, i) => `${i + 1}. ${h.name}${h.role ? ` (${h.role})` : ""}`
    );
    const text =
      `*DAFTAR HERO MLBB (${list.length} Hero)*\n\n` +
      lines.join("\n") +
      `\n\nGunakan *${m.prefix}mlhero <nama>* untuk melihat detail.`;

    await m.reply(text);
    await m.react("✅");
  } catch (error) {
    await m.react("❌");
    console.error("[mlherolist]", error.message);
    return m.reply(`⚠️ Gagal mengambil daftar hero MLBB: ${error.message}`);
  }
}

export { pluginConfig as config, handler };
