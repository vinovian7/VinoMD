import { generateWAMessageFromContent, prepareWAMessageMedia, proto } from "haidar";
import { getAssetBuffer } from "../../src/lib/vino-asset-manager.js";
import { getCaseCommands } from "../../case/vino.js";
import { getAllPlugins } from "../../src/lib/vino-plugins.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import te from "../../src/lib/vino-error.js";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const helpPath = path.join(__dirname, "..", "..", "src", "data", "command-help.json");
const helpCatalog = JSON.parse(fs.readFileSync(helpPath, "utf8"));

const pluginConfig = {
  name: "carifitur",
  alias: ["searchcmd", "findcmd", "cari", "search", "cf"],
  category: "main",
  description: "Mencari fitur berdasarkan keyword dengan detail lengkap",
  usage: ".carifitur <keyword>",
  example: ".carifitur sticker",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};
function levenshteinDistance(str1, str2) {
  const m = str1.length;
  const n = str2.length;
  const dp = Array(m + 1)
    .fill(null)
    .map(() => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}
function getSimilarity(str1, str2) {
  if (typeof str1 !== "string" || typeof str2 !== "string") return 0;
  const maxLen = Math.max(str1.length, str2.length);
  if (maxLen === 0) return 1;
  const distance = levenshteinDistance(str1.toLowerCase(), str2.toLowerCase());
  return (maxLen - distance) / maxLen;
}
function matchesKeyword(text, keyword) {
  if (!text || !keyword) return false;
  if (typeof text !== "string" || typeof keyword !== "string") return false;
  const textLower = text.toLowerCase();
  const keywordLower = keyword.toLowerCase();
  if (textLower.includes(keywordLower)) return true;
  if (keywordLower.includes(textLower)) return true;
  const words = textLower.split(/\s+/);
  for (const word of words) {
    if (word.includes(keywordLower) || keywordLower.includes(word)) return true;
  }
  const similarity = getSimilarity(textLower, keywordLower);
  if (similarity >= 0.6) return true;
  return false;
}
function loadAllPlugins() {
  const plugins = [];
  const registeredPlugins = [...new Set(getAllPlugins())];
  const seenNames = new Set();
  for (const plugin of registeredPlugins) {
    const config = plugin?.config;
    if (!config?.name) continue;
    const names = Array.isArray(config.name) ? config.name : [config.name];
    for (const name of names) {
      const normalizedName = String(name).toLowerCase();
      if (seenNames.has(normalizedName)) continue;
      seenNames.add(normalizedName);
      plugins.push({
        name: normalizedName,
        alias: Array.isArray(config.alias)
          ? config.alias
          : config.alias
            ? [config.alias]
            : [],
        category: config.category || "other",
        description: config.description || "Tidak ada deskripsi",
        usage: config.usage || "",
        example: config.example || "",
        isEnabled: config.isEnabled !== false,
        isPremium: config.isPremium || false,
        isOwner: config.isOwner || false,
        cooldown: config.cooldown || 0,
        energi: config.energi || 0,
        isCase: false,
      });
    }
  }
  const caseCommands = getCaseCommands();
  const caseAliases = {
    cping: ["cspeed", "clatency"],
    listallcase: ["lcase", "caselist", "allcase"],
    listallplugin: ["lplugin", "pluginlist", "allplugin"],
  };
  const caseDescriptions = {
    cping: "Cek ping case system",
    listallcase: "Lihat daftar semua case commands",
    listallplugin: "Lihat daftar semua plugin commands",
  };
  for (const [category, commands] of Object.entries(caseCommands)) {
    for (const cmd of commands) {
      if (seenNames.has(cmd)) continue;
      seenNames.add(cmd);
      plugins.push({
        name: cmd,
        alias: caseAliases[cmd] || [],
        category: category,
        description: caseDescriptions[cmd] || "Case command",
        usage: `.${cmd}`,
        example: `.${cmd}`,
        isEnabled: true,
        isPremium: false,
        isOwner: false,
        cooldown: 5,
        energi: 0,
        isCase: true,
      });
    }
  }
  for (const [name, item] of Object.entries(helpCatalog)) {
    if (seenNames.has(name)) continue;
    seenNames.add(name);
    plugins.push({
      name,
      alias: item.alias || [],
      category: "guide",
      description: item.description || "Tidak ada deskripsi",
      usage: item.usage || `.${name}`,
      example: (item.examples || [])[0] || `.${name}`,
      isEnabled: true,
      isPremium: false,
      isOwner: false,
      cooldown: 0,
      energi: 0,
      isCase: false,
    });
  }
  return plugins;
}
async function handler(m, { sock }) {
  const keyword = m.text;
  if (!keyword) {
    return m.reply(
      `🔍 *ᴄᴀʀɪ ꜰɪᴛᴜʀ*\n\n` +
      `╭┈┈⬡「 📋 *ᴄᴀʀᴀ ᴘᴀᴋᴀɪ* 」\n` +
      `┃ \`${m.prefix}carifitur <keyword>\`\n` +
      `╰┈┈⬡\n\n` +
      `> Contoh:\n` +
      `\`${m.prefix}carifitur sticker\`\n` +
      `\`${m.prefix}carifitur download\`\n` +
      `\`${m.prefix}carifitur game\``,
    );
  }
  m.react("🕕");
  try {
    const allPlugins = loadAllPlugins();
    const matches = [];
    for (const plugin of allPlugins) {
      if (!plugin.isEnabled) continue;
      let isMatch = false;
      let matchScore = 0;
      let matchReason = "";
      if (matchesKeyword(plugin.name, keyword)) {
        isMatch = true;
        matchScore = Math.max(
          matchScore,
          getSimilarity(plugin.name, keyword) * 1.2,
        );
        matchReason = "nama";
      }
      for (const alias of plugin.alias) {
        if (matchesKeyword(alias, keyword)) {
          isMatch = true;
          matchScore = Math.max(
            matchScore,
            getSimilarity(alias, keyword) * 1.1,
          );
          matchReason = matchReason || "alias";
        }
      }
      if (matchesKeyword(plugin.description, keyword)) {
        isMatch = true;
        matchScore = Math.max(
          matchScore,
          getSimilarity(plugin.description, keyword) * 0.8,
        );
        matchReason = matchReason || "deskripsi";
      }
      if (matchesKeyword(plugin.category, keyword)) {
        isMatch = true;
        matchScore = Math.max(
          matchScore,
          getSimilarity(plugin.category, keyword) * 0.7,
        );
        matchReason = matchReason || "kategori";
      }
      if (isMatch) {
        matches.push({ ...plugin, score: matchScore, matchReason });
      }
    }
    matches.sort((a, b) => b.score - a.score);
    if (matches.length === 0) {
      m.react("❌");
      return m.reply(
        `🔍 *ʜᴀsɪʟ ᴘᴇɴᴄᴀʀɪᴀɴ*\n\n> Tidak ditemukan fitur dengan keyword \`${keyword}\``,
      );
    }
    let text = `🔍 *ʜᴀsɪʟ ᴘᴇɴᴄᴀʀɪᴀɴ: "${keyword}"*\n`;
    text += `> Ditemukan *${matches.length}* fitur\n`;
    text += `> Pilih salah satu command di bawah:\n\n`;
    const topMatches = matches.slice(0, 5);
    for (let i = 0; i < topMatches.length; i++) {
      const p = topMatches[i];
      const badges = [];
      if (p.isPremium) badges.push("💎");
      if (p.isOwner) badges.push("👑");
      text += `*${i + 1}. ${m.prefix}${p.name}* ${badges.join("")}\n`;
      text += `📁 Kategori: \`${p.category}\`\n`;
      text += `📝 ${p.description.slice(0, 50)}${p.description.length > 50 ? "..." : ""}\n`;
      if (p.usage) {
        const usage = p.usage.replace(/^\./, m.prefix || ".");
        text += `💡 Cara pakai: \`${usage}\`\n`;
      }
      if (p.cooldown > 0) text += `⏱️ Cooldown: ${p.cooldown}s\n`;
      text += `\n`;
    }
    if (matches.length > topMatches.length) {
      text += `_Menampilkan 5 hasil teratas. Gunakan keyword lebih spesifik untuk mempersempit hasil._`;
    }
    const buttons = topMatches.map((p) => ({
      title: `${m.prefix}${p.name}`,
      description: `${p.category} • ${p.description.slice(0, 40)}`,
      id: `${m.prefix}${p.name}`,
    }));
    m.react("✅");
    const imgBuf = getAssetBuffer("vino");
    let headerMedia = {};
    if (imgBuf) {
      const media = await prepareWAMessageMedia(
        { image: imgBuf },
        { upload: sock.waUploadToServer },
      );
      headerMedia = { hasMediaAttachment: true, imageMessage: media.imageMessage };
    }
    const content = {
      viewOnceMessage: {
        message: {
          interactiveMessage: proto.Message.InteractiveMessage.create({
            body: proto.Message.InteractiveMessage.Body.create({ text }),
            footer: proto.Message.InteractiveMessage.Footer.create({ text: "" }),
            header: proto.Message.InteractiveMessage.Header.create({
              title: "",
              subtitle: "",
              hasMediaAttachment: false,
              ...headerMedia,
            }),
            nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
              buttons: [
                {
                  name: "single_select",
                  buttonParamsJson: JSON.stringify({
                    title: "📋 Pilih Command",
                    sections: [
                      {
                        title: `Hasil untuk "${keyword}"`,
                        rows: buttons,
                      },
                    ],
                  }),
                },
              ],
            }),
          }),
        },
      },
    };
    const msg = generateWAMessageFromContent(m.chat, content, { quoted: m });
    await sock.relayMessage(m.chat, msg.message, {
      messageId: msg.key.id,
      additionalNodes: [
        {
          tag: "biz",
          attrs: {},
          content: [
            {
              tag: "interactive",
              attrs: { type: "native_flow", v: "1" },
              content: [
                { tag: "native_flow", attrs: { v: "9", name: "mixed" } },
              ],
            },
          ],
        },
      ],
    });
  } catch (error) {
    m.react("☢");
    m.reply(te(m.prefix, m.command, m.pushName));
  }
}
export { pluginConfig as config, handler };
