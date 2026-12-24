import fs from 'fs';
import path from 'path';
import config from '../../config.js';
import { invalidatePrefixCache } from '../../src/lib/vino-serialize.js';
import { saveSettings } from '../../src/lib/settings-manager.js';

const PREF_DB_PATH = path.join(process.cwd(), 'database', 'prefix.json');

function loadPrefixes() {
    try {
        if (fs.existsSync(PREF_DB_PATH)) {
            const parsed = JSON.parse(fs.readFileSync(PREF_DB_PATH, 'utf8'));
            return {
                prefixes: Array.isArray(parsed.prefixes) ? parsed.prefixes : [],
                allSymbols: parsed.allSymbols !== false,
                noprefix: parsed.noprefix !== false,
            };
        }
    } catch {}
    return { prefixes: ['.', '!', '/', '#', '$'], allSymbols: true, noprefix: true };
}

function savePrefixes(data) {
    const dir = path.dirname(PREF_DB_PATH);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(PREF_DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    try {
        saveSettings({
            prefix: {
                multiPrefix: true,
                allSymbols: data.allSymbols !== false,
                prefixes: data.prefixes || [],
                noPrefix: data.noprefix !== false,
            },
        });
    } catch {}
    invalidatePrefixCache();
}

function getAllPrefixes() {
    const dbPrefixes = loadPrefixes().prefixes || [];
    const configPrefix = config.command?.prefix || '.';
    return [...new Set([configPrefix, ...dbPrefixes])];
}

function isNoPrefix() {
    return loadPrefixes().noprefix === true;
}

const pluginConfig = {
    name: ['addprefix', 'gantiprefix', 'setprefix', 'delprefix', 'listprefix', 'resetprefix', 'allsymbol', 'noprefix'],
    alias: ['multiprefix'],
    category: 'owner',
    description: 'Manajemen multiprefix (semua simbol awalan & tanpa prefix)',
    usage: '.listprefix | .allsymbol on/off | .noprefix on/off',
    example: '.allsymbol on',
    isOwner: true,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 3,
    energi: 0,
    isEnabled: true,
};

function handler(m) {
    const cmd = m.command?.toLowerCase();
    const args = m.args || [];
    const data = loadPrefixes();

    switch (cmd) {
        case 'allsymbol':
        case 'multiprefix': {
            const opt = args[0]?.toLowerCase();
            if (!opt || !['on', 'off'].includes(opt)) {
                return m.reply(
                    `🔣 *ALL-SYMBOL MULTIPREFIX*\n\n` +
                    `• Status: *${data.allSymbols ? 'AKTIF ✅' : 'NONAKTIF ❌'}*\n` +
                    `• No-Prefix (Langsung Text): *${data.noprefix ? 'AKTIF ✅' : 'NONAKTIF ❌'}*\n\n` +
                    `Gunakan:\n` +
                    `• \`${m.prefix || '.'}allsymbol on\` — Semua simbol awalan aktif\n` +
                    `• \`${m.prefix || '.'}allsymbol off\` — Hanya prefix terdaftar`,
                );
            }
            data.allSymbols = opt === 'on';
            savePrefixes(data);
            return m.reply(
                `✅ Mode *Semua Simbol Awalan* sekarang *${data.allSymbols ? 'AKTIF' : 'NONAKTIF'}*!`,
            );
        }

        case 'noprefix': {
            const opt = args[0]?.toLowerCase();
            if (!opt || !['on', 'off'].includes(opt)) {
                return m.reply(
                    `💬 *NO-PREFIX (LANGSUNG TEXT)*\n\n` +
                    `• Status: *${data.noprefix ? 'AKTIF ✅' : 'NONAKTIF ❌'}*\n\n` +
                    `Gunakan \`${m.prefix || '.'}noprefix on\` atau \`${m.prefix || '.'}noprefix off\`.`,
                );
            }
            data.noprefix = opt === 'on';
            savePrefixes(data);
            return m.reply(
                `✅ Mode *Langsung Text (No-Prefix)* sekarang *${data.noprefix ? 'AKTIF' : 'NONAKTIF'}*!`,
            );
        }

        case 'addprefix': {
            if (args.length === 0) {
                return m.reply(
                    `✏️ *ADD PREFIX*\n\n` +
                    `• \`${m.prefix || '.'}addprefix <p1> <p2>\`\n` +
                    `• \`${m.prefix || '.'}addprefix <noprefix>\` — Aktifkan langsung text`,
                );
            }
            if (args.includes('<noprefix>') || args.includes('noprefix')) {
                data.noprefix = true;
                savePrefixes(data);
                return m.reply(`✅ *No-Prefix diaktifkan!* Sekarang bisa ketik langsung nama command (misal: \`menu\`).`);
            }
            const newPrefixes = args.filter((p) => p && p.length <= 5 && !data.prefixes.includes(p));
            if (newPrefixes.length === 0) return m.reply(`❌ Tidak ada prefix baru yang valid!`);
            data.prefixes = [...new Set([...data.prefixes, ...newPrefixes])];
            savePrefixes(data);
            return m.reply(`✅ Ditambahkan: \`${newPrefixes.join('` `')}\``);
        }

        case 'setprefix':
        case 'gantiprefix': {
            if (args.length === 0) {
                return m.reply(
                    `🔄 *SET PREFIX*\n\n` +
                    `• \`${m.prefix || '.'}${cmd} . ! # /\`\n` +
                    `• \`${m.prefix || '.'}${cmd} <noprefix>\``,
                );
            }
            const hasNoprefix = args.includes('<noprefix>') || args.includes('noprefix');
            const newPrefixes = args.filter((p) => p && p.length <= 5 && p !== '<noprefix>' && p !== 'noprefix');
            data.prefixes = [...new Set(newPrefixes)];
            data.noprefix = hasNoprefix;
            savePrefixes(data);
            return m.reply(
                `✅ Prefix diperbarui!\n` +
                `• Prefix custom: \`${getAllPrefixes().join('` `')}\`\n` +
                `• Semua Simbol: ${data.allSymbols ? '✅ Aktif' : '❌ Nonaktif'}\n` +
                `• Langsung Text: ${data.noprefix ? '✅ Aktif' : '❌ Nonaktif'}`,
            );
        }

        case 'delprefix': {
            if (args.length === 0) return m.reply(`Gunakan: \`${m.prefix || '.'}delprefix <prefix>\``);
            if (args.includes('<noprefix>') || args.includes('noprefix')) {
                data.noprefix = false;
                savePrefixes(data);
                return m.reply(`✅ *No-Prefix dinonaktifkan.*`);
            }
            const deleted = [];
            data.prefixes = data.prefixes.filter((p) => {
                if (args.includes(p)) {
                    deleted.push(p);
                    return false;
                }
                return true;
            });
            savePrefixes(data);
            return m.reply(`✅ Dihapus: \`${deleted.length ? deleted.join('` `') : 'Tidak ada'}\``);
        }

        case 'listprefix': {
            const all = getAllPrefixes();
            return m.reply(
                `📋 *STATUS MULTIPREFIX*\n\n` +
                `• Semua Simbol Awalan: *${data.allSymbols ? '✅ AKTIF' : '❌ NONAKTIF'}*\n` +
                `• Langsung Text (No-Prefix): *${data.noprefix ? '✅ AKTIF' : '❌ NONAKTIF'}*\n` +
                `• Default Config: \`${config.command?.prefix || '.'}\`\n` +
                `• Daftar Prefix: \`${all.join('` `')}\`\n\n` +
                `_Semua simbol seperti . ! / # $ ? ~ + - * % & @ ^ dapat digunakan, atau ketik langsung command-nya._`,
            );
        }

        case 'resetprefix': {
            data.prefixes = ['.', '!', '/', '#', '$', '?', '~', '+', '-', '*'];
            data.allSymbols = true;
            data.noprefix = true;
            savePrefixes(data);
            return m.reply(`✅ Prefix di-reset ke mode default Fun Game Bot (Semua Simbol + Langsung Text aktif).`);
        }
    }
}

export { pluginConfig as config, handler, getAllPrefixes, loadPrefixes, savePrefixes, isNoPrefix };
