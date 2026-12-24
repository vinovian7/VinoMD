import fs from "fs";
import path from "path";

const HELP_FILE = path.join(process.cwd(), "src", "data", "command-help.json");

let cache = null;
let cacheMtime = 0;

export function loadCommandHelp(force = false) {
  try {
    const stat = fs.existsSync(HELP_FILE) ? fs.statSync(HELP_FILE) : null;
    if (!force && cache && stat && stat.mtimeMs === cacheMtime) return cache;
    if (!stat) return cache || {};
    cache = JSON.parse(fs.readFileSync(HELP_FILE, "utf8"));
    cacheMtime = stat.mtimeMs;
    return cache;
  } catch {
    return cache || {};
  }
}

export function findCommandHelp(command) {
  const normalized = String(command || "").toLowerCase();
  const catalog = loadCommandHelp();
  if (catalog[normalized]) return { id: normalized, ...catalog[normalized] };
  for (const [id, item] of Object.entries(catalog)) {
    if ((item.alias || []).some((alias) => alias.toLowerCase() === normalized)) {
      return { id, ...item };
    }
  }
  return null;
}

export function formatCommandHelp(command, prefix = ".") {
  const item = findCommandHelp(command);
  if (!item) return null;
  const usage = (item.usage || "").replaceAll(".", prefix);
  const examples = (item.examples || []).map((example) => example.replaceAll(".", prefix));
  return `📖 *PANDUAN .${item.id}*\n\n${item.description}\n\n` +
    `*Cara pakai:* \`${usage}\`\n` +
    `*Contoh:*${examples.length ? `\n${examples.map((x) => `• \`${x}\``).join("\n")}` : " -"}`
}
