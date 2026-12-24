import fs from "fs";
import path from "path";

let _vinoPlugins = null;
const _haidarPluginFiles = new Set();
const _haidarCommandNames = new Set();

const HAIDAR_IMPORT_RE = /from\s+["'](?:haidar|@adiwajshing\/baileys|@whiskeysockets\/baileys|baileys|wileys)["']/;

async function getVinoPlugins() {
  if (!_vinoPlugins) {
    _vinoPlugins = await import("../src/lib/vino-plugins.js");
  }
  return _vinoPlugins;
}

function toLowerSet(list) {
  return new Set(
    (Array.isArray(list) ? list : [])
      .map((item) => String(item || "").trim().toLowerCase())
      .filter(Boolean),
  );
}

function getPluginIdentifiers(plugin) {
  const cfg = plugin?.config || {};
  const names = Array.isArray(cfg.name) ? cfg.name : [cfg.name];
  const aliases = Array.isArray(cfg.alias)
    ? cfg.alias
    : cfg.alias
      ? [cfg.alias]
      : [];
  return [...names, ...aliases]
    .map((item) => String(item || "").trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Scan otomatis semua plugin di folder plugins/ untuk mendeteksi
 * file yang meng-import langsung dari 'haidar' (atau baileys/wileys).
 * Tidak perlu daftar manual.
 */
export function scanHaidarImports(pluginsDir) {
  _haidarPluginFiles.clear();
  _haidarCommandNames.clear();

  if (!pluginsDir || !fs.existsSync(pluginsDir)) {
    return { files: 0, commands: 0 };
  }

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (!entry.isFile() || !entry.name.endsWith(".js")) continue;
      if (entry.name.startsWith("_")) continue;

      let text = "";
      try {
        text = fs.readFileSync(fullPath, "utf8");
      } catch {
        continue;
      }

      if (!HAIDAR_IMPORT_RE.test(text)) continue;

      const resolved = path.resolve(fullPath);
      _haidarPluginFiles.add(resolved);

      const base = path.basename(fullPath, ".js").toLowerCase();
      _haidarCommandNames.add(base);

      const nameMatch = text.match(/name\s*:\s*["']([^"']+)["']/);
      if (nameMatch?.[1]) _haidarCommandNames.add(nameMatch[1].trim().toLowerCase());

      const aliasBlock = text.match(/alias\s*:\s*\[([^\]]*)\]/);
      if (aliasBlock?.[1]) {
        for (const m of aliasBlock[1].matchAll(/["']([^"']+)["']/g)) {
          _haidarCommandNames.add(m[1].trim().toLowerCase());
        }
      }
    }
  }

  walk(pluginsDir);
  return { files: _haidarPluginFiles.size, commands: _haidarCommandNames.size };
}

export function isHaidarPlugin(plugin) {
  if (!plugin) return false;
  if (plugin.filePath && _haidarPluginFiles.has(path.resolve(plugin.filePath))) {
    return true;
  }
  const ids = getPluginIdentifiers(plugin);
  return ids.some((id) => _haidarCommandNames.has(id));
}

export function getHaidarPluginCount() {
  return _haidarPluginFiles.size;
}

/**
 * Cek apakah sebuah plugin boleh dijalankan di platform tertentu.
 * Menghormati:
 * - platformConfig.plugins.disabled
 * - plugin.config.platforms (atau handler.platforms)
 * - platformConfig.plugins.onlyWhatsapp
 * - Deteksi otomatis import langsung 'haidar' untuk platform non-WhatsApp
 */
export function isPluginAvailableOnPlatform(plugin, platform = "whatsapp", platformConfig = {}) {
  if (!plugin || !plugin.config) return false;
  if (plugin.config.isEnabled === false) return false;

  const targetPlatform = String(platform || "whatsapp").toLowerCase();
  const ids = getPluginIdentifiers(plugin);
  const disabledSet = toLowerSet(platformConfig?.plugins?.disabled);

  if (ids.some((id) => disabledSet.has(id))) {
    return false;
  }

  const declaredPlatforms = Array.isArray(plugin.config.platforms)
    ? plugin.config.platforms
    : Array.isArray(plugin.handler?.platforms)
      ? plugin.handler.platforms
      : null;

  if (declaredPlatforms && declaredPlatforms.length > 0) {
    const allowed = toLowerSet(declaredPlatforms);
    if (!allowed.has(targetPlatform)) return false;
  }

  if (targetPlatform !== "whatsapp") {
    if (isHaidarPlugin(plugin)) {
      return false;
    }

    const onlyWaSet = toLowerSet(platformConfig?.plugins?.onlyWhatsapp);
    if (onlyWaSet.size > 0) {
      const category = String(plugin.config.category || "").toLowerCase();
      if (onlyWaSet.has(category) || ids.some((id) => onlyWaSet.has(id))) {
        return false;
      }
    }
  }

  return true;
}

/**
 * Ambil daftar command per kategori khusus untuk platform tertentu
 * (digunakan menu/help agar otomatis menyembunyikan plugin yang tidak tersedia).
 */
export function getCommandsByCategoryForPlatform(platform = "whatsapp", platformConfig = {}) {
  if (!_vinoPlugins) return {};
  const result = {};

  for (const [category, plugins] of _vinoPlugins.pluginStore.categories.entries()) {
    const available = [];
    for (const plugin of plugins) {
      if (!isPluginAvailableOnPlatform(plugin, platform, platformConfig)) continue;
      const names = Array.isArray(plugin.config.name)
        ? plugin.config.name
        : [plugin.config.name];
      available.push(...names.filter(Boolean));
    }
    if (available.length > 0) {
      result[category] = [...new Set(available)].sort();
    }
  }

  return result;
}

export function getPluginsForPlatform(platform = "whatsapp", platformConfig = {}) {
  if (!_vinoPlugins) return [];
  const unique = new Set(_vinoPlugins.pluginStore.commands.values());
  return [...unique].filter((plugin) =>
    isPluginAvailableOnPlatform(plugin, platform, platformConfig),
  );
}

/**
 * Muat semua plugin aktif dari folder plugins/ (plugins_archived/ diabaikan)
 * dan lakukan scan otomatis import 'haidar'.
 */
export async function loadPlugins(pluginsDir) {
  scanHaidarImports(pluginsDir);
  const mod = await getVinoPlugins();
  return mod.loadPlugins(pluginsDir);
}

export function getPlugin(name) {
  return _vinoPlugins ? _vinoPlugins.getPlugin(name) : null;
}

export function getPluginCount() {
  return _vinoPlugins ? _vinoPlugins.getPluginCount() : 0;
}

export function getLoadedPluginStore() {
  return _vinoPlugins ? _vinoPlugins.pluginStore : null;
}
