import { generateWAMessageFromContent, proto } from "haidar";
import _sharp from 'sharp'
import axios from "axios";
import * as cheerio from "cheerio";

function getSharp() {
  return _sharp;
}
import te from "../../src/lib/vino-error.js";
async function nerdfonts() {
  try {
    const { data } = await axios.get(
      "https://www.nerdfonts.com/font-downloads",
    );
    const $ = cheerio.load(data);
    const result = [];
    $("div.item").each((_, rynn) => {
      const name = $(rynn).find("span.nerd-font-invisible-text").text().trim();
      const textContent = $(rynn).find("div").first().text();
      const version =
        textContent.match(/Version:\s*([^\n\r]+)/)[1].trim() || null;
      const info = textContent.match(/Info:\s*([^\n\r]+)/)[1].trim() || null;
      const preview_image =
        "https://www.nerdfonts.com" +
          $(rynn)
            .find("a.font-preview")
            .attr("style")
            .match(
              /background-image\s*:\s*url\s*\(\s*['"]?([^'"]+)['"]?\s*\)/i,
            )[1] || null;
      const preview_url =
        $(rynn).find("a.nf-oct-link_external").attr("href") || null;
      const download_url = $(rynn).find("a.nf-fa-download").attr("href");
      if (name && download_url) {
        result.push({
          name,
          version,
          info,
          preview_image,
          preview_url,
          download_url,
        });
      }
    });
    return result;
  } catch (error) {
    throw new Error(error.message);
  }
}
const pluginConfig = {
  name: "nerdfont",
  alias: [],
  category: "search",
  description: "Cari font di DaFont",
  usage: ".dafont <query>",
  example: ".dafont Coolvetica",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 0,
  isEnabled: true,
};
function formatNumber(num) {
  const n = parseInt(num);
  if (isNaN(n)) return num;
  if (n >= 1000000000) return (n / 1000000000).toFixed(1) + "B";
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}
async function handler(m, { sock }) {
  const query = m.text?.trim();
  try {
    const res = await nerdfonts();
    const rows = res.map((f, i) => {
      return {
        header: `Font ${f.name}`,
        title: f.info,
        description: `Version: ${f.version}`,
        id: `${m.prefix}nerdfont-ambil ${f.name}`,
      };
    });
    const content = {
      viewOnceMessage: {
        message: {
          interactiveMessage: proto.Message.InteractiveMessage.create({
            body: proto.Message.InteractiveMessage.Body.create({
              text: "Silahkan pilih font yang ingin kamu download",
            }),
            footer: proto.Message.InteractiveMessage.Footer.create({
              text: "Click tombol di bawah ini",
            }),
            header: proto.Message.InteractiveMessage.Header.create({
              title: "",
              subtitle: "",
              hasMediaAttachment: false,
            }),
            nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
              buttons: [
                {
                  name: "single_select",
                  buttonParamsJson: JSON.stringify({
                    title: `Pilih Font Disini`,
                    sections: [
                      {
                        title: "Aku harap, font ini dapat membantu kamu",
                        highlight_label: "Font Pilihan",
                        rows: rows,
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
    return m.reply(te(m.prefix, m.command, m.pushName));
  }
}
export { pluginConfig as config, handler };
