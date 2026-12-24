import { hokHeroList } from "../../src/scraper/hok.js";

const pluginConfig = {
  name: "hokherolist",
  alias: ["listhok"],
  category: "info",
  description: "Daftar semua hero Honor of Kings",
  usage: ".hokherolist",
  example: ".hokherolist",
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
    const list = await hokHeroList();
    const lines = list.map((h, i) => `${i + 1}. ${h.name}`);
    const text =
      `*DAFTAR HERO HONOR OF KINGS (${list.length} Hero)*\n\n` +
      lines.join("\n") +
      `\n\nGunakan *${m.prefix}hokhero <nama>* untuk melihat detail.`;

    await m.reply(text);
    await m.react("✅");
  } catch (error) {
    await m.react("❌");
    console.error("[hokherolist]", error.message);
    return m.reply(`⚠️ Gagal mengambil daftar hero HoK: ${error.message}`);
  }
}

export { pluginConfig as config, handler };
