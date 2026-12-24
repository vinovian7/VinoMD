import fs from "fs";
import path from "path";

const DEFAULT_PLATFORM_CONFIG = {
  platforms: {
    whatsapp: { enabled: true },
    telegram: { enabled: false, token: "", ownerIds: [] },
    discord: { enabled: false, token: "", ownerIds: [] },
    matrix: {
      enabled: false,
      homeserver: "https://matrix.org",
      accessToken: "",
      ownerIds: [],
    },
  },
  plugins: {
    disabled: [],
    onlyWhatsapp: ["sticker", "toimg"],
  },
};

/**
 * Muat config.json (hanya saklar platform, token, ownerIds per platform, dan pembatas plugin).
 * Pengaturan lama (API key, owner WA, session, bot metadata) tetap di config.js & settings.json.
 */
export function loadPlatformConfig(configPath = path.join(process.cwd(), "config.json")) {
  if (!fs.existsSync(configPath)) {
    return structuredClone(DEFAULT_PLATFORM_CONFIG);
  }

  const raw = fs.readFileSync(configPath, "utf8");
  const parsed = JSON.parse(raw);

  const mergedPlatforms = { ...DEFAULT_PLATFORM_CONFIG.platforms };
  for (const [name, val] of Object.entries(parsed.platforms || {})) {
    mergedPlatforms[name] = {
      ...(DEFAULT_PLATFORM_CONFIG.platforms[name] || {}),
      ...(val || {}),
    };
  }

  return {
    ...structuredClone(DEFAULT_PLATFORM_CONFIG),
    ...parsed,
    platforms: mergedPlatforms,
    plugins: {
      disabled: Array.isArray(parsed.plugins?.disabled)
        ? parsed.plugins.disabled
        : [],
      onlyWhatsapp: Array.isArray(parsed.plugins?.onlyWhatsapp)
        ? parsed.plugins.onlyWhatsapp
        : DEFAULT_PLATFORM_CONFIG.plugins.onlyWhatsapp,
    },
  };
}

/**
 * Normalisasi ID user ke format "platform:id".
 * Contoh: "whatsapp:628123456789", "telegram:123456789", "discord:987654321".
 */
export function normalizeUserId(platform, rawId) {
  if (!rawId) return "";
  const str = String(rawId).trim();
  if (str.includes(":")) {
    const [prefix, rest] = str.split(":", 2);
    if (["whatsapp", "telegram", "discord", "matrix"].includes(prefix)) {
      return `${prefix}:${cleanRawId(prefix, rest)}`;
    }
  }
  return `${platform}:${cleanRawId(platform, str)}`;
}

function cleanRawId(platform, raw) {
  const value = String(raw || "").trim();
  if (platform === "whatsapp") {
    return value.split("@")[0].split(":")[0].replace(/[^\d]/g, "");
  }
  return value;
}

/**
 * Pisahkan "platform:id" menjadi { platform, id }.
 */
export function parseUserId(normalizedId) {
  const str = String(normalizedId || "").trim();
  const idx = str.indexOf(":");
  if (idx === -1) return { platform: "whatsapp", id: str };
  return { platform: str.slice(0, idx), id: str.slice(idx + 1) };
}

/**
 * Cek apakah pengirim adalah owner di platform-nya.
 * - WhatsApp: mendukung nomor WA polos dari config.js (owner.number) & format "whatsapp:628xxx".
 * - Non-WhatsApp (Telegram/Discord/Matrix): HANYA cek platformConfig.platforms[platform].ownerIds
 *   (serta opsional platformConfig.owners yang memiliki prefix platform sama).
 *   Nomor WA lama di config.js TIDAK otomatis menjadi owner di Telegram/Discord/Matrix.
 */
export function isOwner(senderId, legacyConfig = {}, platformConfig = {}) {
  if (!senderId) return false;

  const senderStr = String(senderId).trim();
  const senderParsed = parseUserId(
    senderStr.includes(":") ? senderStr : normalizeUserId("whatsapp", senderStr),
  );
  const platform = senderParsed.platform;
  const senderNormalized = `${platform}:${senderParsed.id}`;

  if (platform === "whatsapp") {
    const senderPlainWa = cleanRawId("whatsapp", senderParsed.id);
    const legacyOwners = Array.isArray(legacyConfig?.owner?.number)
      ? legacyConfig.owner.number
      : Array.isArray(legacyConfig?.owner)
        ? legacyConfig.owner
        : [];
    const waOwnerIds = Array.isArray(platformConfig?.platforms?.whatsapp?.ownerIds)
      ? platformConfig.platforms.whatsapp.ownerIds
      : [];
    const extraOwners = Array.isArray(platformConfig?.owners)
      ? platformConfig.owners
      : [];

    for (const entry of [...legacyOwners, ...waOwnerIds, ...extraOwners]) {
      const ownerStr = String(entry || "").trim();
      if (!ownerStr) continue;
      if (ownerStr.includes(":")) {
        const normalized = normalizeUserId(parseUserId(ownerStr).platform, ownerStr);
        if (normalized === senderNormalized) return true;
      } else {
        const plain = cleanRawId("whatsapp", ownerStr);
        if (plain && plain === senderPlainWa) return true;
      }
    }
    return false;
  }

  const platformOwnerIds = Array.isArray(platformConfig?.platforms?.[platform]?.ownerIds)
    ? platformConfig.platforms[platform].ownerIds
    : [];
  const extraOwners = Array.isArray(platformConfig?.owners)
    ? platformConfig.owners
    : [];

  for (const entry of platformOwnerIds) {
    const ownerStr = String(entry || "").trim();
    if (!ownerStr) continue;
    const normalized = ownerStr.includes(":")
      ? normalizeUserId(parseUserId(ownerStr).platform, ownerStr)
      : normalizeUserId(platform, ownerStr);
    if (normalized === senderNormalized) return true;
  }

  for (const entry of extraOwners) {
    const ownerStr = String(entry || "").trim();
    if (!ownerStr || !ownerStr.includes(":")) continue;
    const normalized = normalizeUserId(parseUserId(ownerStr).platform, ownerStr);
    if (normalized === senderNormalized) return true;
  }

  return false;
}
