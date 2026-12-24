import { generateWAMessageFromContent, prepareWAMessageMedia, proto } from "haidar";
import config from "../../config.js";
import path from "path";
import fs from "fs";
import fetch from "node-fetch";
const pluginConfig = {
  name: "donasi",
  alias: ["donate", "donation", "support", "saweria", "trakteer"],
  category: "main",
  description: "Informasi donasi untuk mendukung bot dengan QRIS",
  usage: ".donasi",
  example: ".donasi",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 0,
  isEnabled: true,
};

async function handler(m, { sock }) {
  const botName = config.bot?.name || "vino-AI";
  const ownerName = config.owner?.name || "Owner";
  const saluranId = config.saluran?.id || "120363405683815121@newsletter";
  const saluranName = config.saluran?.name || botName;

  const donasiConfig = config.donasi || {};
  const payments = donasiConfig.payment || [];
  const links = donasiConfig.links || [];
  const qrisUrl = donasiConfig.qris || "";
  const benefits = donasiConfig.benefits || [
    "Mendukung development",
    "Server lebih stabil",
    "Fitur baru lebih cepat",
    "Priority support",
  ];

  let text = `DONASI KE OWNER ${botName} 🙏`;

  if (payments.length > 0 || links.length > 0) {
    text += `Pembayaran\n`;
    for (const pay of payments) {
      text += `🏦 *${pay.name
        ?.toLowerCase()
        .split("")
        .map((c, i) => (i === 0 ? c.toUpperCase() : c))
        .join("")}*\n`;
      text += `◦ ${pay.number} (a/n ${pay.holder})\n`;
    }

    for (const link of links) {
      const icons = {
        saweria: "☕",
        trakteer: "🍵",
        paypal: "💰",
        default: "🔗",
      };
      const icon = icons[link.name?.toLowerCase()] || icons.default;
      text += `${icon} *${link.name}*\n`;
      text += `${link.url}\n`;
    }
  } else {
    text += `╭┈┈⬡「 💳 *ᴘᴀʏᴍᴇɴᴛ* 」\n`;
    text += `┃\n`;
    text += `┃ > Belum dikonfigurasi\n`;
    text += `┃ > Edit config.donasi\n`;
    text += `┃\n`;
    text += `╰┈┈┈┈┈┈┈┈⬡\n\n`;
  }

  text += `🎁 *ʙᴇɴᴇꜰɪᴛ*\n`;
  for (const benefit of benefits) {
    text += `◦ ${benefit}\n`;
  }
  text += `\n`;

  text += `_Donasi berapapun sangat berharga_\n`;
  text += `Contact: @${config.owner?.number?.[0] || "owner"}`;

  const copyButtons = payments.map((pay) => ({
    name: "cta_copy",
    buttonParamsJson: JSON.stringify({
      display_text: `📋 Copy No. ${pay.name}`,
      copy_code: pay.number,
    }),
  }));

  const contextInfo = {
    mentionedJid: config.owner?.number?.[0]
      ? [`${config.owner.number[0]}@s.whatsapp.net`]
      : [],
    forwardingScore: 9999,
    isForwarded: true,
    forwardedNewsletterMessageInfo: {
      newsletterJid: saluranId,
      newsletterName: saluranName,
      serverMessageId: 127,
    },
  };

  const sendDonasiInteractive = async (headerMedia = {}, extraContextInfo) => {
    const content = {
      viewOnceMessage: {
        message: {
          interactiveMessage: proto.Message.InteractiveMessage.create({
            body: proto.Message.InteractiveMessage.Body.create({ text }),
            footer: proto.Message.InteractiveMessage.Footer.create({ text: botName }),
            header: proto.Message.InteractiveMessage.Header.create({
              title: "",
              subtitle: "",
              hasMediaAttachment: false,
              ...headerMedia,
            }),
            nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
              buttons: copyButtons,
            }),
            ...(extraContextInfo ? { contextInfo: extraContextInfo } : {}),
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
  };

  if (qrisUrl) {
    try {
      const response = await fetch(qrisUrl);
      const qrisBuffer = Buffer.from(await response.arrayBuffer());
      const media = await prepareWAMessageMedia(
        { image: qrisBuffer },
        { upload: sock.waUploadToServer },
      );
      await sendDonasiInteractive({
        hasMediaAttachment: true,
        imageMessage: media.imageMessage,
      });
    } catch (e) {
      await sendDonasiInteractive();
    }
  } else {
    await sendDonasiInteractive({}, contextInfo);
  }
}

export { pluginConfig as config, handler };
