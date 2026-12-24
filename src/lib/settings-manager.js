import fs from "fs";
import path from "path";
import config from "../../config.js";

const SETTINGS_PATH = path.join(process.cwd(), "settings.json");

const DEFAULT_SETTINGS = {
  login: {
    method: "pairing", // "qr" | "pairing"
    customPairingCode: "",
    printQRSmall: true,
  },
  prefix: {
    multiPrefix: true,
    allSymbols: true,
    prefixes: [".", "!", "/", "#", "$", "?", "~", "+", "-", "*", "%", "&", "@", "^", ":", ";", "|", "\\", "_"],
    noPrefix: true,
  },
  typo: {
    enabled: true,
    maxResults: 3,
    minSimilarity: 0.55,
    maxDistance: 3,
    suggestOnNoPrefix: true,
    noPrefixMinSimilarity: 0.78,
  },
  bot: {
    name: "WeixiMD",
    version: "1.1.0",
    developer: "vinovian7",
    mode: "public",
    theme: "fungame",
  },
};

let _cachedSettings = null;
let _cachedMtimeMs = 0;

function deepMerge(target, source) {
  const output = { ...target };
  if (!source || typeof source !== "object") return output;
  for (const key of Object.keys(source)) {
    const val = source[key];
    if (
      val &&
      typeof val === "object" &&
      !Array.isArray(val) &&
      target[key] &&
      typeof target[key] === "object" &&
      !Array.isArray(target[key])
    ) {
      output[key] = deepMerge(target[key], val);
    } else if (val !== undefined) {
      output[key] = val;
    }
  }
  return output;
}

function loadSettings(force = false) {
  try {
    if (!fs.existsSync(SETTINGS_PATH)) {
      fs.writeFileSync(
        SETTINGS_PATH,
        JSON.stringify(DEFAULT_SETTINGS, null, 2),
        "utf8",
      );
      _cachedSettings = structuredClone(DEFAULT_SETTINGS);
      _cachedMtimeMs = fs.statSync(SETTINGS_PATH).mtimeMs;
      return _cachedSettings;
    }

    const stat = fs.statSync(SETTINGS_PATH);
    if (!force && _cachedSettings && stat.mtimeMs === _cachedMtimeMs) {
      return _cachedSettings;
    }

    const raw = fs.readFileSync(SETTINGS_PATH, "utf8");
    const parsed = JSON.parse(raw);
    _cachedSettings = deepMerge(DEFAULT_SETTINGS, parsed);
    _cachedMtimeMs = stat.mtimeMs;
    return _cachedSettings;
  } catch {
    return _cachedSettings || structuredClone(DEFAULT_SETTINGS);
  }
}

function saveSettings(partialOrFull) {
  const current = loadSettings(true);
  const merged = deepMerge(current, partialOrFull);
  fs.writeFileSync(SETTINGS_PATH, JSON.stringify(merged, null, 2), "utf8");
  _cachedSettings = merged;
  try {
    _cachedMtimeMs = fs.statSync(SETTINGS_PATH).mtimeMs;
  } catch {
    _cachedMtimeMs = Date.now();
  }
  return merged;
}

function getLoginConfig() {
  const settings = loadSettings();
  const login = settings.login || {};
  const envMethod = String(process.env.LOGIN_METHOD || "").trim().toLowerCase();
  const rawMethod = envMethod || String(login.method || "").trim().toLowerCase();

  let usePairingCode;
  if (["qr", "qrcode"].includes(rawMethod)) {
    usePairingCode = false;
  } else if (["pairing", "pair", "paircode", "code"].includes(rawMethod)) {
    usePairingCode = true;
  } else if (typeof login.usePairingCode === "boolean") {
    usePairingCode = login.usePairingCode;
  } else {
    usePairingCode = true;
  }

  return {
    method: usePairingCode ? "pairing" : "qr",
    usePairingCode,
    pairingNumber: String(config.session?.pairingNumber || "").replace(
      /[^0-9]/g,
      "",
    ),
    customPairingCode: String(
      process.env.PAIRING_CODE || login.customPairingCode || "",
    )
      .replace(/[^a-zA-Z0-9]/g, "")
      .toUpperCase(),
    printQRSmall: login.printQRSmall !== false,
  };
}

function getPrefixConfig() {
  const settings = loadSettings();
  const pref = settings.prefix || {};
  return {
    multiPrefix: pref.multiPrefix !== false,
    allSymbols: pref.allSymbols !== false,
    prefixes: Array.isArray(pref.prefixes) ? pref.prefixes : DEFAULT_SETTINGS.prefix.prefixes,
    noPrefix: pref.noPrefix !== false,
  };
}

function getTypoConfig() {
  const settings = loadSettings();
  const typo = settings.typo || {};
  return {
    enabled: typo.enabled !== false,
    maxResults: Number(typo.maxResults) || 3,
    minSimilarity: Number(typo.minSimilarity) || 0.55,
    maxDistance: Number(typo.maxDistance) || 3,
    suggestOnNoPrefix: typo.suggestOnNoPrefix !== false,
    noPrefixMinSimilarity: Number(typo.noPrefixMinSimilarity) || 0.78,
  };
}

export {
  SETTINGS_PATH,
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  getLoginConfig,
  getPrefixConfig,
  getTypoConfig,
};
