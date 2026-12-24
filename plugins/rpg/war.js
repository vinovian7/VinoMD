import fs from "fs";
import path from "path";
import { getDatabase } from "../../src/lib/vino-database.js";

const pluginConfig = {
  name: "war",
  alias: ["battle", "combat", "warfight", "duelwar", "arsenal", "attack", "reload", "cover", "medkit", "equip", "buyweapon"],
  category: "rpg",
  description: "Sistem pertarungan virtual dengan senjata, armor, stamina, amunisi, cover, dan duel",
  usage: ".war <arsenal/status/duel/beli/equip>",
  example: ".war duel @user katana",
  isOwner: false,
  isPremium: false,
  isGroup: true,
  isPrivate: false,
  cooldown: 2,
  energi: 0,
  isEnabled: true,
};

const WEAPON_FILE = path.join(process.cwd(), "src", "data", "war-weapons.json");
const ARMOR_FILE = path.join(process.cwd(), "src", "data", "war-armor.json");
const RANGE_ORDER = ["dekat", "menengah", "jauh"];
const fmt = (n) => Number(n || 0).toLocaleString("id-ID");
const rng = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function loadCatalog() {
  return readJson(WEAPON_FILE, {});
}

function loadArmorCatalog() {
  return readJson(ARMOR_FILE, {});
}

function ensureCombat(db, jid) {
  let u = db.getUser(jid);
  if (!u) u = db.setUser(jid, { balance: 0, koin: 0, isRegistered: false });
  u.rpg ||= {};
  u.rpg.combat ||= {
    hp: 100,
    stamina: 100,
    weapons: ["boxing"],
    equipped: "boxing",
    armor: null,
    armorDurability: 0,
    medkit: 1,
    wins: 0,
    losses: 0,
  };
  u.rpg.combat.hp = Math.max(0, Math.min(100, u.rpg.combat.hp ?? 100));
  u.rpg.combat.stamina = Math.max(0, Math.min(100, u.rpg.combat.stamina ?? 100));
  u.rpg.combat.weapons = Array.isArray(u.rpg.combat.weapons) ? u.rpg.combat.weapons : ["boxing"];
  u.rpg.combat.equipped = u.rpg.combat.equipped || "boxing";
  u.rpg.combat.medkit = u.rpg.combat.medkit ?? 1;
  return u;
}

function getSessions(db) {
  if (!global.warSessions) {
    const saved = db.setting("warSessions");
    global.warSessions = new Map(Array.isArray(saved) ? saved : []);
  }
  return global.warSessions;
}

function saveSessions(db, sessions) {
  db.setting("warSessions", Array.from(sessions.entries()));
  db.save();
}

function saveUser(db, jid, u) {
  db.setUser(jid, u);
  db.save();
}

function getBalance(db, jid) {
  return db.getBalance(jid);
}

function canBuy(db, jid, price) {
  return price <= getBalance(db, jid);
}

function createFighter(db, jid, weaponId, catalog) {
  const u = ensureCombat(db, jid);
  const combat = u.rpg.combat;
  const weapon = catalog[weaponId] || catalog[combat.equipped] || catalog.boxing;
  return {
    jid,
    hp: combat.hp,
    stamina: combat.stamina,
    equipped: weaponId,
    ammo: weapon.ammo || 0,
    magazine: weapon.magazine || weapon.ammo || 0,
    armor: combat.armor,
    armorDurability: combat.armorDurability || 0,
    cover: false,
    stun: 0,
    bleed: 0,
    burn: 0,
    flash: 0,
    smoke: 0,
  };
}

function applyArmor(db, uid, damage) {
  if (uid.armorDurability <= 0) return damage;
  const armorCatalog = loadArmorCatalog();
  const armor = armorCatalog[uid.armor];
  if (!armor) return damage;
  const reduction = armor.damageReduction || 0;
  const reduced = Math.max(1, Math.floor(damage * (100 - reduction) / 100));
  uid.armorDurability = Math.max(0, uid.armorDurability - rng(4, 10));
  return reduced;
}

function applyRangePenalty(weapon, attackerRange, targetRange) {
  let penalty = 0;
  if (weapon.range === "jauh" && attackerRange !== "jauh") penalty += weapon.rangePenalty?.[attackerRange] || 35;
  if (weapon.range === "dekat" && targetRange === "jauh") penalty += 30;
  if (weapon.type === "blade" && targetRange === "jauh") penalty += 50;
  if (weapon.type === "firearm" && weapon.range === "dekat" && targetRange === "jauh") penalty += 35;
  return penalty;
}

function syncFighter(db, fighter) {
  const u = ensureCombat(db, fighter.jid);
  u.rpg.combat.hp = fighter.hp;
  u.rpg.combat.stamina = fighter.stamina;
  u.rpg.combat.armor = fighter.armor;
  u.rpg.combat.armorDurability = fighter.armorDurability;
  saveUser(db, fighter.jid, u);
}

async function handler(m) {
  const db = getDatabase();
  const jid = m.sender;
  const command = String(m.command || "war").toLower();
  const args = m.args || [];
  const sub = args[0]?.toLowerCase();
  const weaponCatalog = loadCatalog();
  const armorCatalog = loadArmorCatalog();
  const sessions = getSessions(db);

  if (["arsenal", "status"].includes(command) || sub === "arsenal" || sub === "status") {
    const u = ensureCombat(db, jid);
    const combat = u.rpg.combat;
    let text = `⚔️ *ARSENAL VIRTUAL*\n\n`;
    text += `HP: ${combat.hp}/100 | Stamina: ${combat.stamina}/100\n`;
    text += `Senjata aktif: ${weaponCatalog[combat.equipped]?.name || combat.equipped}\n`;
    text += `Armor: ${combat.armor ? armorCatalog[combat.armor]?.name : "tidak ada"} (${combat.armorDurability})\n`;
    text += `Medkit: ${combat.medkit}\nMenang: ${combat.wins} | Kalah: ${combat.losses}\n\n`;
    text += `Kategori: beladiri, tumpul, tajam, api, ledakan.\n`;
    text += `Gunakan \`.war katalog\` atau \`.war beli <id>\``;
    saveUser(db, jid, u);
    return m.reply(text);
  }

  if (["attack", "serang"].includes(command)) {
    const s = sessions.get(jid);
    if (!s) return m.reply("Tidak ada sesi pertarungan aktif.");
  }

  if (sub === "katalog") {
    const lines = Object.entries(weaponCatalog).map(([id, w]) =>
      `${id} — ${w.name} | ${w.category} | dmg ${w.damage} | ammo ${w.magazine || 0} | ${fmt(w.price)}`
    );
    return m.reply(`🔫 *KATALOG SENJATA VIRTUAL*\n\n${lines.join("\n")}\n\nEdit \`src/data/war-weapons.json\` untuk menambah senjata manual.`);
  }

  if (sub === "beli" || command === "buyweapon") {
    const id = (sub === "beli" ? args[1] : args[0])?.toLowerCase();
    if (!weaponCatalog[id]) return m.reply("ID senjata tidak ditemukan. Cek `.war katalog`.");
    const item = weaponCatalog[id];
    if (item.price <= 0 && id !== "boxing") return m.reply("Senjata ini tidak dijual.");
    const u = ensureCombat(db, jid);
    if (u.rpg.combat.weapons.includes(id)) return m.reply("Senjata sudah ada di arsenal.");
    if (!canBuy(db, jid, item.price)) return m.reply(`Balance tidak cukup. Membutuhkan ${fmt(item.price)}.`);
    db.updateBalance(jid, -item.price);
    u.rpg.combat.weapons.push(id);
    saveUser(db, jid, u);
    return m.reply(`✅ Membeli ${item.name} seharga ${fmt(item.price)} balance.`);
  }

  if (sub === "equip" || command === "equip") {
    const id = (sub === "equip" ? args[1] : args[0])?.toLowerCase();
    const u = ensureCombat(db, jid);
    if (!weaponCatalog[id] || !u.rpg.combat.weapons.includes(id)) return m.reply("Senjata belum dimiliki.");
    u.rpg.combat.equipped = id;
    saveUser(db, jid, u);
    return m.reply(`✅ Senjata aktif: *${weaponCatalog[id].name}*`);
  }

  if (sub === "armor") {
    const id = args[1]?.toLowerCase();
    if (!armorCatalog[id]) return m.reply("Armor tersedia: rompi_ringan, rompi_taktis, helm_taktis.");
    const u = ensureCombat(db, jid);
    const item = armorCatalog[id];
    if (!canBuy(db, jid, item.price)) return m.reply(`Balance tidak cukup. Membutuhkan ${fmt(item.price)}.`);
    db.updateBalance(jid, -item.price);
    u.rpg.combat.armor = id;
    u.rpg.combat.armorDurability = item.durability;
    saveUser(db, jid, u);
    return m.reply(`🛡️ Membeli ${item.name}. Durability ${item.durability}.`);
  }

  if (sub === "medkit") {
    const u = ensureCombat(db, jid);
    if (u.rpg.combat.medkit <= 0) {
      if (!canBuy(db, jid, 15000)) return m.reply("Medkit membutuhkan 15.000 balance.");
      db.updateBalance(jid, -15000);
      u.rpg.combat.medkit = 1;
      saveUser(db, jid, u);
      return m.reply("🧰 Membeli 1 medkit.");
    }
    u.rpg.combat.hp = Math.min(100, u.rpg.combat.hp + 35);
    u.rpg.combat.medkit -= 1;
    saveUser(db, jid, u);
    return m.reply(`🩹 Medkit dipakai. HP sekarang ${u.rpg.combat.hp}/100.`);
  }

  if (sub === "duel" || command === "duel") {
    const target = m.mentionedJid?.[0] || m.quoted?.sender;
    if (!target || target === jid) return m.reply("Tantang lawan dengan `.war duel @user [weapon]`.");
    const weaponId = args[2]?.toLowerCase() || "boxing";
    const u1 = ensureCombat(db, jid);
    const u2 = ensureCombat(db, target);
    const selected1 = sub === "duel" ? weaponId : (args[1]?.toLowerCase() || u1.rpg.combat.equipped);
    if (!u1.rpg.combat.weapons.includes(selected1)) return m.reply("Senjata kamu belum dimiliki atau equip dulu.");
    if (!u2.rpg.combat.weapons.includes(u2.rpg.combat.equipped)) u2.rpg.combat.equipped = "boxing";
    if (u1.rpg.combat.hp <= 20 || u2.rpg.combat.hp <= 20) return m.reply("HP salah satu pejuang terlalu rendah.");

    const session = {
      id: `${jid}-${target}-${Date.now()}`,
      type: "duel",
      turn: jid,
      round: 1,
      range: "menengah",
      mine: null,
      fighter1: createFighter(db, jid, selected1, weaponCatalog),
      fighter2: createFighter(db, target, u2.rpg.combat.equipped, weaponCatalog),
      log: [],
    };
    sessions.set(jid, session);
    sessions.set(target, session);
    saveSessions(db, sessions);
    return m.reply(
      `⚔️ *DUEL DIMULAI*\n` +
      `@${jid.split("@")[0]} vs @${target.split("@")[0]}\n` +
      `Jarak: menengah\nGiliran: @${jid.split("@")[0]}\n` +
      `Senjata: ${weaponCatalog[selected1].name}\n` +
      `Gunakan \`.attack\`, \`.reload\`, \`.cover\`, \`.war medkit\``,
      { mentions: [jid, target] },
    );
  }

  if (sub === "squad") {
    const target = m.mentionedJid?.[0];
    if (!target) return m.reply("Format squad: `.war squad @lawan1 @lawan2`");
    return m.reply("⚔️ Mode Squad tersedia; setiap anggota duel menggunakan sesi `.war duel @target`.");
  }

  if (sub === "raid") {
    if (!canBuy(db, jid, 50000)) return m.reply("Raid markas membutuhkan biaya masuk 50.000 balance.");
    db.updateBalance(jid, -50000);
    const success = rng(1, 100) <= 55;
    if (success) {
      const loot = rng(25000, 90000);
      db.updateBalance(jid, loot);
      return m.reply(`🏴‍☠️ Raid berhasil! Loot virtual: *${fmt(loot)}* balance.`);
    }
    return m.reply("🛡️ Raid gagal. Markas bertahan dan biaya masuk hilang.");
  }

  if (sub === "range" || sub === "jarak") {
    const range = args[1]?.toLowerCase();
    if (!["dekat", "menengah", "jauh"].includes(range)) return m.reply("Jarak: `.war range dekat|menengah|jauh`");
    const session = sessions.get(jid);
    if (!session) return m.reply("Tidak ada sesi pertarungan aktif.");
    if (session.turn !== jid) return m.reply("Belum giliran kamu.");
    session.range = range;
    const fighter = session.fighter1.jid === jid ? session.fighter1 : session.fighter2;
    fighter.stamina = Math.max(0, fighter.stamina - 2);
    session.turn = session.fighter1.jid === jid ? session.fighter2.jid : session.fighter1.jid;
    saveSessions(db, sessions);
    return m.reply(`📍 Posisi berpindah ke jarak *${range}*.`);
  }

  if (["reload", "cover", "attack", "serang"].includes(command) || ["reload", "cover", "attack", "serang"].includes(sub)) {
    let session = sessions.get(jid);
    if (!session) return m.reply("Tidak ada sesi pertarungan.");
    if (session.turn !== jid) return m.reply("Belum giliran kamu.");

    const attacker = session.fighter1.jid === jid ? session.fighter1 : session.fighter2;
    const defender = session.fighter1.jid === jid ? session.fighter2 : session.fighter1;
    const weapon = weaponCatalog[attacker.equipped] || weaponCatalog.boxing;

    if (attacker.flash > 0) {
      attacker.flash--;
      session.turn = defender.jid;
      saveSessions(db, sessions);
      return m.reply("✨ Kamu terkena flashbang dan kehilangan giliran.");
    }

    if (command === "reload" || sub === "reload") {
      if (!weapon.magazine) return m.reply("Senjata ini tidak membutuhkan reload.");
      if (attacker.ammo >= weapon.magazine) return m.reply("Amunisi sudah penuh.");
      attacker.ammo = weapon.magazine;
      session.turn = defender.jid;
      saveSessions(db, sessions);
      return m.reply(`🔄 Reload selesai: ${attacker.ammo}/${weapon.magazine} peluru.`);
    }

    if (command === "cover" || sub === "cover") {
      attacker.cover = true;
      attacker.stamina = Math.max(0, attacker.stamina - 3);
      session.turn = defender.jid;
      saveSessions(db, sessions);
      return m.reply("🧱 Kamu berlindung. Damage serangan berikutnya berkurang hingga giliranmu lagi.");
    }

    if (attacker.stun > 0) {
      attacker.stun--;
      session.turn = defender.jid;
      saveSessions(db, sessions);
      return m.reply("😵 Kamu terkena stun dan kehilangan giliran.");
    }
    if (attacker.bleed > 0) {
      const bleedDamage = 4;
      attacker.hp = Math.max(0, attacker.hp - bleedDamage);
      attacker.bleed--;
    }
    if (attacker.burn > 0) {
      attacker.hp = Math.max(0, attacker.hp - 6);
      attacker.burn--;
    }
    if (attacker.stamina < weapon.stamina) {
      syncFighter(db, attacker);
      saveSessions(db, sessions);
      return m.reply(`Stamina tidak cukup. Butuh ${weapon.stamina}.`);
    }
    if (weapon.magazine && attacker.ammo <= 0) {
      saveSessions(db, sessions);
      return m.reply("Amunisi habis. Gunakan `.reload`.");
    }

    attacker.stamina -= weapon.stamina;
    if (weapon.magazine) attacker.ammo--;

    let damage = weapon.damage;
    let accuracy = weapon.accuracy - applyRangePenalty(weapon, session.range, session.range);
    if (defender.cover) accuracy -= 35;
    if (defender.smoke > 0) accuracy -= 45;

    const hit = rng(1, 100) <= Math.max(5, accuracy);
    let result = "";
    if (hit) {
      if (weapon.effect === "critical" && rng(1, 100) <= (weapon.effectChance || 20)) damage = Math.floor(damage * 1.5);
      if (weapon.effect === "bleed" && rng(1, 100) <= (weapon.effectChance || 20)) defender.bleed = 3;
      if (weapon.effect === "stun" && rng(1, 100) <= (weapon.effectChance || 20)) defender.stun = 1;
      if (weapon.effect === "armorBreak") defender.armorDurability = Math.max(0, defender.armorDurability - 15);
      if (weapon.effect === "burn") defender.burn = weapon.effectTurns || 3;
      if (weapon.effect === "flash") defender.flash = 2;
      if (weapon.effect === "smoke") defender.smoke = 2;
      if (weapon.effect === "suppress") defender.stun = Math.random() < 0.15 ? 1 : 0;

      if (weapon.effect === "burst" || weapon.effect === "suppress") {
        const shots = weapon.shots || 2;
        damage = hit ? Math.floor(damage * shots * 0.55) : damage;
      }

      damage = applyArmor(db, defender, damage);
      if (defender.cover) damage = Math.floor(damage * 0.35);
      defender.hp = Math.max(0, defender.hp - damage);
      result = `serangan mengenai *-${damage} HP*`;
    } else {
      result = "serangan meleset";
    }

    if (weapon.consumable) {
      const u = ensureCombat(db, attacker.jid);
      u.rpg.combat.weapons = u.rpg.combat.weapons.filter((w) => w !== attacker.equipped);
      if (u.rpg.combat.equipped === attacker.equipped) u.rpg.combat.equipped = "boxing";
      saveUser(db, attacker.jid, u);
    }

    attacker.cover = false;
    defender.cover = false;
    if (defender.smoke > 0) defender.smoke--;
    session.round++;

    session.log.push(`${attacker.jid.split("@")[0]} ${result}`);

    if (defender.hp <= 0) {
      const winner = attacker;
      const loser = defender;
      const wu = ensureCombat(db, winner.jid);
      const lu = ensureCombat(db, loser.jid);
      wu.rpg.combat.wins++;
      lu.rpg.combat.losses++;
      winner.hp = Math.max(25, winner.hp);
      syncFighter(db, winner);
      syncFighter(db, loser);
      sessions.delete(session.fighter1.jid);
      sessions.delete(session.fighter2.jid);
      saveSessions(db, sessions);
      return m.reply(
        `🏆 *PERTARUNGAN SELESAI*\n` +
        `Pemenang: @${winner.jid.split("@")[0]}\n` +
        `Sisa HP: ${winner.hp}\n` +
        `${session.log.slice(-3).join("\n")}`,
        { mentions: [winner.jid, loser.jid] },
      );
    }

    syncFighter(db, attacker);
    syncFighter(db, defender);
    session.turn = defender.jid;
    saveSessions(db, sessions);
    return m.reply(
      `⚔️ Ronde ${session.round - 1}\n${attacker.jid.split("@")[0]} ${result}\n` +
      `HP: kamu ${attacker.hp} | lawan ${defender.hp}\n` +
      `Amunisi: ${weapon.magazine ? `${attacker.ammo}/${weapon.magazine}` : "-"}\n` +
      `Giliran: @${session.turn.split("@")[0]}`,
      { mentions: [session.turn] },
    );
  }

  return m.reply(
    `⚔️ *WAR SYSTEM*\n\n` +
    `.war katalog\n.war beli pistol\n.war equip katana\n.war armor rompi_taktis\n` +
    `.war duel @user katana\n.attack | .reload | .cover | .war medkit\n` +
    `.war raid\n\nSenjata konfigurasi dapat ditambah di \`src/data/war-weapons.json\`.`,
  );
}

export { pluginConfig as config, handler };
