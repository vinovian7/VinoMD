import axios from "axios";

const pluginConfig = {
  name: ["wasted", "simp", "stupid", "jail", "triggered", "passed", "glass", "comrade", "heart", "circle", "tweet", "ytcomment"],
  alias: ["simpcard", "its-so-stupid", "gaycard"],
  category: "fun",
  description: "Efek overlay gambar & meme lucu dari foto profil atau gambar yang di-reply",
  usage: ".wasted @user | .tweet nama|username|komentar",
  example: ".wasted @628xxx",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 0,
  isEnabled: true,
};

const DEFAULT_AVATAR = "https://i.imgur.com/2wzGhpF.png";

async function resolveAvatarUrl(m, sock) {
  const target = m.mentionedJid?.[0] || m.quoted?.sender || m.sender;
  try {
    const url = await sock.profilePictureUrl(target, "image");
    if (url) return { url, target };
  } catch {}
  return { url: DEFAULT_AVATAR, target };
}

async function handler(m, { sock }) {
  const cmd = (m.command || "").toLowerCase();
  const text = m.text?.trim() || "";

  await m.react("🎨");
  try {
    const { url: avatarUrl, target } = await resolveAvatarUrl(m, sock);
    let apiUrl = "";
    let caption = "";

    switch (cmd) {
      case "wasted":
        apiUrl = `https://some-random-api.com/canvas/overlay/wasted?avatar=${encodeURIComponent(avatarUrl)}`;
        caption = `⚰️ *WASTED:* @${target.split("@")[0]} 💀`;
        break;
      case "jail":
      case "triggered":
      case "passed":
      case "glass":
      case "comrade":
        apiUrl = `https://api.some-random-api.com/canvas/overlay/${cmd}?avatar=${encodeURIComponent(avatarUrl)}`;
        caption = `🎭 *${cmd.toUpperCase()}* — @${target.split("@")[0]}`;
        break;
      case "gaycard":
        apiUrl = `https://api.some-random-api.com/canvas/overlay/gay?avatar=${encodeURIComponent(avatarUrl)}`;
        caption = `🌈 @${target.split("@")[0]}`;
        break;
      case "simp":
      case "simpcard":
        apiUrl = `https://some-random-api.com/canvas/misc/simpcard?avatar=${encodeURIComponent(avatarUrl)}`;
        caption = `💘 *Simp Card:* @${target.split("@")[0]}`;
        break;
      case "stupid":
      case "its-so-stupid": {
        const dog = text || "aku gabut";
        apiUrl = `https://some-random-api.com/canvas/misc/its-so-stupid?avatar=${encodeURIComponent(avatarUrl)}&dog=${encodeURIComponent(dog)}`;
        caption = `🐶 @${target.split("@")[0]}`;
        break;
      }
      case "heart":
      case "circle":
        apiUrl = `https://api.some-random-api.com/canvas/misc/${cmd}?avatar=${encodeURIComponent(avatarUrl)}`;
        caption = `✨ @${target.split("@")[0]}`;
        break;
      case "tweet": {
        const [displayname, username, comment, theme] = text.split("|").map((s) => (s || "").trim());
        if (!displayname || !username || !comment) {
          return m.reply(`Format: \`${m.prefix || "."}tweet Nama|username|komentar|dark\``);
        }
        const params = new URLSearchParams({ displayname, username, comment, avatar: avatarUrl });
        if (theme) params.append("theme", theme);
        apiUrl = `https://api.some-random-api.com/canvas/misc/tweet?${params.toString()}`;
        break;
      }
      case "ytcomment": {
        const [username, comment] = text.split("|").map((s) => (s || "").trim());
        if (!username || !comment) {
          return m.reply(`Format: \`${m.prefix || "."}ytcomment username|komentar\``);
        }
        const params = new URLSearchParams({ username, comment, avatar: avatarUrl });
        apiUrl = `https://api.some-random-api.com/canvas/misc/youtube-comment?${params.toString()}`;
        break;
      }
      default:
        return;
    }

    const res = await axios.get(apiUrl, { responseType: "arraybuffer", timeout: 15000 });
    await sock.sendMessage(
      m.chat,
      { image: Buffer.from(res.data), caption, mentions: [target] },
      { quoted: m },
    );
    await m.react("✅");
  } catch (err) {
    await m.react("❌");
    await m.reply(`❌ Gagal membuat gambar overlay: ${err.message}`);
  }
}

export { pluginConfig as config, handler };
