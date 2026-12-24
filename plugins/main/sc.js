import { generateWAMessageFromContent, prepareWAMessageMedia, proto } from "haidar";
import { getAssetBuffer } from "../../src/lib/vino-asset-manager.js";
import config from "../../config.js"

const pluginConfig = {
    name: "sc",
    alias: ["script"],
    category: "main",
    description: "Link script bot wa terbaru",
    usage: ".sc",
    example: ".sc",
    isPremium: false,
    isOwner: false,
    isBanned: false,
    isAdmin: false,
    cooldown: 10,
    energi: 0,
    isBotAdmin: false,
    isEnabled: true
}

async function handler(m, { sock }) {
    const imgBuf = getAssetBuffer("vino");
    let headerMedia = {};
    if (imgBuf) {
        const media = await prepareWAMessageMedia(
            { image: imgBuf },
            { upload: sock.waUploadToServer }
        );
        headerMedia = { hasMediaAttachment: true, imageMessage: media.imageMessage };
    }
    const content = {
        viewOnceMessage: {
            message: {
                interactiveMessage: proto.Message.InteractiveMessage.create({
                    body: proto.Message.InteractiveMessage.Body.create({
                        text: `🌾 Halo kak *${m.pushName}*
        
Untuk asli dari bot ini, kamu bisa dapatkan melalui link, nanti kamu tinggal cari kata kunci *MAHIRU MULTIDEVICE*`
                    }),
                    footer: proto.Message.InteractiveMessage.Footer.create({
                        text: "💬 Link ini nanti akan mengarahkan kamu ke channel Youtube kami"
                    }),
                    header: proto.Message.InteractiveMessage.Header.create({
                        title: "",
                        subtitle: "",
                        hasMediaAttachment: false,
                        ...headerMedia
                    }),
                    nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                        buttons: [
                            {
                                name: "cta_url",
                                buttonParamsJson: JSON.stringify({
                                    display_text: "🥐 Youtube vino",
                                    url: "https://www.youtube.com/@haidarmahiruofficial",
                                    merchant_url: "https://www.youtube.com/@haidarmahiruofficial"
                                })
                            },
                            {
                                name: "cta_url",
                                buttonParamsJson: JSON.stringify({
                                    display_text: "🥐 Youtube vino",
                                    url: "https://www.youtube.com/@Haidarbotke2",
                                    merchant_url: "https://www.youtube.com/@Haidarbotke2"
                                })
                            },
                            {
                                name: "cta_url",
                                buttonParamsJson: JSON.stringify({
                                    display_text: "🥐 Youtube Danz Nano",
                                    url: "https://youtube.com/@danzxnano?si=DQPNHNCktzXqoo-I",
                                    merchant_url: "https://youtube.com/@danzxnano?si=DQPNHNCktzXqoo-I"
                                })
                            }
                        ]
                    })
                })
            }
        }
    };
    const msg = generateWAMessageFromContent(m.chat, content, { quoted: m });
    return await sock.relayMessage(m.chat, msg.message, {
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
                            { tag: "native_flow", attrs: { v: "9", name: "mixed" } }
                        ]
                    }
                ]
            }
        ]
    });
}

export { pluginConfig as config, handler }
