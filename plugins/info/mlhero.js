import { mlHero } from "../../src/scraper/mlbb.js";

const pluginConfig = {
  name: "mlhero",
  alias: ["heroml", "mlbbhero"],
  category: "info",
  description: "Lihat info lengkap dan skill hero Mobile Legends",
  usage: ".mlhero <nama hero>",
  example: ".mlhero fanny",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 1,
  isEnabled: true,
};

const MAX_CAPTION = 950;
const MAX_MESSAGE = 3500;

function formatSkillBlock(skill) {
  let block = `*${skill.type} - ${skill.name}*\n`;
  block += `${skill.description || "Keterangan tidak tersedia."}`;
  const meta = [];
  if (skill.cooldown) meta.push(`Cooldown: ${skill.cooldown}`);
  if (skill.cost) meta.push(`Cost: ${skill.cost}`);
  if (meta.length) block += `\n${meta.join(" | ")}`;
  return block;
}

function buildMessages(hero) {
  const headerLines = [`*${hero.name.toUpperCase()}*`];
  if (hero.role) headerLines.push(`Role: ${hero.role}`);
  if (hero.lane) headerLines.push(`Lane: ${hero.lane}`);
  if (hero.description) headerLines.push(`\n_${hero.description}_`);
  const header = headerLines.join("\n");

  const skillBlocks = hero.skills.map(formatSkillBlock);
  const footer = `Sumber: ${hero.source}`;

  const sections = [header, ...skillBlocks, footer];
  const messages = [];
  let current = "";

  for (const section of sections) {
    const candidate = current ? `${current}\n\n${section}` : section;
    if (candidate.length <= MAX_MESSAGE) {
      current = candidate;
    } else {
      if (current) messages.push(current);
      current = section;
    }
  }
  if (current) messages.push(current);

  return { header, messages };
}

async function handler(m, { sock }) {
  const query = m.text?.trim();
  if (!query) {
    return m.reply(
      `Masukkan nama hero Mobile Legends.\nContoh: *${m.prefix}mlhero fanny*`
    );
  }

  await m.react("🕕");

  try {
    const hero = await mlHero(query);
    const { header, messages } = buildMessages(hero);

    if (messages.length === 1 && messages[0].length <= MAX_CAPTION && hero.image) {
      await sock.sendMessage(
        m.chat,
        { image: { url: hero.image }, caption: messages[0] },
        { quoted: m }
      );
    } else {
      if (hero.image) {
        await sock.sendMessage(
          m.chat,
          { image: { url: hero.image }, caption: header },
          { quoted: m }
        );
        const skillOnly = messages[0].startsWith(header)
          ? messages[0].slice(header.length).trim()
          : messages[0];
        if (skillOnly) await m.reply(skillOnly);
        for (let i = 1; i < messages.length; i++) {
          await m.reply(messages[i]);
        }
      } else {
        for (const msg of messages) {
          await m.reply(msg);
        }
      }
    }

    await m.react("✅");
  } catch (error) {
    await m.react("❌");
    console.error("[mlhero]", error.message);
    return m.reply(`⚠️ ${error.message}`);
  }
}

export { pluginConfig as config, handler };
