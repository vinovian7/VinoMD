import config from '../../config.js'
/**
 * @file plugins/owner/public.js
 * @description Plugin untuk mengaktifkan mode public (semua bisa akses)
 */
import { getDatabase } from '../../src/lib/vino-database.js'
import te from '../../src/lib/vino-error.js'
const pluginConfig = {
    name: 'public',
    alias: ['publicmode'],
    category: 'owner',
    description: 'Mengaktifkan mode public (semua user bisa akses)',
    usage: '.public',
    example: '.public',
    isOwner: true,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 3,
    energi: 0,
    isEnabled: true
};

/**
 * Handler untuk command public
 */
async function handler(m, { sock }) {
    try {
        const isRealOwner = validateOwner(m);
        if (!isRealOwner) {
            return await m.reply('🚫 *ᴀᴋsᴇs ᴅɪᴛᴏʟᴀᴋ*\n\n> Hanya owner yang bisa mengubah mode bot!');
        }
        const db = getDatabase();
        if (db.setting('chatAccessMode') === 'all') {
            return await m.reply('ℹ️ Bot sudah dalam mode *public*');
        }
        config.mode = 'public';
        db.setting('chatAccessMode', 'all');
        db.setting('onlyGc', false);
        db.setting('onlyPc', false);
        db.save();
        
        const responseText = `🌐 *ᴍᴏᴅᴇ ᴘᴜʙʟɪᴄ ᴀᴋᴛɪꜰ*\n\n` +
            `> Bot sekarang merespon semua user!\n\n` +
            `_Guvinon .self untuk menutup akses_`;
        await m.reply(responseText);
        console.log(`[Mode] Changed to PUBLIC by ${m.pushName} (${m.sender})`);
    } catch (error) {
        console.error('[Public Command Error]', error);
        await m.reply(te(m.prefix, m.command, m.pushName));
    }
}

/**
 * Validasi owner dengan multiple checks
 */
function validateOwner(m) {
    if (!m.isOwner) return false;
    if (m.fromMe) return true;
    const senderNumber = m.sender?.replace(/[^0-9]/g, '') || '';
    const ownerNumbers = config.owner?.number || [];
    
    const isInOwnerList = ownerNumbers.some(owner => {
        const cleanOwner = owner.replace(/[^0-9]/g, '');
        return senderNumber.includes(cleanOwner) || cleanOwner.includes(senderNumber);
    });
    if (!isInOwnerList) return false;
    if (!m.sender || !m.sender.includes('@')) return false;
    return true;
}

export { pluginConfig as config, handler }