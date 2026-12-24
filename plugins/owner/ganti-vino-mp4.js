import fs from 'fs'
import path from 'path'
import te from '../../src/lib/vino-error.js'
import { updateAssetUrl } from '../../src/lib/vino-uploader.js'
const pluginConfig = {
    name: 'ganti-vino.mp4',
    alias: ['gantivinovideo', 'setvinovideo'],
    category: 'owner',
    description: 'Ganti video vino.mp4',
    usage: '.ganti-vino.mp4 (reply/kirim video)',
    example: '.ganti-vino.mp4',
    isOwner: true,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 0,
    isEnabled: true
}

async function handler(m, { sock }) {
    const isVideo = m.type === 'videoMessage' || (m.quoted && m.quoted.type === 'videoMessage')
    
    if (!isVideo) {
        return m.reply(`🎬 *ɢᴀɴᴛɪ ᴏᴜʀɪɴ.ᴍᴘ4*\n\n> Kirim/reply video untuk mengganti\n> File: assets/video/vino.mp4`)
    }
    
    try {
        let buffer
        if (m.quoted && m.quoted.isMedia) {
            buffer = await m.quoted.download()
        } else if (m.isMedia) {
            buffer = await m.download()
        }
        
        if (!buffer) {
            return m.reply(`❌ Gagal mendownload video`)
        }
        
        await m.reply(`⏳ Sedang mengupload gambar...`)
        try {
            const newUrl = await updateAssetUrl('vino-mp4', buffer, 'vino.mp4')
            m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> File vino.mp4 telah diganti ke URL baru:\n> ${newUrl}\n> Config telah diupdate secara realtime!`)
        } catch (e) {
            m.reply(`❌ Gagal mengupload file: ${e.message}`)
        }
    } catch (error) {
        await m.reply(te(m.prefix, m.command, m.pushName))
    }
}

export { pluginConfig as config, handler }