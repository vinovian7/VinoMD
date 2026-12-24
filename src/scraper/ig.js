import { igdl } from "btch-downloader";
import axios from "axios";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function detectType(url) {
  try {
    const res = await axios.head(url, { timeout: 10000, maxRedirects: 5 });
    return String(res.headers["content-type"] || "").startsWith("video") ? "video" : "image";
  } catch {
    return /\.mp4(\?|$)/i.test(url) ? "video" : "image";
  }
}

export default async function instagramDownloader(url) {
  let items = [];
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const res = await igdl(url);
      items = (res?.result || []).filter((x) => x?.url);
      if (items.length) break;
    } catch {}
    if (attempt < 5) await sleep(1500 * attempt);
  }
  if (!items.length) throw new Error("Gagal mengambil media Instagram, coba lagi nanti.");

  const media = [];
  for (const item of items) {
    media.push({ type: await detectType(item.url), url: item.url, thumbnail: item.thumbnail || null });
  }
  return { username: null, title: null, thumbnail: media[0]?.thumbnail || null, media };
}
