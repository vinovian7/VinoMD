import fs from "fs";
import { execFile } from "child_process";
import { promisify } from "util";

const exec = promisify(execFile);
let running = false;

let handler = async (m, { conn }) => {
  if (running) return m.reply("Backup lagi jalan, tunggu sebentar.");
  running = true;

  const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
  const fileName = `backup-${stamp}.zip`;
  const filePath = `/tmp/${fileName}`;

  try {
    await m.reply("Membuat backup base code, tunggu sebentar...");

    await exec("zip", [
      "-r", "-q", filePath, ".",
      "-x", "node_modules/*",
      "-x", "session*/*",
      "-x", ".npm/*",
      "-x", ".git/*",
      "-x", "*.zip",
      "-x", ".env",
    ], { cwd: process.cwd(), maxBuffer: 1024 * 1024 * 10 });

    const size = (fs.statSync(filePath).size / 1024 / 1024).toFixed(2);

    await conn.sendMessage(m.chat, {
      document: fs.readFileSync(filePath),
      mimetype: "application/zip",
      fileName,
      caption: `Backup selesai (${size} MB)\nTanpa node_modules & session.`,
    }, { quoted: m });
  } catch (e) {
    m.reply("Gagal membuat backup:\n" + e.message);
  } finally {
    running = false;
    fs.rmSync(filePath, { force: true });
  }
};

handler.help = ["backup"];
handler.tags = ["owner"];
handler.command = /^(backup|backupbot)$/i;
handler.owner = true;

export default handler;