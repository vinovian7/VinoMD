import { getDatabase } from "../../src/lib/vino-database.js";

const pluginConfig = {
  name: "life",
  alias: ["rpglife", "hidup", "lifestatus", "survival"],
  category: "rpg",
  description: "Simulasi kehidupan RPG: bertani, ternak, karir, crafting, properti, pasar, dan survival",
  usage: ".life <subcommand>",
  example: ".life status",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 2,
  energi: 0,
  isEnabled: true,
};

const fmt = (n) => Number(n || 0).toLocaleString("id-ID");
const rng = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const now = () => Date.now();
function getMarketplace(db) {
  if (!global.lifeMarketplace) {
    const saved = db.setting("lifeMarketplace");
    global.lifeMarketplace = Array.isArray(saved) ? saved : [];
  }
  return global.lifeMarketplace;
}

const CROPS = {
  padi: { buy: 500, harvest: 4, grow: 10 * 60 * 1000, sell: 2200 },
  jagung: { buy: 700, harvest: 5, grow: 15 * 60 * 1000, sell: 2600 },
  wortel: { buy: 400, harvest: 6, grow: 8 * 60 * 1000, sell: 1500 },
  stroberi: { buy: 900, harvest: 3, grow: 20 * 60 * 1000, sell: 4200 },
};

const ANIMALS = {
  ayam: { buy: 3000, feed: 300, ready: 5 * 60 * 1000, produce: "telur", yield: 3, sell: 700 },
  kambing: { buy: 12000, feed: 900, ready: 12 * 60 * 1000, produce: "susu", yield: 2, sell: 3200 },
  sapi: { buy: 50000, feed: 2500, ready: 30 * 60 * 1000, produce: "susu", yield: 5, sell: 9000 },
};

const JOBS = {
  kasir: { salary: 3000, skill: "service", need: 0 },
  barista: { salary: 7000, skill: "service", need: 2 },
  kuli: { salary: 9000, skill: "fisik", need: 2 },
  programmer: { salary: 18000, skill: "teknologi", need: 5 },
  dokter: { salary: 30000, skill: "medis", need: 8 },
};

const VEHICLES = {
  sepeda: { buy: 3000, fuel: 0, speed: 0.8 },
  motor: { buy: 25000, fuel: 100, speed: 1.2 },
  mobil: { buy: 150000, fuel: 250, speed: 1.5 },
};

const PROPERTIES = {
  rumah: { buy: 250000, rent: 5000 },
  tanah: { buy: 500000, rent: 9000 },
  ruko: { buy: 1500000, rent: 25000 },
};

function ensure(db, jid) {
  let u = db.getUser(jid);
  if (!u) u = db.setUser(jid, { balance: 0, koin: 0, isRegistered: false });
  u.rpg ||= {};
  u.rpg.life ||= {
    fields: {},
    animals: {},
    inventory: {},
    skills: {},
    vehicle: null,
    vehicleFuel: 0,
    properties: {},
    investments: { saham: 0, crypto: 0 },
    market: [],
    shop: null,
    shopStock: {},
    lastSurvivalTick: 0,
    hunger: 100,
    thirst: 100,
    health: 100,
    energy: 100,
    skillPoints: 1,
    profession: null,
    prisonUntil: 0,
  };
  u.inventory ||= {};
  u.balance = db.getBalance(jid);
  u.koin = u.balance;
  return u;
}

function save(db, u, jid) {
  db.setUser(jid, u);
  db.save();
}

function charge(db, jid, amount) {
  if (amount > db.getBalance(jid)) return false;
  db.updateBalance(jid, -amount);
  return true;
}

function pay(db, jid, amount) {
  db.updateBalance(jid, amount);
}

function timeLeft(ms) {
  if (ms <= 0) return "siap";
  const minutes = Math.ceil(ms / 60000);
  if (minutes >= 60) return `${Math.ceil(minutes / 60)} jam ${minutes % 60} menit`;
  return `${minutes} menit`;
}

async function handler(m) {
  const db = getDatabase();
  const jid = m.sender;
  const marketplace = getMarketplace(db);
  const u = ensure(db, jid);
  const life = u.rpg.life;
  life.inventory ||= {};
  life.fields ||= {};
  life.animals ||= {};
  life.skills ||= {};
  life.properties ||= {};
  life.investments ||= { saham: 0, crypto: 0 };
  life.market ||= [];
  life.shop ||= null;
  life.shopStock ||= {};
  life.lastSurvivalTick ||= now();
  const elapsed = now() - life.lastSurvivalTick;
  if (elapsed >= 30 * 60 * 1000) {
    const periods = Math.floor(elapsed / (30 * 60 * 1000));
    life.hunger = Math.max(0, life.hunger - periods * 4);
    life.thirst = Math.max(0, life.thirst - periods * 6);
    life.energy = Math.max(0, life.energy - periods * 2);
    if (life.hunger === 0 || life.thirst === 0) {
      life.health = Math.max(0, life.health - periods * 5);
    }
    life.lastSurvivalTick = now();
  }

  const args = (m.args || []).map((v) => v.toLower());
  const command = String(m.command || "life").toLower();
  let sub = args[0] || "status";
  const arg1 = args[1];
  const arg2 = args[2];

  if (life.prisonUntil > now()) {
    if (!["bail", "status", "sel"].includes(sub)) {
      return m.reply(`🚔 Kamu masih di penjara virtual.\nSisa: *${timeLeft(life.prisonUntil - now())}*\nGunakan \`.life bail\` untuk membayar denda.`);
    }
  }

  if (sub === "status" || sub === "profil") {
    const cropText = Object.entries(life.fields).map(([key, v]) =>
      `${key}: ${v.ready <= now() ? "SIAP PANEN" : timeLeft(v.ready - now())}`,
    ).join(", ") || "belum ada";
    const animalText = Object.entries(life.animals).map(([key, v]) =>
      `${key} (${v.count || 0} ekor)`,
    ).join(", ") || "belum ada";
    const props = Object.entries(life.properties).filter(([, v]) => v > 0).map(([k, v]) => `${k} x${v}`).join(", ") || "belum ada";
    save(db, u, jid);
    return m.reply(
      `🏡 *RPG LIFE STATUS*\n\n` +
      `🍗 Lapar: ${life.hunger}%\n💧 Haus: ${life.thirst}%\n⚡ Energi: ${life.energy}%\n❤️ Kesehatan: ${life.health}%\n\n` +
      `🌾 Kebun: ${cropText}\n🐄 Ternak: ${animalText}\n🏠 Properti: ${props}\n🚗 Kendaraan: ${life.vehicle || "jalan kaki"}\n💼 Profesi: ${life.profession || "belum bekerja"}\n` +
      `📈 Investasi: saham ${fmt(life.investments.saham)}, crypto ${fmt(life.investments.crypto)}\n💳 Balance: ${fmt(db.getBalance(jid))}`,
    );
  }

  if (sub === "buka_toko") {
    if (life.shop) return m.reply("Kios sudah aktif.");
    if (!charge(db, jid, 50000)) return m.reply("Membuka kios membutuhkan 50.000 balance.");
    life.shop = { openedAt: now(), soldToday: 0 };
    save(db, u, jid);
    return m.reply("🏪 Kios UMKM berhasil dibuka.\nIsi stok: `.life stok <item> <jumlah>`\nLayani NPC: `.life layani_toko`");
  }

  if (sub === "stok") {
    if (!life.shop) return m.reply("Belum punya kios. `.life buka_toko`");
    const item = arg1;
    const qty = parseInt(arg2);
    if (!item || !qty || qty <= 0) return m.reply("Format: `.life stok padi 5`");
    if ((life.inventory[item] || 0) < qty) return m.reply(`Stok inventaris ${item} tidak cukup.`);
    life.inventory[item] -= qty;
    life.shopStock[item] = (life.shopStock[item] || 0) + qty;
    save(db, u, jid);
    return m.reply(`📦 ${qty} ${item} masuk stok kios.`);
  }

  if (sub === "layani_toko") {
    if (!life.shop) return m.reply("Belum punya kios.");
    const stocked = Object.entries(life.shopStock).filter(([, qty]) => qty > 0);
    if (!stocked.length) return m.reply("Stok kios kosong.");
    const [item, qty] = stocked[rng(0, stocked.length - 1)];
    const prices = { padi: 2200, jagung: 2600, wortel: 1500, stroberi: 4200, telur: 700, susu: 3200, ikan: 500, daging: 900 };
    const soldQty = Math.min(qty, rng(1, 3));
    const income = soldQty * (prices[item] || 500);
    life.shopStock[item] -= soldQty;
    life.shop.soldToday = (life.shop.soldToday || 0) + soldQty;
    pay(db, jid, income);
    save(db, u, jid);
    return m.reply(`🧑‍🤝‍🧑 Pelanggan NPC membeli ${soldQty} ${item}.\nPendapatan: *${fmt(income)}* balance.`);
  }

  if (sub === "tanam") {
    const crop = arg1;
    if (!CROPS[crop]) return m.reply("Bibit tersedia: padi, jagung, wortel, stroberi.\nContoh: `.life tanam padi`");
    if (life.fields[crop]) return m.reply(`Tanaman ${crop} masih tumbuh atau belum dipanen.`);
    if (!charge(db, jid, CROPS[crop].buy)) return m.reply("Balance tidak cukup untuk membeli bibit.");
    life.fields[crop] = { planted: now(), ready: now() + CROPS[crop].grow, watered: false };
    life.hunger = Math.max(0, life.hunger - 2);
    save(db, u, jid);
    return m.reply(`🌱 Bibit ${crop} ditanam.\nEstimasi panen: *${timeLeft(CROPS[crop].grow)}*\nKetik \`.life panen ${crop}\``);
  }

  if (sub === "sirami") {
    const crop = arg1;
    if (!life.fields[crop]) return m.reply("Tidak ada tanaman itu.");
    life.fields[crop].ready = Math.max(now() + 1000, life.fields[crop].ready - 2 * 60 * 1000);
    life.fields[crop].watered = true;
    life.thirst = Math.max(0, life.thirst - 3);
    save(db, u, jid);
    return m.reply(`💧 ${crop} disiram. Waktu panen dipercepat 2 menit.`);
  }

  if (sub === "panen") {
    const crop = arg1;
    if (!CROPS[crop] || !life.fields[crop]) return m.reply("Tidak ada lahan/tanaman itu.");
    if (life.fields[crop].ready > now()) return m.reply(`🌾 ${crop} belum siap. Sisa ${timeLeft(life.fields[crop].ready - now())}.`);
    const amount = CROPS[crop].harvest + rng(0, 2);
    life.inventory[crop] = (life.inventory[crop] || 0) + amount;
    delete life.fields[crop];
    save(db, u, jid);
    return m.reply(`🌾 Panen ${crop} berhasil: *${amount} unit* masuk inventaris.`);
  }

  if (sub === "ternak") {
    const animal = arg1;
    if (!ANIMALS[animal]) return m.reply("Ternak tersedia: ayam, kambing, sapi.\nContoh: `.life ternak ayam`");
    if (!charge(db, jid, ANIMALS[animal].buy)) return m.reply("Balance tidak cukup.");
    life.animals[animal] ||= { count: 0, fedAt: 0, readyAt: 0 };
    life.animals[animal].count += 1;
    save(db, u, jid);
    return m.reply(`🐄 Berhasil membeli 1 ${animal} seharga ${fmt(ANIMALS[animal].buy)}.`);
  }

  if (sub === "pakan") {
    const animal = arg1;
    if (!ANIMALS[animal] || !(life.animals[animal]?.count > 0)) return m.reply("Kamu belum memiliki ternak itu.");
    if (!charge(db, jid, ANIMALS[animal].feed)) return m.reply("Balance untuk pakan tidak cukup.");
    life.animals[animal].fedAt = now();
    life.animals[animal].readyAt = now() + ANIMALS[animal].ready;
    save(db, u, jid);
    return m.reply(`🌾 ${animal} diberi pakan. Produksi siap dalam *${timeLeft(ANIMALS[animal].ready)}*.`);
  }

  if (sub === "panenternak") {
    const animal = arg1;
    const data = life.animals[animal];
    if (!ANIMALS[animal] || !(data?.count > 0)) return m.reply("Tidak punya ternak itu.");
    if (!data.readyAt || data.readyAt > now()) return m.reply(`Belum siap. Ternak perlu diberi pakan dulu dengan \`.life pakan ${animal}\`.`);
    const amount = ANIMALS[animal].yield * data.count;
    const item = ANIMALS[animal].produce;
    life.inventory[item] = (life.inventory[item] || 0) + amount;
    data.readyAt = 0;
    save(db, u, jid);
    return m.reply(`🥛 Panen ternak berhasil: *${amount} ${item}*`);
  }

  if (sub === "pancing") {
    const roll = rng(1, 100);
    let item = "ikan", amount = rng(1, 3);
    if (roll >= 96) { item = "ikan_langka"; amount = 1; }
    else if (roll >= 75) { item = "udang"; amount = rng(1, 2); }
    life.inventory[item] = (life.inventory[item] || 0) + amount;
    life.energy = Math.max(0, life.energy - 8);
    save(db, u, jid);
    return m.reply(`🎣 Kamu mendapatkan *${amount} ${item.replace("_", " ")}*.`);
  }

  if (sub === "buruhutan" || sub === "buruan") {
    const roll = rng(1, 100);
    let item = roll >= 85 ? "kulit" : roll >= 55 ? "daging" : "kayu";
    const amount = rng(1, 3);
    life.inventory[item] = (life.inventory[item] || 0) + amount;
    life.energy = Math.max(0, life.energy - 10);
    save(db, u, jid);
    return m.reply(`🏹 Hasil berburu: *${amount} ${item}*.`);
  }

  if (sub === "tambang" || sub === "mininglife") {
    if (!life.vehicle) life.vehicleEnergy = life.vehicleEnergy || 100;
    const tool = life.skills.pickaxe || 1;
    const roll = rng(1, 100);
    let item = "batu";
    if (roll >= 98) item = "berlian";
    else if (roll >= 90) item = "emas";
    else if (roll >= 75) item = "besi";
    const amount = rng(1, tool + 1);
    life.inventory[item] = (life.inventory[item] || 0) + amount;
    life.skills.pickaxe = Math.min(10, tool);
    life.energy = Math.max(0, life.energy - 12);
    life.vehicleEnergy = Math.max(0, (life.vehicleEnergy || 100) - 1);
    save(db, u, jid);
    return m.reply(`⛏️ Tambang berhasil: *${amount} ${item}*.\nAlat bisa ditingkatkan lewat \`.life upgrade pickaxe\`.`);
  }

  if (sub === "upgrade") {
    const tool = arg1 || "pickaxe";
    if (tool !== "pickaxe") return m.reply("Saat ini hanya tersedia upgrade `pickaxe`.");
    const level = (life.skills.pickaxe || 1) + 1;
    if (level > 10) return m.reply("Pickaxe sudah level maksimum.");
    const cost = level * 20000;
    if (!charge(db, jid, cost)) return m.reply(`Upgrade membutuhkan ${fmt(cost)} balance.`);
    life.skills.pickaxe = level;
    save(db, u, jid);
    return m.reply(`⛏️ Pickaxe naik ke level *${level}*.`);
  }

  if (sub === "kerja" || sub === "karir") {
    const job = arg1;
    if (job && !JOBS[job]) return m.reply("Karir: kasir, barista, kuli, programmer, dokter.");
    life.profession ||= "kasir";
    if (job) life.profession = job;
    const selected = JOBS[life.profession];
    if ((life.skills[selected.skill] || 0) < selected.need) {
      return m.reply(`Butuh skill ${selected.skill} level ${selected.need}. Kursus dulu dengan \`.life kursus ${selected.skill}\`.`);
    }
    const salary = Math.floor(selected.salary * (1 + (life.skills[selected.skill] || 0) * 0.08));
    pay(db, jid, salary);
    life.energy = Math.max(0, life.energy - 15);
    save(db, u, jid);
    return m.reply(`💼 Selesai bekerja sebagai *${life.profession}*.\nGaji: *${fmt(salary)}* balance.`);
  }

  if (sub === "ngojek" || sub === "kurir") {
    if (!life.vehicle) return m.reply("Beli kendaraan dulu: `.life beli kendmotor` atau `.life kend sepeda`.");
    const vehicle = VEHICLES[life.vehicle];
    if (life.vehicleFuel < (vehicle.fuel ? 20 : 0)) return m.reply("Bensin kendaraan kurang. Gunakan `.life bensin`.");
    const earned = rng(3000, 9000) * vehicle.speed;
    const loss = rng(0, 1) ? rng(5, 15) : 0;
    life.vehicleFuel -= loss;
    life.energy = Math.max(0, life.energy - 12);
    pay(db, jid, Math.floor(earned));
    save(db, u, jid);
    return m.reply(`🛵 Order ${sub} selesai.\nPendapatan: *${fmt(Math.floor(earned))}*\nBensin dipakai: ${loss}`);
  }

  if (sub === "masak" || sub === "craft") {
    const recipe = arg1;
    if (recipe === "nasi") {
      if ((life.inventory.padi || 0) < 2) return m.reply("Butuh 2 padi.");
      life.inventory.padi -= 2;
      life.inventory.nasi = (life.inventory.nasi || 0) + 1;
      save(db, u, jid);
      return m.reply("🍚 Berhasil membuat 1 nasi.");
    }
    if (recipe === "sate") {
      if ((life.inventory.daging || 0) < 2) return m.reply("Butuh 2 daging.");
      life.inventory.daging -= 2;
      life.inventory.sate = (life.inventory.sate || 0) + 1;
      save(db, u, jid);
      return m.reply("🍢 Berhasil membuat 1 sate.");
    }
    if (recipe === "obat") {
      if ((life.inventory.herba || 0) < 2) return m.reply("Butuh 2 herba.");
      life.inventory.herba -= 2;
      life.inventory.obat = (life.inventory.obat || 0) + 1;
      save(db, u, jid);
      return m.reply("💊 Berhasil membuat 1 obat.");
    }
    return m.reply("Resep: nasi (2 padi), sate (2 daging), obat (2 herba).\nContoh: `.life masak nasi`");
  }

  if (sub === "jual" && arg1 && arg2) {
    const item = arg1;
    const price = parseInt(arg2);
    const qty = parseInt(args[3]) || 1;
    if (!price || price <= 0 || qty <= 0) return m.reply("Format: `.life jual <item> <harga> <jumlah>`");
    if ((life.inventory[item] || 0) < qty) return m.reply("Stok inventaris tidak cukup.");
    life.inventory[item] -= qty;
    marketplace.push({ seller: jid, item, price, qty, created: now() });
    db.setting("lifeMarketplace", marketplace);
    save(db, u, jid);
    return m.reply(`🏪 Listing marketplace dibuat: ${qty} ${item} × ${fmt(price)} balance.`);
  }

  if (sub === "pasar" || sub === "market") {
    if (!marketplace.length) return m.reply("Marketplace kosong.");
    const lines = marketplace.slice(0, 10).map((x, i) => `${i + 1}. ${x.item} x${x.qty} — ${fmt(x.price)} @${x.seller.replace(/@.+$/, "")}`);
    return m.reply(`🛒 *MARKETPLACE*\n${lines.join("\n")}\nBeli: \`.life beli_pasaran <nomor>\``);
  }

  if (sub === "beli_pasaran") {
    const index = parseInt(arg1) - 1;
    const listing = marketplace[index];
    if (!listing) return m.reply("Nomor listing tidak valid.");
    if (listing.seller === jid) return m.reply("Tidak bisa membeli listing milik sendiri.");
    const total = listing.price * listing.qty;
    if (!charge(db, jid, total)) return m.reply("Balance tidak cukup.");
    life.inventory[listing.item] = (life.inventory[listing.item] || 0) + listing.qty;
    const seller = ensure(db, listing.seller);
    seller.rpg.life.inventory ||= {};
    pay(db, listing.seller, total);
    marketplace.splice(index, 1);
    db.setting("lifeMarketplace", marketplace);
    save(db, u, jid);
    save(db, seller, listing.seller);
    return m.reply(`🛒 Pembelian berhasil: ${listing.qty} ${listing.item}.`);
  }

  if (sub === "properti" || sub === "beli_properti") {
    const property = arg1;
    if (!PROPERTIES[property]) return m.reply("Properti: rumah, tanah, ruko.");
    if (!charge(db, jid, PROPERTIES[property].buy)) return m.reply("Balance tidak cukup.");
    life.properties[property] = (life.properties[property] || 0) + 1;
    save(db, u, jid);
    return m.reply(`🏠 Berhasil membeli ${property}.`);
  }

  if (sub === "sewa") {
    let income = 0;
    for (const [property, count] of Object.entries(life.properties)) {
      income += (PROPERTIES[property]?.rent || 0) * count;
    }
    if (!income) return m.reply("Belum punya properti penyewaan.");
    pay(db, jid, income);
    save(db, u, jid);
    return m.reply(`🏠 Pendapatan sewa properti: *${fmt(income)}* balance.`);
  }

  if (sub === "invest") {
    const asset = arg1;
    const amount = parseInt(arg2);
    if (!["saham", "crypto"].includes(asset) || !amount || amount <= 0) return m.reply("Format: `.life invest saham 10000` atau `.life invest crypto 10000`.");
    if (!charge(db, jid, amount)) return m.reply("Balance tidak cukup.");
    life.investments[asset] += amount;
    save(db, u, jid);
    return m.reply(`📈 Investasi ${asset} bertambah ${fmt(amount)}.`);
  }

  if (sub === "cekportofolio") {
    const sahamReturn = rng(-12, 25);
    const cryptoReturn = rng(-25, 45);
    const sahamChange = Math.floor(life.investments.saham * sahamReturn / 100);
    const cryptoChange = Math.floor(life.investments.crypto * cryptoReturn / 100);
    life.investments.saham = Math.max(0, life.investments.saham + sahamChange);
    life.investments.crypto = Math.max(0, life.investments.crypto + cryptoChange);
    save(db, u, jid);
    return m.reply(`📊 Saham ${sahamReturn}% | Crypto ${cryptoReturn}%\nSaham: ${fmt(life.investments.saham)}\nCrypto: ${fmt(life.investments.crypto)}`);
  }

  if (["makan", "minum", "tidur", "dokter"].includes(sub)) {
    if (sub === "makan") {
      const item = arg1 || "nasi";
      if ((life.inventory[item] || 0) < 1) return m.reply(`Inventaris ${item} kosong.`);
      life.inventory[item] -= 1;
      life.hunger = Math.min(100, life.hunger + 35);
    } else if (sub === "minum") {
      life.thirst = Math.min(100, life.thirst + 30);
    } else if (sub === "tidur") {
      life.energy = Math.min(100, life.energy + 40);
      life.health = Math.min(100, life.health + 5);
    } else {
      if (!charge(db, jid, 15000)) return m.reply("Perawatan dokter membutuhkan 15.000 balance.");
      life.health = 100;
    }
    save(db, u, jid);
    return m.reply(`✅ Status diperbarui.\nLapar ${life.hunger}% | Haus ${life.thirst}% | Energi ${life.energy}% | Kesehatan ${life.health}%`);
  }

  if (sub === "kursus") {
    const skill = arg1;
    if (!["service", "fisik", "teknologi", "medis"].includes(skill)) return m.reply("Skill: service, fisik, teknologi, medis.");
    const cost = ((life.skills[skill] || 0) + 1) * 10000;
    if (!charge(db, jid, cost)) return m.reply(`Kursus membutuhkan ${fmt(cost)} balance.`);
    life.skills[skill] = (life.skills[skill] || 0) + 1;
    save(db, u, jid);
    return m.reply(`🎓 Skill ${skill} naik ke level ${life.skills[skill]}.`);
  }

  if (sub === "kend" || sub === "kendaraan") {
    const vehicle = arg1;
    if (!VEHICLES[vehicle]) return m.reply("Kendaraan: sepeda, motor, mobil.");
    if (!charge(db, jid, VEHICLES[vehicle].buy)) return m.reply("Balance tidak cukup.");
    life.vehicle = vehicle;
    life.vehicleFuel = vehicle === "sepeda" ? 100 : VEHICLES[vehicle].fuel;
    save(db, u, jid);
    return m.reply(`🚗 Berhasil membeli ${vehicle}.`);
  }

  if (sub === "bensin" || sub === "servis") {
    if (!life.vehicle || life.vehicle === "sepeda") return m.reply("Tidak ada kendaraan berbahan bakar.");
    const cost = sub === "servis" ? 20000 : 10000;
    if (!charge(db, jid, cost)) return m.reply(`Membutuhkan ${fmt(cost)} balance.`);
    if (sub === "bensin") life.vehicleFuel = VEHICLES[life.vehicle].fuel;
    save(db, u, jid);
    return m.reply(sub === "bensin" ? "⛽ Kendaraan sudah terisi penuh." : "🔧 Kendaraan sudah diservis.");
  }

  if (sub === "kriminal") {
    const target = m.mentionedJid?.[0];
    if (rng(1, 100) <= 45) {
      life.prisonUntil = now() + 10 * 60 * 1000;
      save(db, u, jid);
      return m.reply("🚔 Kamu tertangkap polisi dan masuk penjara virtual selama 10 menit.");
    }
    const stolen = rng(500, 5000);
    pay(db, jid, stolen);
    save(db, u, jid);
    return m.reply(`🥷 Aksi kriminal berhasil membawa pulang ${fmt(stolen)} balance virtual.`);
  }

  if (sub === "bail") {
    if (life.prisonUntil <= now()) return m.reply("Kamu tidak sedang dipenjara.");
    if (!charge(db, jid, 25000)) return m.reply("Denda jaminan 25.000 balance.");
    life.prisonUntil = 0;
    save(db, u, jid);
    return m.reply("⚖️ Kamu membayar denda dan bebas dari penjara virtual.");
  }

  if (sub === "inventory" || sub === "tas") {
    const items = Object.entries(life.inventory).filter(([, v]) => v > 0).map(([k, v]) => `${k}: ${v}`).join("\n");
    return m.reply(`🎒 *INVENTARIS LIFE*\n${items || "Kosong"}`);
  }

  return m.reply(
    `🌍 *RPG LIFE*\n\n` +
    `.life status\n.life tanam padi | .life sirami padi | .life panen padi\n` +
    `.life ternak ayam | .life pakan ayam | .life panenternak ayam\n` +
    `.life pancing | .life buruhutan | .life tambang | .life upgrade pickaxe\n` +
    `.life kerja programmer | .life kursus teknologi\n` +
    `.life masak nasi | .life jual padi 3000 2 | .life pasar\n` +
    `.life beli_properti rumah | .life sewa | .life invest crypto 10000\n` +
    `.life makan nasi | .life minum | .life tidur | .life dokter\n` +
    `.life kend motor | .life bensin | .life ngojek | .life kriminal`,
  );
}

export { pluginConfig as config, handler };
