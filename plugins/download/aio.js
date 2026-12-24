import { aiodl, detectPlatform } from "../../src/scraper/aio.js";
import te from "../../src/lib/vino-error.js";
import { saluranCtx } from "../../src/lib/vino-context.js";

const pluginConfig = {
  name: "aio",
  alias: ["allinone", "download", "dl"],
  category: "downloader",
  description:
    "All in one downloader (IG, TikTok, FB, Twitter, YouTube, Pinterest, CapCut, dll)",
  usage: ".aio <url> [mp3]",
  example: ".aio https://instagram.com/p/xxx",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 10,
  energi: 1,
  isEnabled: true,
};

const MAX_MEDIA = 10;

async function handler(m, { sock }) {
  const raw = m.text?.trim() || "";
  const url = raw.match(/https?:\/\/[^\s]+/i)?.[0]?.replace(/[)>.,]+$/, "");
  const audioOnly = /\b(mp3|audio)\b/i.test(raw.replace(url || "", ""));

  if (!url) {
    return m.reply(
      `📥 *ᴀʟʟ ɪɴ ᴏɴᴇ ᴅᴏᴡɴʟᴏᴀᴅᴇʀ*\n\n` +
        `> Download dari berbagai platform!\n\n` +
        `╭┈┈⬡「 🌐 *ᴘʟᴀᴛꜰᴏʀᴍ* 」\n` +
        `┃ • Instagram\n┃ • TikTok\n┃ • Facebook\n┃ • Twitter/X\n` +
        `┃ • YouTube\n┃ • Pinterest\n┃ • CapCut\n┃ • Threads / Reddit\n` +
        `╰┈┈┈┈┈┈┈┈⬡\n\n` +
        `> *Contoh:* ${m.prefix}aio https://instagram.com/p/xxx\n` +
        `> *Audio saja:* ${m.prefix}aio <url> mp3`,
    );
  }

  if (!detectPlatform(url)) {
    return m.reply(
      `❌ Platform tidak dikenali. Pastikan link dari IG, TikTok, FB, X, YouTube, Pinterest, CapCut, Threads, atau Reddit.`,
    );
  }

  await m.react("🕕");

  try {
    const result = await aiodl(url, { audioOnly });
    const media = [...new Map(
      (result?.media || []).filter((i) => i?.url).map((i) => [i.url, i]),
    ).values()].slice(0, MAX_MEDIA);

    if (!media.length) {
      await m.react("❌");
      return m.reply(`❌ Gagal mengambil media. Pastikan URL valid dan tidak private.`);
    }

    const ctxInfo = saluranCtx();
    const caption =
      `📥 *${result.platform?.toUpperCase() || "AIO"}*` +
      (result.title ? `\n> ${String(result.title).slice(0, 300)}` : "") +
      (result.author ? `\n> 👤 ${result.author}` : "") +
      (media[0].quality ? `\n> 🎞️ ${media[0].quality}` : "");

    let sent = 0;
    for (const [i, item] of media.entries()) {
      try {
        if (item.type === "audio") {
          await sock.sendMessage(
            m.chat,
            { audio: { url: item.url }, mimetype: "audio/mpeg", contextInfo: ctxInfo },
            { quoted: m },
          );
        } else {
          await sock.sendMedia(
            m.chat,
            item.url,
            i === 0 ? caption : null,
            m,
            { type: item.type === "video" ? "video" : "image", contextInfo: ctxInfo },
          );
        }
        sent++;
      } catch (e) {
        console.error(`[aio] gagal kirim media ${i + 1}:`, e.message);
      }
    }

    await m.react(sent ? "✅" : "❌");
    if (!sent) return m.reply(`❌ Media ketemu, tapi gagal dikirim. Coba lagi nanti.`);
  } catch (error) {
    console.error("[aio]", error);
    await m.react("☢");
    m.reply(te(m.prefix, m.command, m.pushName));
  }
}

export { pluginConfig as config, handler };
