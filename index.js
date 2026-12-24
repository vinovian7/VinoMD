import path from "path";
import fs from "fs";
import config from "./config.js";
import { loadPlatformConfig } from "./core/config.js";
import { loadPlugins } from "./core/plugin-loader.js";
import { createCore } from "./core/router.js";
import { initDatabase, getDatabase } from "./src/lib/vino-database.js";
import { initScheduler } from "./src/lib/vino-scheduler.js";
import { preloadAssets } from "./src/lib/vino-asset-manager.js";
import { loadSettings } from "./src/lib/settings-manager.js";
import {
  logger,
  c,
  playBootSequence,
  spinText,
  logConnection,
  logErrorBox,
  divider,
} from "./src/lib/vino-logger.js";

await import("./src/lib/vino-agent.js")
  .then((m) => m.initializeAgent())
  .catch(() => { });

const LOG_NOISE = new Set([
  "Closing",
  "Opening",
  "prekey",
  "_chains",
  "registrationId",
  "chainKey",
  "ephemeralKeyPair",
  "rootKey",
  "indexInfo",
  "pendingPreKey",
  "currentRatchet",
  "baseKey",
  "privKey",
  "Session already",
  "SessionEntry",
]);

function _isNoise(args) {
  const first = typeof args[0] === "string" ? args[0] : "";
  for (const noise of LOG_NOISE) {
    if (first.includes(noise)) return true;
  }
  return false;
}

const _log = console.log;
const _info = console.info;
const _warn = console.warn;

console.log = (...args) => {
  if (_isNoise(args)) return;
  _log.apply(console, args);
};

console.info = (...args) => {
  if (_isNoise(args)) return;
  _info.apply(console, args);
};

console.warn = (...args) => {
  if (_isNoise(args)) return;
  _warn.apply(console, args);
};

const startTime = Date.now();

let pluginWatcher = null;
let srcWatcher = null;
let rootWatcher = null;
const reloadDebounce = new Map();
const fileStatCache = new Map();
const srcFileStatCache = new Map();
const rootFileStatCache = new Map();

function cacheJavaScriptFiles(directory, cache) {
  if (!fs.existsSync(directory)) return;

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      cacheJavaScriptFiles(fullPath, cache);
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      const stats = fs.statSync(fullPath);
      cache.set(fullPath, {
        mtimeMs: stats.mtimeMs,
        ctimeMs: stats.ctimeMs,
        size: stats.size,
      });
    }
  }
}

function hasFileChanged(cache, fullPath, stats) {
  const cached = cache.get(fullPath);
  const changed =
    !cached ||
    cached.mtimeMs !== stats.mtimeMs ||
    cached.ctimeMs !== stats.ctimeMs ||
    cached.size !== stats.size;

  if (changed) {
    cache.set(fullPath, {
      mtimeMs: stats.mtimeMs,
      ctimeMs: stats.ctimeMs,
      size: stats.size,
    });
  }
  return changed;
}

function startDevWatcher(pluginsPath) {
  if (pluginWatcher) pluginWatcher.close();

  cacheJavaScriptFiles(pluginsPath, fileStatCache);
  logger.system("plugin", "Upload watcher active; plugin changes will hot reload");

  pluginWatcher = fs.watch(
    pluginsPath,
    { recursive: true },
    (eventType, filename) => {
      const relativeName = filename?.toString();
      if (!relativeName || !relativeName.endsWith(".js")) return;

      const existingTimeout = reloadDebounce.get(relativeName);
      if (existingTimeout) clearTimeout(existingTimeout);

      const timeout = setTimeout(async () => {
        reloadDebounce.delete(relativeName);
        const fullPath = path.join(pluginsPath, relativeName);

        if (!fs.existsSync(fullPath)) {
          fileStatCache.delete(fullPath);
          try {
            const { unloadPlugin } =
              await import("./src/lib/vino-plugins.js");
            const result = unloadPlugin(fullPath);
            if (result.success)
              logger.warn("plugin", `removed ${relativeName}`);
          } catch (error) {
            logger.error(
              "plugin",
              `unload failed: ${relativeName}: ${error.message}`,
            );
          }
          return;
        }

        try {
          const stats = fs.statSync(fullPath);
          if (!stats.isFile() || !hasFileChanged(fileStatCache, fullPath, stats))
            return;

          const { hotReloadPlugin } =
            await import("./src/lib/vino-plugins.js");
          const result = await hotReloadPlugin(fullPath);
          if (!result.success) {
            logger.error(
              "plugin",
              `reload failed: ${relativeName}: ${result.error}`,
            );
          } else {
            logger.success("plugin", `upload detected and loaded: ${relativeName}`);
          }
        } catch (error) {
          logger.error(
            "plugin",
            `reload failed: ${relativeName}: ${error.message}`,
          );
        }
      }, 500);

      reloadDebounce.set(relativeName, timeout);
    },
  );

  logger.debug("plugin", `Monitoring directory: ${pluginsPath}`);
}

function startSrcWatcher(srcPath) {
  if (srcWatcher) srcWatcher.close();

  cacheJavaScriptFiles(srcPath, srcFileStatCache);
  logger.system("system", "Source upload watcher active; changes require restart");

  srcWatcher = fs.watch(srcPath, { recursive: true }, (eventType, filename) => {
    const relativeName = filename?.toString();
    if (!relativeName || !relativeName.endsWith(".js")) return;

    const debounceKey = "src_" + relativeName;
    const existingTimeout = reloadDebounce.get(debounceKey);
    if (existingTimeout) clearTimeout(existingTimeout);

    const timeout = setTimeout(() => {
      reloadDebounce.delete(debounceKey);
      const fullPath = path.join(srcPath, relativeName);
      if (!fs.existsSync(fullPath)) {
        srcFileStatCache.delete(fullPath);
        logger.warn("update", `source file removed: ${relativeName}; restart bot to apply`);
        return;
      }

      try {
        const stats = fs.statSync(fullPath);
        if (!stats.isFile()) return;
        const changeType = srcFileStatCache.has(fullPath) ? "updated" : "added";
        if (!hasFileChanged(srcFileStatCache, fullPath, stats))
          return;
        logger.warn(
          "update",
          `source file ${changeType}: ${relativeName}; restart bot to apply`,
        );
      } catch (error) {
        logger.error("update", `source check failed: ${relativeName}: ${error.message}`);
      }
    }, 500);

    reloadDebounce.set(debounceKey, timeout);
  });

  logger.debug("system", `Monitoring source directory: ${srcPath}`);
}

function startRootWatcher(rootPath) {
  if (rootWatcher) rootWatcher.close();

  for (const fileName of ["index.js", "config.js"]) {
    const fullPath = path.join(rootPath, fileName);
    if (!fs.existsSync(fullPath)) continue;
    const stats = fs.statSync(fullPath);
    rootFileStatCache.set(fullPath, {
      mtimeMs: stats.mtimeMs,
      ctimeMs: stats.ctimeMs,
      size: stats.size,
    });
  }

  rootWatcher = fs.watch(rootPath, (eventType, filename) => {
    const fileName = filename?.toString();
    if (fileName !== "index.js" && fileName !== "config.js") return;

    const fullPath = path.join(rootPath, fileName);
    const debounceKey = "root_" + fileName;
    const existingTimeout = reloadDebounce.get(debounceKey);
    if (existingTimeout) clearTimeout(existingTimeout);

    const timeout = setTimeout(() => {
      reloadDebounce.delete(debounceKey);
      if (!fs.existsSync(fullPath)) {
        rootFileStatCache.delete(fullPath);
        logger.warn("update", `${fileName} removed; restart bot to apply`);
        return;
      }

      try {
        const stats = fs.statSync(fullPath);
        if (!stats.isFile() || !hasFileChanged(rootFileStatCache, fullPath, stats))
          return;
        logger.warn("update", `${fileName} updated; restart bot to apply`);
      } catch (error) {
        logger.error("update", `file check failed: ${fileName}: ${error.message}`);
      }
    }, 500);

    reloadDebounce.set(debounceKey, timeout);
  });
}

function setupAntiCrash() {
  process.on("uncaughtException", (error, origin) => {
    const ignoredErrors = [
      "write EOF",
      "ECONNRESET",
      "EPIPE",
      "ETIMEDOUT",
      "ENOTFOUND",
      "ECONNREFUSED",
      "read ECONNRESET",
    ];
    const isIgnored = ignoredErrors.some(
      (msg) => error.message?.includes(msg) || error.code === msg,
    );
    if (isIgnored) return;

    logErrorBox("uncaught exception", error.message);
    console.error(c.gray(error.stack));
    logger.system("system", "Engine is still running");
  });

  process.on("unhandledRejection", (reason, promise) => {
    logErrorBox("unhandled rejection", String(reason));
    console.error(c.gray("Promise:"), promise);
    logger.system("system", "Engine is still running");
  });

  process.on("warning", (warning) => {
    logger.warn("system", `${warning.name}: ${warning.message}`);
  });

  process.on("SIGINT", async () => {
    console.log("");
    logger.system("system", "Received STOP signal (SIGINT)");
    logger.info("database", "Saving data to local storage...");
    try {
      const db = getDatabase();
      db.save();
      logger.success("database", "All data successfully saved");
    } catch (error) {
      logger.warn("database", `save failed: ${error.message}`);
    }
    logger.info("system", "Engine stopped safely");
    process.exit(0);
  });

  process.on("SIGTERM", () => {
    console.log("");
    logger.system("system", "Received TERMINATE signal (SIGTERM)");
    process.exit(0);
  });

  logger.success("system", "Anti-Crash Protection is Active");
}

async function main() {
  const jsonSettings = loadSettings();
  if (jsonSettings.bot?.name) config.bot.name = jsonSettings.bot.name;
  if (jsonSettings.bot?.version) config.bot.version = jsonSettings.bot.version;
  if (jsonSettings.bot?.developer) config.bot.developer = jsonSettings.bot.developer;
  if (jsonSettings.bot?.mode) config.mode = jsonSettings.bot.mode;

  await playBootSequence({
    name: config.bot?.name || "WeixiMD",
    version: config.bot?.version || "1.1.0",
    developer: config.bot?.developer || "vinovian7",
    mode: config.mode || "public",
  });
  setupAntiCrash();

  const dbPath = path.join(
    process.cwd(),
    config.database?.path || "./database/main",
  );
  await initDatabase(dbPath);
  const db = getDatabase();

  await spinText("system", "Starting local asset cache server...", { tone: "accent" });
  await preloadAssets(config.assets);

  const savedMode = db.setting("botMode");
  if (savedMode && (savedMode === "self" || savedMode === "public"))
    config.mode = savedMode;
  const savedPremium = db.setting("premiumUsers");
  if (Array.isArray(savedPremium)) config.premiumUsers = savedPremium;
  const savedBanned = db.setting("bannedUsers");
  if (Array.isArray(savedBanned)) config.bannedUsers = savedBanned;

  const pCount = Array.isArray(savedPremium) ? savedPremium.length : 0;
  const bCount = Array.isArray(savedBanned) ? savedBanned.length : 0;
  logger.success(
    "database",
    `Database initialized | Mode: ${config.mode} | Premium: ${pCount} | Banned: ${bCount}`,
  );

  const pluginsPath = path.join(process.cwd(), "plugins");
  const pluginCount = await loadPlugins(pluginsPath);
  logger.success("plugin", `${pluginCount} modules loaded successfully`);

  if (config.dev?.watchPlugins)
    startDevWatcher(pluginsPath);
  if (config.dev?.watchSrc) {
    const srcPath = path.join(process.cwd(), "src");
    startSrcWatcher(srcPath);
  }
  startRootWatcher(process.cwd());

  initScheduler(config);

  const bootTime = Date.now() - startTime;
  logger.success("boot", `System initialized in ${bootTime}ms`);
  divider();
  const platformConfig = loadPlatformConfig();
  const core = createCore({
    legacyConfig: config,
    platformConfig,
    db,
    getUptime: () => Date.now() - startTime,
  });

  const enabledPlatforms = Object.entries(platformConfig.platforms || {}).filter(
    ([, cfg]) => cfg?.enabled,
  );
  if (enabledPlatforms.length === 0) {
    logger.warn("adapter", "Tidak ada platform yang enabled di config.json");
    return;
  }

  for (const [name, cfg] of Object.entries(platformConfig.platforms || {})) {
    if (!cfg?.enabled) continue;
    try {
      logger.info("adapter", `Loading adapter: ${name}`);
      const { start } = await import(`./adapters/${name}/index.js`);
      await start(cfg, core);
      logger.success("adapter", `Adapter "${name}" started`);
    } catch (error) {
      logger.error("adapter", `Adapter "${name}" gagal start: ${error.message}`);
      if (config.dev?.debugLog) console.error(c.gray(error.stack));
    }
  }
}

main().catch((error) => {
  logErrorBox("Fatal Error", error.message);
  console.error(c.gray(error.stack));
  process.exit(1);
});
