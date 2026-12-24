import { ytMp4Buffer } from "../../src/scraper/ytdl.js";

const pluginConfig = {
  name: "ytmp4",
  alias: ["youtubemp4", "ytvideo"],
  category: "download",
  description: "Download video YouTube",
  usage: ".ytmp4 <url>",
  example: ".ytmp4 https://youtube.com/watch?v=xxx",
  cooldown: 20,
  energi: 2,
  isEnabled: true,
};

async function handler(m, { sock }) {
  const url = m.text?.trim();
  if (!url)
    return m.reply(`Contoh: ${m.prefix}ytmp4 https://youtube.com/watch?v=xxx`);
  if (!url.includes("youtube.com") && !url.includes("youtu.be"))
    return m.reply("❌ URL harus YouTube");

  m.react("🕕");

  try {
    const res = await ytMp4Buffer(url);
    if (!res?.status) throw new Error(res?.mess || "Gagal mengunduh video");

    await sock.sendMessage(
      m.chat,
      {
        video: res.buffer,
        mimetype: "video/mp4",
        caption: res.title ? `🎬 ${res.title}` : "✅ Berhasil diunduh",
      },
      { quoted: m }
    );
    m.react("✅");
  } catch (err) {
    console.error("[YTMP4]", err);
    m.react("❌");
    m.reply(`Gagal mengunduh video.\n${err.message || ""}`.trim());
  }
}

export { pluginConfig as config, handler };