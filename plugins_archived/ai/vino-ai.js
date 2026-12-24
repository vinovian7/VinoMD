import { UnlimitedAI } from "../../src/scraper/unlimitedai.js";
import te from "../../src/lib/vino-error.js";

const pluginConfig = {
  name: "vino-ai",
  alias: ["vinoai", "vino"],
  category: "ai",
  description: "Chat dengan vino AI — Asisten bot cerdas",
  usage: ".vino-ai <pertanyaan>",
  example: ".vino-ai Apa itu Node.js?",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 10,
  energi: 2,
  isEnabled: true,
};

async function handler(m, { sock }) {
  const text = m.args.join(" ");
  if (!text) {
    return m.reply(
      `🤖 *vino AI*\n\n` +
        `> Asisten cerdas siap membantu\n\n` +
        `*PENGGUNAAN:*\n` +
        `> *${m.prefix}vino-ai <pertanyaan>*\n\n` +
        `*CONTOH:*\n` +
        `> *${m.prefix}vino-ai Apa itu Node.js?*`
    );
  }

  await m.react("🕕");

  try {
    const result = await UnlimitedAI(text, "vino-ai");

    if (!result.status) {
      await m.react("☢");
      return m.reply(`❌ *vino AI Error*\n\n> ${result.error || "Gagal mendapatkan respons"}`);
    }

    await m.react("✅");
    const reply = result.answer;
    await m.reply(reply.length > 4096 ? reply.slice(0, 4096) + "..." : reply);
  } catch (e) {
    console.error(e);
    await m.react("☢");
    m.reply(te(m.prefix, m.command, m.pushName));
  }
}

export { pluginConfig as config, handler };
