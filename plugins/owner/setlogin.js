import { getLoginConfig, saveSettings } from "../../src/lib/settings-manager.js";

const pluginConfig = {
  name: "setlogin",
  alias: ["loginmethod", "setqr", "setpairing"],
  category: "owner",
  description: "Mengatur metode login bot (QR Code atau Pairing Code)",
  usage: ".setlogin <qr|pairing>",
  example: ".setlogin qr",
  isOwner: true,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

async function handler(m) {
  const args = m.args || [];
  const cmd = (m.command || "").toLowerCase();
  const current = getLoginConfig();

  let targetMethod = args[0]?.toLowerCase();

  if (cmd === "setqr") {
    targetMethod = "qr";
  } else if (cmd === "setpairing") {
    targetMethod = "pairing";
  }

  if (!targetMethod || !["qr", "qrcode", "pairing", "pair", "paircode", "code"].includes(targetMethod)) {
    return m.reply(
      `🔐 *PENGATURAN LOGIN (settings.json)*\n\n` +
        `• Metode Aktif: *${current.method.toUpperCase()}*\n` +
        `*Cara Ubah:*\n` +
        `• \`${m.prefix}setlogin qr\` — Login via QR Code\n` +
        `• \`${m.prefix}setlogin pairing\` — Login via Pairing Code\n\n` +
        `_Perubahan metode tersimpan ke \`settings.json\`; nomor pairing diatur di \`config.js\`._`,
    );
  }

  const isQr = ["qr", "qrcode"].includes(targetMethod);
  const patch = {
    login: {
      method: isQr ? "qr" : "pairing",
    },
  };

  const updated = saveSettings(patch);
  await m.react("✅");
  return m.reply(
    `✅ *METODE LOGIN DIPERBARUI*\n\n` +
      `• File: \`settings.json\`\n` +
      `• Metode: *${updated.login.method.toUpperCase()}*\n` +
    `• Nomor pairing tetap diatur di \`config.js\`.\n\n` +
      `_Jika ingin login ulang dengan metode baru, hapus folder session lalu restart bot._`,
  );
}

export { pluginConfig as config, handler };
