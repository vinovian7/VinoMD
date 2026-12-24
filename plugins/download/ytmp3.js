import fs from "fs";
import path from "path";
import https from "https";
import crypto from "crypto";
import { execFile } from "child_process";

const pluginConfig = {
  name: "ytmp3",
  alias: ["youtubemp3", "ytaudio"],
  category: "download",
  description: "Download audio YouTube menjadi MP3 secara lokal",
  usage: ".ytmp3 <url youtube>",
  example: ".ytmp3 https://youtube.com/watch?v=dQw4w9WgXcQ",
  cooldown: 20,
  energi: 2,
  isEnabled: true,
};

const YT_DLP_URL = "https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_linux";
const BIN_DIR = path.join(process.cwd(), "bin");
const YT_DLP_BIN = path.join(BIN_DIR, "yt-dlp_linux");
const TMP_DIR = path.join(process.cwd(), "tmp");
const FFMPEG_PATH = "/usr/bin/ffmpeg";

let downloadLock = null;

function downloadFile(url, destPath, redirectsLeft = 10) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          "User-Agent": "Node.js-ytdlp-downloader/1.0",
        },
        timeout: 120000,
      },
      (res) => {
        if (
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location
        ) {
          res.resume();
          if (redirectsLeft <= 0) {
            return reject(new Error("Terlalu banyak redirect saat mengunduh yt-dlp_linux"));
          }
          const nextUrl = new URL(res.headers.location, url).toString();
          return downloadFile(nextUrl, destPath, redirectsLeft - 1)
            .then(resolve)
            .catch(reject);
        }

        if (res.statusCode !== 200) {
          res.resume();
          return reject(
            new Error(`Gagal mengunduh yt-dlp_linux (HTTP ${res.statusCode})`)
          );
        }

        const fileStream = fs.createWriteStream(destPath);
        res.pipe(fileStream);

        fileStream.on("finish", () => {
          fileStream.close((err) => {
            if (err) return reject(err);
            resolve();
          });
        });

        fileStream.on("error", (err) => {
          res.destroy();
          fs.promises.unlink(destPath).catch(() => {});
          reject(err);
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error("Timeout saat mengunduh binary yt-dlp_linux"));
    });

    req.on("error", (err) => {
      fs.promises.unlink(destPath).catch(() => {});
      reject(err);
    });
  });
}

async function ensureYtDlpBinary() {
  if (fs.existsSync(YT_DLP_BIN)) {
    const stat = await fs.promises.stat(YT_DLP_BIN);
    if (stat.size > 1024 * 1024) {
      await fs.promises.chmod(YT_DLP_BIN, 0o755);
      return YT_DLP_BIN;
    }
    await fs.promises.unlink(YT_DLP_BIN).catch(() => {});
  }

  if (downloadLock) {
    return downloadLock;
  }

  downloadLock = (async () => {
    await fs.promises.mkdir(BIN_DIR, { recursive: true });
    const tempBinPath = `${YT_DLP_BIN}.tmp.${process.pid}.${Date.now()}`;

    try {
      await downloadFile(YT_DLP_URL, tempBinPath);
      const stat = await fs.promises.stat(tempBinPath);
      if (stat.size < 1024 * 1024) {
        throw new Error(`Ukuran binary yt-dlp_linux tidak valid (${stat.size} bytes)`);
      }
      await fs.promises.chmod(tempBinPath, 0o755);
      await fs.promises.rename(tempBinPath, YT_DLP_BIN);
      await fs.promises.chmod(YT_DLP_BIN, 0o755);
      return YT_DLP_BIN;
    } catch (err) {
      await fs.promises.unlink(tempBinPath).catch(() => {});
      throw err;
    } finally {
      downloadLock = null;
    }
  })();

  return downloadLock;
}

function runExecFile(bin, args, options = {}) {
  return new Promise((resolve, reject) => {
    execFile(bin, args, options, (error, stdout, stderr) => {
      if (error) {
        error.stdout = stdout;
        error.stderr = stderr;
        return reject(error);
      }
      resolve({ stdout, stderr });
    });
  });
}

function extractYouTubeUrl(input) {
  const raw = String(input || "").trim();
  if (!raw) return { error: "empty" };

  const match = raw.match(/https?:\/\/[^\s]+/i);
  const candidate = match ? match[0] : raw.split(/\s+/)[0];
  const withProto = /^https?:\/\//i.test(candidate)
    ? candidate
    : `https://${candidate}`;

  let parsed;
  try {
    parsed = new URL(withProto);
  } catch {
    return { error: "❌ URL tidak valid. Gunakan URL YouTube (youtube.com / youtu.be)." };
  }

  const host = parsed.hostname.toLowerCase();
  const isYouTube =
    host === "youtu.be" ||
    host === "youtube.com" ||
    host.endsWith(".youtube.com");

  if (!isYouTube) {
    return { error: "❌ URL harus berasal dari youtube.com atau youtu.be." };
  }

  return { url: parsed.toString() };
}

function sanitizeFileName(title) {
  const cleaned = String(title || "audio")
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
  return cleaned || "audio";
}

async function cleanupJobFiles(dir, prefix) {
  try {
    const files = await fs.promises.readdir(dir);
    await Promise.all(
      files
        .filter((file) => file.startsWith(prefix))
        .map((file) => fs.promises.unlink(path.join(dir, file)).catch(() => {}))
    );
  } catch {}
}

async function handler(m, { sock, text }) {
  const parsed = extractYouTubeUrl(text);
  if (parsed.error === "empty") {
    return m.reply(
      `Contoh: ${m.prefix || "."}ytmp3 https://youtube.com/watch?v=dQw4w9WgXcQ`
    );
  }
  if (parsed.error) {
    return m.reply(parsed.error);
  }

  await m.react("🕕");

  const jobId = `ytmp3_${Date.now()}_${crypto.randomBytes(4).toString("hex")}`;
  const outputTemplate = path.join(TMP_DIR, `${jobId}.%(ext)s`);
  const expectedMp3Path = path.join(TMP_DIR, `${jobId}.mp3`);

  try {
    await fs.promises.mkdir(TMP_DIR, { recursive: true });
    const ytDlpPath = await ensureYtDlpBinary();

    const args = [
      "-x",
      "--audio-format",
      "mp3",
      "--audio-quality",
      "128K",
      "--no-playlist",
      "--no-simulate",
      "--quiet",
      "--no-warnings",
      "--print",
      "title",
      "--output",
      outputTemplate,
    ];

    if (fs.existsSync(FFMPEG_PATH)) {
      args.push("--ffmpeg-location", FFMPEG_PATH);
    }

    args.push("--", parsed.url);

    const { stdout } = await runExecFile(ytDlpPath, args, {
      timeout: 180000,
      maxBuffer: 10 * 1024 * 1024,
    });

    let mp3Path = expectedMp3Path;
    if (!fs.existsSync(mp3Path)) {
      const files = await fs.promises.readdir(TMP_DIR);
      const matched = files.find(
        (f) => f.startsWith(jobId) && f.toLowerCase().endsWith(".mp3")
      );
      if (!matched) {
        throw new Error("File MP3 hasil konversi tidak ditemukan.");
      }
      mp3Path = path.join(TMP_DIR, matched);
    }

    const rawTitle =
      String(stdout || "")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .find(Boolean) || "audio";

    const fileName = `${sanitizeFileName(rawTitle)}.mp3`;
    const mp3Buffer = await fs.promises.readFile(mp3Path);

    await sock.sendMessage(
      m.chat,
      {
        audio: mp3Buffer,
        mimetype: "audio/mpeg",
        ptt: false,
        fileName,
      },
      { quoted: m }
    );

    await m.react("✅");
  } catch (err) {
    console.error("[YTMP3] Error:", err);
    await m.react("❌");
    const detail =
      String(err?.stderr || "").trim() ||
      err?.message ||
      String(err);
    await m.reply(`❌ ${detail}`);
  } finally {
    await cleanupJobFiles(TMP_DIR, jobId);
  }
}

export { pluginConfig as config, handler };