import { generateWAMessageFromContent, prepareWAMessageMedia, proto } from "haidar";
import { getAssetBuffer } from "../../src/lib/vino-asset-manager.js";
import axios from "axios";
import config from "../../config.js";
import fs from "fs";
import te from "../../src/lib/vino-error.js";
const pluginConfig = {
  name: "apkmod",
  alias: ["modapk2", "apkpremium"],
  category: "search",
  description: "Cari dan download APK MOD Premium",
  usage: ".apkmod <query>",
  example: ".apkmod vpn",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 10,
  energi: 1,
  isEnabled: true,
};

const NEOXR_APIKEY = config.APIkey?.neoxr || "Milik-Bot-HaidarMD";

async function handler(m, { sock }) {
  const text = m.text?.trim();

  if (!text) {
    return m.reply(
      `📱 *ᴀᴘᴋ ᴍᴏᴅ sᴇᴀʀᴄʜ*\n\n` +
        `> Cari APK MOD Premium\n\n` +
        `> Contoh:\n` +
        `\`${m.prefix}apkmod vpn\``,
    );
  }

  m.react("🕕");

  try {
    const { data } = await axios.get(
      `https://api.neoxr.eu/api/apkmod?q=${encodeURIComponent(text)}&apikey=${NEOXR_APIKEY}`,
      {
        timeout: 30000,
      },
    );

    if (!data?.status || !data?.data?.length) {
      m.react("❌");
      return m.reply(`❌ Tidak ditemukan hasil untuk: \`${text}\``);
    }

    const apps = data.data.slice(0, 15);

    const saluranId = config.saluran?.id || "120363405683815121@newsletter";
    const saluranName = config.saluran?.name || config.bot?.name || "vino-AI";

    let caption = `📱 *Hasil pencarian dari ${text}*\n\n`;

    apps.forEach((app, i) => {
      caption += `*${i + 1}.* ${app.name}\n`;
      caption += `   ├ 🏷️ ${app.version}\n`;
      caption += `   └ 🔓 ${app.mod}\n\n`;
    });

    const buttons = apps.slice(0, 10).map((app, i) => ({
      title: `${i + 1}. ${app.name.substring(0, 24)}`,
      description: `${app.version} • ${app.mod}`,
      id: `${m.prefix}apkmod-get ${i + 1} ${text}`,
    }));

    global.apkmodSession = global.apkmodSession || {};
    global.apkmodSession[m.sender] = {
      results: apps,
      query: text,
      timestamp: Date.now(),
    };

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
            body: proto.Message.InteractiveMessage.Body.create({ text: caption }),
            footer: proto.Message.InteractiveMessage.Footer.create({ text: "Pilihlah" }),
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
                    title: "📱 Pilih APK MOD",
                    sections: [
                      {
                        title: `Hasil untuk "${text}"`,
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
  } catch (err) {
    m.react("☢");
    return m.reply(te(m.prefix, m.command, m.pushName));
  }
}

export { pluginConfig as config, handler };
