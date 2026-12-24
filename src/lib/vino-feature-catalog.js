import { getAllPlugins } from "./vino-plugins.js";
import { getCaseCommands } from "../../case/vino.js";

const GAME_CATEGORIES = new Set(["game", "games", "rpg", "battle", "casino", "judi"]);
const CASE_ALIASES = {
  cping: ["cspeed", "clatency"],
  listallcase: ["lcase", "caselist", "allcase"],
  listallplugin: ["lplugin", "pluginlist", "allplugin"],
};

function getUnifiedFeatureGroups({ isOwner = false } = {}) {
  const groups = { game: [], main: [] };
  const seen = new Set();
  const plugins = [...new Set(getAllPlugins())];

  for (const plugin of plugins) {
    const config = plugin?.config;
    if (!config || config.isEnabled === false) continue;
    if (config.category === "owner" && !isOwner) continue;

    const group = GAME_CATEGORIES.has(String(config.category || "").toLowerCase())
      ? "game"
      : "main";
    const names = Array.isArray(config.name) ? config.name : [config.name];
    for (const value of names) {
      const name = String(value || "").trim().toLowerCase();
      if (!name || seen.has(name)) continue;
      seen.add(name);
      groups[group].push({
        name,
        category: String(config.category || "other"),
        description: String(config.description || "Tidak ada deskripsi."),
        usage: String(config.usage || `.${name}`),
        example: String(config.example || `.${name}`),
        isOwner: Boolean(config.isOwner),
        isAdmin: Boolean(config.isAdmin),
        isGroup: Boolean(config.isGroup),
        isPrivate: Boolean(config.isPrivate),
      });
    }
  }

  for (const commands of Object.values(getCaseCommands())) {
    for (const value of commands || []) {
      const name = String(value || "").trim().toLowerCase();
      if (!name || seen.has(name)) continue;
      seen.add(name);
      groups.main.push({
        name,
        category: "info",
        description: "Command informasi bawaan.",
        usage: `.${name}`,
        example: `.${name}`,
        isOwner: false,
        isAdmin: false,
        isGroup: false,
        isPrivate: false,
      });
      for (const alias of CASE_ALIASES[name] || []) {
        if (seen.has(alias)) continue;
        seen.add(alias);
        groups.main.push({
          name: alias,
          category: "info",
          description: `Alias untuk .${name}.`,
          usage: `.${alias}`,
          example: `.${alias}`,
          isOwner: false,
          isAdmin: false,
          isGroup: false,
          isPrivate: false,
        });
      }
    }
  }

  for (const group of Object.values(groups)) {
    group.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  }
  return groups;
}

export { getUnifiedFeatureGroups, GAME_CATEGORIES };
