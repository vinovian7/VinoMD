import axios from "axios";
import * as cheerio from "cheerio";
import he from "he";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CACHE_FILE = path.resolve(__dirname, "../data/cache-mlbb.json");
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 jam
const REQUEST_TIMEOUT_MS = 15000;
const MAX_RETRIES = 3;

const GMS_API_URL =
  "https://api.gms.moontontech.com/api/gms/source/2669606/2756564";
const FANDOM_API_URL = "https://mobile-legends.fandom.com/api.php";

const DEFAULT_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "application/json, text/plain, */*",
  "Accept-Language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7",
};

const memoryCache = {
  list: null,
  details: new Map(),
};

let fileCacheLoaded = false;

async function loadFileCache() {
  if (fileCacheLoaded) return;
  fileCacheLoaded = true;
  try {
    const raw = await fs.readFile(CACHE_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed?.list && isFresh(parsed.list.timestamp)) {
      memoryCache.list = parsed.list;
    }
    if (parsed?.details && typeof parsed.details === "object") {
      for (const [key, entry] of Object.entries(parsed.details)) {
        if (entry && isFresh(entry.timestamp)) {
          memoryCache.details.set(key, entry);
        }
      }
    }
  } catch {
    // Cache belum ada atau rusak, abaikan dan buat ulang saat save
  }
}

async function saveFileCache() {
  try {
    const detailsObj = {};
    for (const [key, entry] of memoryCache.details.entries()) {
      if (isFresh(entry.timestamp)) {
        detailsObj[key] = entry;
      }
    }
    const payload = {
      list: memoryCache.list,
      details: detailsObj,
    };
    await fs.mkdir(path.dirname(CACHE_FILE), { recursive: true });
    await fs.writeFile(CACHE_FILE, JSON.stringify(payload, null, 2), "utf8");
  } catch (err) {
    console.warn("[MLBB Scraper] Gagal menyimpan cache:", err.message);
  }
}

function isFresh(timestamp) {
  return typeof timestamp === "number" && Date.now() - timestamp < CACHE_TTL_MS;
}

async function withRetry(fn, label = "request", retries = MAX_RETRIES) {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const result = await fn();
      if (result !== null && result !== undefined) {
        return result;
      }
      throw new Error(`Data kosong dari ${label}`);
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        const delay = 400 * attempt;
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }
  throw new Error(
    `[MLBB Scraper] Gagal ${label} setelah ${retries} percobaan: ${lastError?.message || "Unknown error"}`
  );
}

function cleanText(raw) {
  if (!raw) return null;
  let text = String(raw);
  text = text.replace(/<br\s*\/?>/gi, "\n");
  text = text.replace(/<\/?[^>]+>/g, "");
  text = he.decode(text);
  text = text.replace(/\u00a0/g, " ");
  text = text.replace(/[ \t]+/g, " ");
  text = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");
  text = text.replace(/\n{3,}/g, "\n\n").trim();
  return text || null;
}

function normalizeQuery(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .trim();
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

function similarityScore(query, candidate) {
  const q = normalizeQuery(query);
  const c = normalizeQuery(candidate);
  if (!q || !c) return 0;
  if (q === c) return 1;
  if (c.includes(q) || q.includes(c)) {
    const ratio = Math.min(q.length, c.length) / Math.max(q.length, c.length);
    return 0.75 + ratio * 0.2;
  }
  const dist = levenshtein(q, c);
  const maxLen = Math.max(q.length, c.length);
  return Math.max(0, 1 - dist / maxLen);
}

function findBestHeroMatch(query, list) {
  const qNorm = normalizeQuery(query);
  if (!qNorm) return { match: null, suggestions: [] };

  const exact = list.find((h) => normalizeQuery(h.name) === qNorm);
  if (exact) return { match: exact, suggestions: [] };

  const scored = list
    .map((h) => ({
      hero: h,
      score: similarityScore(query, h.name),
    }))
    .sort((a, b) => b.score - a.score);

  const best = scored[0];
  const threshold = qNorm.length <= 3 ? 0.65 : 0.55;
  if (best && best.score >= threshold) {
    return {
      match: best.hero,
      suggestions: scored.slice(1, 5).map((s) => s.hero.name),
    };
  }

  return {
    match: null,
    suggestions: scored
      .filter((s) => s.score >= 0.35)
      .slice(0, 5)
      .map((s) => s.hero.name),
  };
}

function parseCdAndCost(raw) {
  const cleaned = cleanText(raw);
  if (!cleaned) return { cooldown: null, cost: null };

  let cooldown = null;
  let cost = null;

  const cdMatch = cleaned.match(/CD\s*:\s*([0-9]+(?:\.[0-9]+)?(?:\s*\/\s*[0-9]+(?:\.[0-9]+)?)*)/i);
  if (cdMatch) {
    const val = cdMatch[1].replace(/\s*\/\s*/g, "/").trim();
    cooldown = val.endsWith("s") ? val : `${val}s`;
  }

  const costMatch = cleaned.match(
    /(Mana|Energy|Stamina|Heat|Rage|Fury|Blood|Charge|Power)?\s*Cost\s*:\s*([0-9]+(?:\.[0-9]+)?(?:\s*\/\s*[0-9]+(?:\.[0-9]+)?)*)/i
  );
  if (costMatch) {
    const type = costMatch[1] ? ` ${costMatch[1].trim()}` : "";
    const val = costMatch[2].replace(/\s*\/\s*/g, "/").trim();
    cost = `${val}${type}`.trim();
  }

  return { cooldown, cost };
}

function mapSkillType(index, total) {
  if (index === 0) return "Pasif";
  if (total >= 3 && index === total - 1) return "Ultimate";
  return `Skill ${index}`;
}

function fixFandomImageUrl(url) {
  if (!url) return null;
  let fixed = url.trim();
  if (fixed.startsWith("//")) fixed = `https:${fixed}`;
  if (fixed.includes("static.wikia.nocookie.net")) {
    fixed = fixed.replace(/\/scale-to-width-down\/\d+/i, "");
  }
  return fixed;
}

async function fetchFandomFallback(heroName) {
  const { data } = await axios.get(FANDOM_API_URL, {
    params: {
      action: "parse",
      page: heroName,
      prop: "text",
      format: "json",
    },
    headers: DEFAULT_HEADERS,
    timeout: REQUEST_TIMEOUT_MS,
  });

  const html = data?.parse?.text?.["*"];
  if (!html) return null;

  const $ = cheerio.load(html);
  const skills = [];

  $(".ability-table, .skill-box, table.wikitable").each((_, el) => {
    const rows = $(el).find("tr");
    if (!rows.length) return;
    const text = cleanText($(el).text());
    if (!text) return;
    if (/passive|cooldown|mana cost|energy cost/i.test(text) && skills.length < 6) {
      const name = cleanText($(el).find("th, b").first().text()) || "Unknown Skill";
      const icon = fixFandomImageUrl(
        $(el).find("img").first().attr("data-src") ||
          $(el).find("img").first().attr("src")
      );
      if (name.length < 60 && text.length > 20) {
        skills.push({
          type: mapSkillType(skills.length, 4),
          name,
          description: text,
          cooldown: null,
          cost: null,
          icon,
        });
      }
    }
  });

  return {
    source: `https://mobile-legends.fandom.com/wiki/${encodeURIComponent(heroName.replace(/\s+/g, "_"))}`,
    skills,
  };
}

/**
 * Mengambil daftar semua hero Mobile Legends: Bang Bang (MLBB)
 * dari API resmi Moonton GMS (bahasa Indonesia).
 */
export async function mlHeroList() {
  await loadFileCache();
  if (memoryCache.list && isFresh(memoryCache.list.timestamp)) {
    return memoryCache.list.data;
  }

  const list = await withRetry(async () => {
    const { data } = await axios.post(
      GMS_API_URL,
      {
        pageSize: 200,
        pageIndex: 1,
        fields: [
          "data.hero_id",
          "data.hero.data.name",
          "data.hero.data.sortlabel",
          "data.hero.data.roadsortlabel",
          "data.url",
        ],
      },
      {
        headers: {
          ...DEFAULT_HEADERS,
          "Content-Type": "application/json",
          "x-lang": "id",
        },
        timeout: REQUEST_TIMEOUT_MS,
      }
    );

    const records = data?.data?.records;
    if (!Array.isArray(records) || records.length === 0) {
      throw new Error(
        "Field data.data.records kosong atau berubah pada API GMS MLBB"
      );
    }

    return records
      .map((rec) => {
        const heroId = rec?.data?.hero_id;
        const heroData = rec?.data?.hero?.data || {};
        const name = cleanText(heroData.name);
        if (!heroId || !name) return null;
        const role = Array.isArray(heroData.sortlabel)
          ? heroData.sortlabel.map((r) => cleanText(r)).filter(Boolean).join(" / ") || null
          : null;
        const lane = Array.isArray(heroData.roadsortlabel)
          ? heroData.roadsortlabel.map((l) => cleanText(l)).filter(Boolean).join(" / ") || null
          : null;
        return {
          id: heroId,
          name,
          role,
          lane,
          url: rec?.data?.url || null,
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.name.localeCompare(b.name));
  }, "fetch mlHeroList");

  memoryCache.list = {
    timestamp: Date.now(),
    data: list,
  };
  await saveFileCache();
  return list;
}

/**
 * Mengambil detail lengkap hero MLBB berdasarkan nama (case-insensitive & fuzzy match).
 */
export async function mlHero(query) {
  const input = String(query || "").trim();
  if (!input) {
    throw new Error("Nama hero MLBB tidak boleh kosong.");
  }

  await loadFileCache();
  const list = await mlHeroList();
  const { match, suggestions } = findBestHeroMatch(input, list);

  if (!match) {
    const err = new Error(
      `Hero MLBB "${input}" tidak ditemukan.` +
        (suggestions.length
          ? ` Mungkin maksud kamu: ${suggestions.join(", ")}`
          : "")
    );
    err.suggestions = suggestions;
    throw err;
  }

  const cacheKey = String(match.id);
  const cached = memoryCache.details.get(cacheKey);
  if (cached && isFresh(cached.timestamp)) {
    return cached.data;
  }

  const detail = await withRetry(async () => {
    const { data } = await axios.post(
      GMS_API_URL,
      {
        pageSize: 1,
        pageIndex: 1,
        filters: [
          {
            field: "data.hero_id",
            operator: "eq",
            value: match.id,
          },
        ],
      },
      {
        headers: {
          ...DEFAULT_HEADERS,
          "Content-Type": "application/json",
          "x-lang": "id",
        },
        timeout: REQUEST_TIMEOUT_MS,
      }
    );

    const record = data?.data?.records?.[0]?.data;
    if (!record || !record.hero?.data) {
      throw new Error(
        `Struktur detail hero_id=${match.id} (${match.name}) tidak ditemukan pada API GMS MLBB`
      );
    }

    const hero = record.hero.data;
    const role = Array.isArray(hero.sortlabel)
      ? hero.sortlabel.map((r) => cleanText(r)).filter(Boolean).join(" / ") || null
      : null;
    const lane = Array.isArray(hero.roadsortlabel)
      ? hero.roadsortlabel.map((l) => cleanText(l)).filter(Boolean).join(" / ") || null
      : null;
    const description = cleanText(hero.story) || cleanText(hero.tale) || null;
    const image =
      record.head_big ||
      hero.painting ||
      hero.squareheadbig ||
      record.head ||
      hero.head ||
      null;

    const skillGroup = Array.isArray(hero.heroskilllist)
      ? hero.heroskilllist[0]
      : null;
    const rawSkills = Array.isArray(skillGroup?.skilllist)
      ? skillGroup.skilllist
      : [];

    let skills = rawSkills.map((s, idx) => {
      const { cooldown, cost } = parseCdAndCost(s["skillcd&cost"]);
      return {
        type: mapSkillType(idx, rawSkills.length),
        name: cleanText(s.skillname) || `Skill ${idx}`,
        description: cleanText(s.skilldesc),
        cooldown,
        cost,
        icon: s.skillicon || null,
      };
    });

    let source =
      record.url ||
      `https://play.mobilelegends.com/lore/hero/${encodeURIComponent(hero.name || match.name)}`;

    if (!skills.length) {
      try {
        const fallback = await fetchFandomFallback(hero.name || match.name);
        if (fallback?.skills?.length) {
          skills = fallback.skills;
          source = `${source} | ${fallback.source}`;
        }
      } catch (err) {
        console.warn(
          `[MLBB Scraper] Fallback Fandom gagal untuk ${match.name}:`,
          err.message
        );
      }
    }

    return {
      game: "mlbb",
      name: cleanText(hero.name) || match.name,
      role,
      lane,
      description,
      image,
      skills,
      source,
    };
  }, `fetch mlHero(${match.name})`);

  memoryCache.details.set(cacheKey, {
    timestamp: Date.now(),
    data: detail,
  });
  await saveFileCache();
  return detail;
}

export default { mlHero, mlHeroList };
