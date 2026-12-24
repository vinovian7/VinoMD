import { formatCommandHelp, loadCommandHelp } from "../../src/lib/vino-command-help.js";
import { getPlugin } from "../../src/lib/vino-plugins.js";

const pluginConfig = {
  name: "help",
  alias: ["bantuan", "panduan", "commandhelp"],
  category: "main",
  description: "Menampilkan deskripsi dan contoh penggunaan sebuah command",
  usage: ".help <command>",
  example: ".help war",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 2,
  energi: 0,
  isEnabled: true,
};

async function handler(m) {
  const query = (m.args || []).join(" ").replace(/^\./, "").trim().toLowerCase();
  if (!query) {
    const catalog = loadCommandHelp();
    const names = Object.keys(catalog).slice(0, 30);
    return m.reply(
      `❓ *PANDUAN COMMAND*\n\n` +
      `Gunakan \`${m.prefix}help <nama-command>\`\n` +
      `Contoh: \`${m.prefix}help war\`\n\n` +
      `Daftar utama:\n${names.map((name) => `• ${m.prefix}${name}`).join("\n")}`,
    );
  }
  const catalogText = formatCommandHelp(query, m.prefix);
  if (catalogText) return m.reply(catalogText);

  const plugin = getPlugin(query);
  if (!plugin) return m.reply(`❌ Panduan untuk *${query}* belum tersedia.`);
  const names = Array.isArray(plugin.config.name)
    ? plugin.config.name
    : [plugin.config.name];
  const name = names[0] || query;
  const usage = String(plugin.config.usage || `${m.prefix}${name}`).replaceAll(
    ".",
    m.prefix,
  );
  const example = String(plugin.config.example || usage).replaceAll(
    ".",
    m.prefix,
  );
  return m.reply(
    `📖 *PANDUAN ${m.prefix}${name}*\n\n` +
      `${plugin.config.description || "Tidak ada deskripsi command."}\n\n` +
      `*Cara pakai:* \`${usage}\`\n` +
      `*Contoh:* \`${example}\``,
  );
}

export { pluginConfig as config, handler };
