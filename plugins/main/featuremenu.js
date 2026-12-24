import { getUnifiedFeatureGroups } from "../../src/lib/vino-feature-catalog.js";

const pluginConfig = {
  name: "mainmenu",
  alias: ["featuremenu", "fiturutama"],
  category: "main",
  description: "Katalog terpadu fitur main dan game bot",
  usage: ".mainmenu [halaman] atau .gamemenu [halaman]",
  example: ".mainmenu 2",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const PAGE_SIZE = 30;

async function handler(m) {
  const groups = getUnifiedFeatureGroups({ isOwner: m.isOwner });
  const isGame = ["gamemenu", "menugame", "gamefeatures"].includes(
    String(m.command || "").toLowerCase(),
  );
  const features = isGame ? groups.game : groups.main;
  const pageCount = Math.max(1, Math.ceil(features.length / PAGE_SIZE));
  const page = Math.min(pageCount, Math.max(1, Number.parseInt(m.args?.[0], 10) || 1));
  const start = (page - 1) * PAGE_SIZE;
  const selected = features.slice(start, start + PAGE_SIZE);
  const title = isGame ? "GAME • RPG • BATTLE" : "FITUR MAIN";

  const lines = selected.map((feature) => {
    const badges = [
      feature.isOwner ? "👑" : "",
      feature.isAdmin ? "Ⓐ" : "",
      feature.isGroup ? "Ⓖ" : "",
      feature.isPrivate ? "Ⓟ" : "",
    ].filter(Boolean).join("");
    const description = feature.description.replace(/\s+/g, " ").trim();
    return `• \`${m.prefix}${feature.name}\`${badges} — ${description}`;
  });

  const next = page < pageCount
    ? `\nHalaman berikutnya: \`${m.prefix}${m.command} ${page + 1}\``
    : "";
  const previous = page > 1
    ? `\nHalaman sebelumnya: \`${m.prefix}${m.command} ${page - 1}\``
    : "";
  const otherMenu = isGame
    ? `\nMenu main: \`${m.prefix}mainmenu\``
    : `\nMenu game: \`${m.prefix}gamemenu\``;
  const text =
    `📚 *${title}*\n` +
    `Fitur ${isGame ? "game" : "main"}: ${features.length} command\n` +
    `Halaman ${page}/${pageCount}\n\n` +
    `${lines.join("\n") || "Belum ada fitur aktif."}\n` +
    `${previous}${next}${otherMenu}\n` +
    `Detail: \`${m.prefix}help <command>\` • Plan/kuota: \`${m.prefix}plan\``;

  return m.reply(text);
}

export { pluginConfig as config, handler };
