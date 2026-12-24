import axios from "axios";
import * as cheerio from "cheerio";
import he from "he";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CACHE_FILE = path.resolve(__dirname, "../data/cache-hok.json");
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 jam
const REQUEST_TIMEOUT_MS = 15000;
const MAX_RETRIES = 3;

const FANDOM_API_URL = "https://honor-of-kings.fandom.com/api.php";
const FANDOM_WIKI_BASE = "https://honor-of-kings.fandom.com/wiki/";

const DEFAULT_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "application/json, text/plain, */*",
  "Accept-Language": "en-US,en;q=0.9,id;q=0.8",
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
    // Cache belum ada atau rusak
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
    console.warn("[HoK Scraper] Gagal menyimpan cache:", err.message);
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
    `[HoK Scraper] Gagal ${label} setelah ${retries} percobaan: ${lastError?.message || "Unknown error"}`
  );
}

function cleanText(raw) {
  if (!raw) return null;
  let text = String(raw);
  text = text.replace(/<br\s*\/?>/gi, "\n");
  text = text.replace(/<\/?[^>]+>/g, "");
  text = he.decode(text);
  text = text.replace(/\u00a0/g, " ");
  text = text.replace(/\[\d+\]/g, "");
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

function fixImageUrl(url) {
  if (!url) return null;
  let fixed = String(url).trim();
  if (!fixed || fixed.startsWith("data:")) return null;
  if (fixed.startsWith("//")) fixed = `https:${fixed}`;
  if (fixed.includes("static.wikia.nocookie.net")) {
    fixed = fixed.replace(
      /\/revision\/latest\/scale-to-width-down\/\d+/i,
      "/revision/latest"
    );
  }
  return fixed;
}

function mapHokSkillTypes(rawSkills) {
  let activeCount = 0;
  return rawSkills.map((s, idx) => {
    const rawType = (s.rawType || "").toLowerCase();
    let type;
    if (rawType.includes("passive")) {
      type = "Pasif";
    } else if (rawType.includes("ultimate")) {
      type = "Ultimate";
    } else if (rawType.includes("active") || rawType.includes("skill")) {
      activeCount += 1;
      type = `Skill ${activeCount}`;
    } else if (idx === 0) {
      type = "Pasif";
    } else {
      activeCount += 1;
      type = `Skill ${activeCount}`;
    }

    return {
      type,
      name: s.name,
      description: s.description,
      cooldown: s.cooldown || null,
      cost: s.cost || null,
      icon: s.icon || null,
    };
  });
}

function parseSkillNodes($, startNodes, formLabel = null) {
  const rawSkills = [];
  let current = null;

  const flushCurrent = () => {
    if (!current) return;
    current.description = cleanText(current.descParts.join("\n"));
    delete current.descParts;
    if (current.name && (current.description || current.rawType)) {
      if (formLabel) {
        current.name = `${current.name} (${formLabel})`;
      }
      rawSkills.push(current);
    }
    current = null;
  };

  for (const el of startNodes) {
    const node = $(el);
    const tag = el.tagName?.toLowerCase();
    if (tag === "h2") break;

    if (tag === "h3") {
      flushCurrent();
      const headingClone = node.clone();
      headingClone.find(".mw-editsection").remove();
      const skillName = cleanText(headingClone.text());
      if (skillName) {
        current = {
          name: skillName,
          rawType: null,
          descParts: [],
          cooldown: null,
          cost: null,
          icon: null,
        };
      }
    } else if (current) {
      if (tag === "figure" || tag === "div") {
        const img = node.find("img").first();
        if (img.length && !current.icon) {
          current.icon = fixImageUrl(img.attr("data-src") || img.attr("src"));
        }
      }

      if (tag === "dl") {
        const dts = node.find("dt");
        const dds = node.find("dd");
        dts.each((i, dt) => {
          const label = (cleanText($(dt).text()) || "").toLowerCase();
          const val = cleanText(dds.eq(i).text());
          if (!val) return;
          if (label.includes("type")) {
            current.rawType = val;
          } else if (label.includes("cooldown") || label === "cd") {
            current.cooldown = val;
          } else if (
            label.includes("cost") ||
            label.includes("mana") ||
            label.includes("energy")
          ) {
            current.cost = val;
          } else {
            current.descParts.push(`${cleanText($(dt).text())}: ${val}`);
          }
        });
      } else if (tag === "p" || tag === "ul" || tag === "ol") {
        const txt = cleanText(node.text());
        if (txt) {
          if (!current.cooldown) {
            const cdMatch = txt.match(
              /cooldown\s*[:\-]?\s*([0-9]+(?:\.[0-9]+)?(?:\s*\/\s*[0-9]+(?:\.[0-9]+)?)*\s*s?)/i
            );
            if (cdMatch) current.cooldown = cdMatch[1].trim();
          }
          if (!current.cost) {
            const costMatch = txt.match(
              /(?:mana|energy)\s*cost\s*[:\-]?\s*([0-9]+(?:\.[0-9]+)?(?:\s*\/\s*[0-9]+(?:\.[0-9]+)?)*)/i
            );
            if (costMatch) current.cost = costMatch[1].trim();
          }
          current.descParts.push(txt);
        }
      }
    }
  }

  flushCurrent();
  return rawSkills;
}

function parseSkillsFromHtml($) {
  const skillsHeading = $("h2")
    .filter((_, el) => /skills/i.test(cleanText($(el).text()) || ""))
    .first();

  if (!skillsHeading.length) {
    console.warn("[HoK Scraper] Heading <h2> Skills tidak ditemukan pada HTML wiki");
    return [];
  }

  const siblings = [];
  let cursor = skillsHeading.next();
  while (cursor.length && cursor[0].tagName?.toLowerCase() !== "h2") {
    siblings.push(cursor[0]);
    cursor = cursor.next();
  }

  const tabberEl = siblings.find(
    (el) =>
      $(el).hasClass("tabber") ||
      $(el).hasClass("wds-tabber") ||
      $(el).find(".wds-tab__content").length > 0
  );

  if (tabberEl) {
    const tabber = $(tabberEl);
    const labels = tabber
      .find(".wds-tabs__tab-label")
      .map((_, el) => cleanText($(el).text()))
      .get();
    const panels = tabber.find(".wds-tab__content");
    const combinedRaw = [];

    panels.each((i, panel) => {
      const formLabel = labels[i] || `Form ${i + 1}`;
      const children = $(panel).children().toArray();
      const parsed = parseSkillNodes($, children, formLabel);
      combinedRaw.push(...parsed);
    });

    if (combinedRaw.length) {
      return mapHokSkillTypes(combinedRaw);
    }
  }

  const rawSkills = parseSkillNodes($, siblings, null);
  return mapHokSkillTypes(rawSkills);
}

/**
 * Mengambil daftar semua hero Honor of Kings (HoK)
 * dari Honor of Kings Fandom MediaWiki API.
 */
export async function hokHeroList() {
  await loadFileCache();
  if (memoryCache.list && isFresh(memoryCache.list.timestamp)) {
    return memoryCache.list.data;
  }

  const list = await withRetry(async () => {
    const heroes = [];
    let cmcontinue = undefined;

    do {
      const params = {
        action: "query",
        list: "categorymembers",
        cmtitle: "Category:Heroes",
        cmlimit: 500,
        cmnamespace: 0,
        format: "json",
      };
      if (cmcontinue) params.cmcontinue = cmcontinue;

      const { data } = await axios.get(FANDOM_API_URL, {
        params,
        headers: DEFAULT_HEADERS,
        timeout: REQUEST_TIMEOUT_MS,
      });

      const members = data?.query?.categorymembers;
      if (!Array.isArray(members)) {
        throw new Error(
          "Field query.categorymembers tidak ditemukan pada API Fandom HoK"
        );
      }

      for (const m of members) {
        if (!m?.title) continue;
        if (/^(heroes|list of|category:|template:)/i.test(m.title.trim())) continue;
        heroes.push({
          name: cleanText(m.title),
          slug: m.title.replace(/\s+/g, "_"),
          url: `${FANDOM_WIKI_BASE}${encodeURIComponent(m.title.replace(/\s+/g, "_"))}`,
        });
      }

      cmcontinue = data?.continue?.cmcontinue;
    } while (cmcontinue);

    if (heroes.length === 0) {
      throw new Error("Daftar hero HoK kosong dari Category:Heroes");
    }

    return heroes.sort((a, b) => a.name.localeCompare(b.name));
  }, "fetch hokHeroList");

  memoryCache.list = {
    timestamp: Date.now(),
    data: list,
  };
  await saveFileCache();
  return list;
}

/**
 * Mengambil detail lengkap hero HoK berdasarkan nama (case-insensitive & fuzzy match).
 */
export async function hokHero(query) {
  const input = String(query || "").trim();
  if (!input) {
    throw new Error("Nama hero HoK tidak boleh kosong.");
  }

  await loadFileCache();
  const list = await hokHeroList();
  const { match, suggestions } = findBestHeroMatch(input, list);

  if (!match) {
    const err = new Error(
      `Hero HoK "${input}" tidak ditemukan.` +
        (suggestions.length
          ? ` Mungkin maksud kamu: ${suggestions.join(", ")}`
          : "")
    );
    err.suggestions = suggestions;
    throw err;
  }

  const cacheKey = normalizeQuery(match.name);
  const cached = memoryCache.details.get(cacheKey);
  if (cached && isFresh(cached.timestamp)) {
    return cached.data;
  }

  const detail = await withRetry(async () => {
    const { data } = await axios.get(FANDOM_API_URL, {
      params: {
        action: "parse",
        page: match.name,
        prop: "text",
        format: "json",
      },
      headers: DEFAULT_HEADERS,
      timeout: REQUEST_TIMEOUT_MS,
    });

    const html = data?.parse?.text?.["*"];
    if (!html) {
      throw new Error(
        `Field parse.text tidak ditemukan untuk hero HoK "${match.name}"`
      );
    }

    const $ = cheerio.load(html);
    $("script, style, noscript, .mw-editsection").remove();

    const title = cleanText(data?.parse?.title) || match.name;

    const profile = {};
    $(".pi-item.pi-data").each((_, el) => {
      const label = cleanText($(el).find(".pi-data-label").text());
      const value = cleanText($(el).find(".pi-data-value").text());
      if (label && value) {
        profile[label.toLowerCase()] = value;
      }
    });

    const role = profile.class || profile.role || null;
    const lane = profile.lanes || profile.lane || null;

    const imgEl = $(".pi-image img").first();
    let image = fixImageUrl(imgEl.attr("data-src") || imgEl.attr("src"));
    if (!image) {
      const fallbackImg = $(".mw-parser-output img").first();
      image = fixImageUrl(
        fallbackImg.attr("data-src") || fallbackImg.attr("src")
      );
    }

    let description = null;
    const descHeading = $("h2")
      .filter((_, el) =>
        /^(background|lore)$/i.test(cleanText($(el).text()) || "")
      )
      .first();

    if (descHeading.length) {
      const parts = [];
      let el = descHeading.next();
      while (el.length && el[0].tagName?.toLowerCase() !== "h2") {
        if (el[0].tagName?.toLowerCase() === "p") {
          const txt = cleanText(el.text());
          if (txt && txt.length > 20) parts.push(txt);
        }
        el = el.next();
      }
      if (parts.length) {
        description = parts.slice(0, 2).join("\n\n");
      }
    }

    if (!description) {
      const firstP = $(".mw-parser-output > p")
        .filter((_, el) => (cleanText($(el).text()) || "").length > 30)
        .first();
      description = cleanText(firstP.text());
    }

    const skills = parseSkillsFromHtml($);
    const source = `${FANDOM_WIKI_BASE}${encodeURIComponent(title.replace(/\s+/g, "_"))}`;

    return {
      game: "hok",
      name: title,
      role,
      lane,
      description,
      image,
      skills,
      source,
    };
  }, `fetch hokHero(${match.name})`);

  memoryCache.details.set(cacheKey, {
    timestamp: Date.now(),
    data: detail,
  });
  await saveFileCache();
  return detail;
}

export default { hokHero, hokHeroList };
