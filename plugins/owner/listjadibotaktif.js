import { generateWAMessageFromContent, proto } from 'haidar'
import { getActiveJadibots } from '../../src/lib/vino-jadibot-manager.js'
const pluginConfig = {
    name: 'listjadibotaktif',
    alias: ['jadibotaktif', 'activejadibots'],
    category: 'owner',
    description: 'Lihat jadibot yang sedang aktif dengan detail',
    usage: '.listjadibotaktif',
    example: '.listjadibotaktif',
    isOwner: true,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 0,
    isEnabled: true
}

function formatUptime(ms) {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    if (hours > 0) return `${hours}h ${minutes % 60}m`
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`
    return `${seconds}s`
}

async function handler(m, { sock }) {
    const active = getActiveJadibots()

    if (active.length === 0) {
        return m.reply(`❌ Tidak ada jadibot yang aktif saat ini`)
    }

    let txt = `🟢 *ᴊᴀᴅɪʙᴏᴛ ᴀᴋᴛɪꜰ*\n\n`
    txt += `> 📊 Total: *${active.length}* bot aktif\n\n`

    active.forEach((s, i) => {
        const uptime = formatUptime(Date.now() - s.startedAt)
        const owner = s.ownerJid?.split('@')[0] || 'Unknown'
        txt += `*${i + 1}.* 🟢 @${s.id}\n`
        txt += `   ⏱️ *${uptime}* — 👤 @${owner}\n\n`
    })

    txt += `> \`${m.prefix}stopalljadibot\` — Hentikan semua`

    const mentions = active.flatMap(s => [s.jid, s.ownerJid].filter(Boolean))

    const content = {
        viewOnceMessage: {
            message: {
                interactiveMessage: proto.Message.InteractiveMessage.create({
                    body: proto.Message.InteractiveMessage.Body.create({ text: txt }),
                    footer: proto.Message.InteractiveMessage.Footer.create({ text: '' }),
                    header: proto.Message.InteractiveMessage.Header.create({
                        title: '',
                        subtitle: '',
                        hasMediaAttachment: false
                    }),
                    nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
                        buttons: [
                            {
                                name: 'quick_reply',
                                buttonParamsJson: JSON.stringify({
                                    display_text: '🛑 Stop Semua',
                                    id: `${m.prefix}stopalljadibot`
                                })
                            }
                        ]
                    }),
                    contextInfo: { mentionedJid: mentions }
                })
            }
        }
    }
    const msg = generateWAMessageFromContent(m.chat, content, { quoted: m })
    await sock.relayMessage(m.chat, msg.message, {
        messageId: msg.key.id,
        additionalNodes: [
            {
                tag: 'biz',
                attrs: {},
                content: [
                    {
                        tag: 'interactive',
                        attrs: { type: 'native_flow', v: '1' },
                        content: [
                            { tag: 'native_flow', attrs: { v: '9', name: 'mixed' } }
                        ]
                    }
                ]
            }
        ]
    })
}

export { pluginConfig as config, handler }