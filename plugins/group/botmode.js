import { getDatabase } from '../../src/lib/vino-database.js';

const pluginConfig = {
  name: 'botmode',
  alias: ['setmode', 'mode'],
  category: 'group',
  description: 'Atur mode bot untuk grup ini (all / fungame / game / rpg)',
  usage: '.botmode <all/fungame/game/rpg>',
  example: '.botmode fungame',
  isOwner: false,
  isPremium: false,
  isGroup: true,
  isPrivate: false,
  isAdmin: true,
  cooldown: 5,
  energi: 0,
  isEnabled: true,
};

const MODES = {
  all: {
    name: 'All Features (Fun Game)',
    desc: 'Semua fitur Fun, Game, RPG, Clan, Cek, Grup & Owner aktif',
    allowedCategories: null,
    excludeCategories: null,
  },
  fungame: {
    name: 'Fun & Game Only',
    desc: 'Fokus game tebak-tebakan, fun, cek, clan & grup',
    allowedCategories: ['main', 'group', 'owner', 'fun', 'game', 'cek', 'random', 'user', 'clan'],
    excludeCategories: null,
  },
  game: {
    name: 'Mini Games Only',
    desc: 'Khusus mini-games & fun chat di grup',
    allowedCategories: ['main', 'group', 'owner', 'game', 'fun', 'user'],
    excludeCategories: null,
  },
  rpg: {
    name: 'RPG & Clan Mode',
    desc: 'Fokus petualangan RPG, ekonomi & clan war',
    allowedCategories: ['main', 'group', 'owner', 'rpg', 'clan', 'user'],
    excludeCategories: null,
  },
  md: {
    name: 'Standard Fun Game',
    desc: 'Mode default dengan semua fitur Fun Game',
    allowedCategories: null,
    excludeCategories: null,
  },
};

function handler(m) {
  const db = getDatabase();
  const args = m.args || [];
  const mode = (args[0] || '').toLowerCase();

  const groupData = db.getGroup(m.chat) || {};
  const currentMode = groupData.botMode || 'all';

  if (!mode) {
    let modeList = '';
    for (const [key, val] of Object.entries(MODES)) {
      if (key === 'md') continue;
      const isCurrent = key === currentMode ? ' ⬅️' : '';
      modeList += `┃ \`${m.prefix || '.'}botmode ${key}\`${isCurrent}\n`;
      modeList += `┃ └ ${val.desc}\n`;
    }

    return m.reply(
      `🎮 *BOT MODE GRUP*\n\n` +
        `> Mode saat ini: *${currentMode.toUpperCase()}* (${MODES[currentMode]?.name || 'All Features'})\n\n` +
        `╭─「 📋 *PILIHAN* 」\n` +
        `${modeList}` +
        `╰───────────────\n\n` +
        `> _Pengaturan per-grup_`,
    );
  }

  if (!Object.keys(MODES).includes(mode)) {
    return m.reply(`❌ Mode tidak valid. Pilihan: \`all, fungame, game, rpg\``);
  }

  db.setGroup(m.chat, { ...groupData, botMode: mode });
  db.save();

  m.react('✅');
  return m.reply(
    `✅ *MODE DIUBAH*\n\n` +
      `> Mode: *${mode.toUpperCase()}* (${MODES[mode].name})\n` +
      `> Ketik \`${m.prefix || '.'}menu\` untuk melihat daftar fitur.`,
  );
}

function getGroupMode(chatJid, db) {
  const globalMode = db.setting('botMode') || 'all';
  if (!chatJid?.endsWith('@g.us')) return globalMode;
  const groupData = db.getGroup(chatJid) || {};
  return groupData.botMode || globalMode;
}

function getModeCategories(mode) {
  const modeConfig = MODES[mode] || MODES.all;
  return {
    allowed: modeConfig.allowedCategories,
    excluded: modeConfig.excludeCategories,
  };
}

function filterCategoriesByMode(categories, mode) {
  const modeConfig = MODES[mode] || MODES.all;
  if (modeConfig.allowedCategories) {
    return categories.filter((cat) => modeConfig.allowedCategories.includes(cat.toLowerCase()));
  }
  if (modeConfig.excludeCategories) {
    return categories.filter((cat) => !modeConfig.excludeCategories.includes(cat.toLowerCase()));
  }
  return categories;
}

export { pluginConfig as config, handler, getGroupMode, getModeCategories, filterCategoriesByMode, MODES };
