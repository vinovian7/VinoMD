import axios from "axios";

const pluginConfig = {
  name: "weather",
  alias: ["cuaca"],
  category: "main",
  description: "Melihat cuaca terkini berdasarkan nama kota",
  usage: ".weather <nama kota>",
  example: ".weather Jakarta",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 10,
  energi: 1,
  isEnabled: true,
};

const WEATHER_CODES = {
  0: "Cerah",
  1: "Cerah berawan",
  2: "Berawan sebagian",
  3: "Mendung",
  45: "Berkabut",
  48: "Berkabut tebal",
  51: "Gerimis ringan",
  53: "Gerimis",
  55: "Gerimis lebat",
  56: "Gerimis beku ringan",
  57: "Gerimis beku",
  61: "Hujan ringan",
  63: "Hujan",
  65: "Hujan lebat",
  66: "Hujan beku ringan",
  67: "Hujan beku",
  71: "Salju ringan",
  73: "Salju",
  75: "Salju lebat",
  77: "Butiran salju",
  80: "Hujan lokal ringan",
  81: "Hujan lokal",
  82: "Hujan lokal lebat",
  85: "Hujan salju ringan",
  86: "Hujan salju lebat",
  95: "Badai petir",
  96: "Badai petir dengan hujan es ringan",
  99: "Badai petir dengan hujan es",
};

async function handler(m) {
  const city = m.text?.trim();
  if (!city) {
    return m.reply(`Gunakan: \`${m.prefix}weather <nama kota>\`\nContoh: \`${m.prefix}weather Jakarta\``);
  }

  try {
    const locationResponse = await axios.get(
      "https://geocoding-api.open-meteo.com/v1/search",
      {
        params: {
          name: city,
          count: 1,
          language: "id",
          format: "json",
        },
        timeout: 15000,
      },
    );
    const location = locationResponse.data?.results?.[0];
    if (!location) {
      return m.reply(`Kota "${city}" tidak ditemukan.`);
    }

    const weatherResponse = await axios.get(
      "https://api.open-meteo.com/v1/forecast",
      {
        params: {
          latitude: location.latitude,
          longitude: location.longitude,
          current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
          timezone: "auto",
        },
        timeout: 15000,
      },
    );
    const current = weatherResponse.data?.current;
    if (!current) {
      throw new Error("Weather response is missing current conditions");
    }

    const condition = WEATHER_CODES[current.weather_code] || "Tidak diketahui";
    return m.reply(
      `🌦️ *Cuaca ${location.name}${location.country ? `, ${location.country}` : ""}*\n` +
        `Kondisi: ${condition}\n` +
        `Suhu: ${current.temperature_2m}°C (terasa ${current.apparent_temperature}°C)\n` +
        `Kelembapan: ${current.relative_humidity_2m}%\n` +
        `Curah hujan: ${current.precipitation} mm\n` +
        `Kecepatan angin: ${current.wind_speed_10m} km/jam`,
    );
  } catch (error) {
    console.error("[weather]", error.message);
    return m.reply("Gagal mengambil data cuaca. Coba lagi beberapa saat.");
  }
}

export { pluginConfig as config, handler };
