<!-- SECTION: header -->
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2b1055,45:b83a5e,80:ff8c42,100:ffd166&height=210&section=header&text=WeixiMD&fontSize=72&fontColor=ffd166&fontAlignY=38&desc=Multi-Platform%20Bot%20%E2%80%A2%20WhatsApp%20%C3%97%20Telegram%20%C3%97%20Discord&descSize=19&descColor=fff3e0&descAlignY=60&animation=fadeIn" width="100%" alt="WeixiMD Banner" />

<!-- SECTION: badges -->
<p>
  <img src="https://img.shields.io/badge/version-v1.1.0-ffd166?style=flat-square&labelColor=2b1055" alt="Version 1.1.0" />
  <img src="https://img.shields.io/badge/node-%3E%3D20.0.0-ff8c42?style=flat-square&labelColor=2b1055" alt="Node >= 20" />
  <img src="https://img.shields.io/badge/plugins-823%20aktif-b83a5e?style=flat-square&labelColor=2b1055" alt="823 Plugins" />
  <img src="https://img.shields.io/badge/WhatsApp-Aktif-ffd166?style=flat-square&labelColor=2b1055" alt="WhatsApp" />
  <img src="https://img.shields.io/badge/Telegram-grammY-ff8c42?style=flat-square&labelColor=2b1055" alt="Telegram" />
  <img src="https://img.shields.io/badge/Discord-discord.js%20v14-b83a5e?style=flat-square&labelColor=2b1055" alt="Discord" />
</p>

<!-- SECTION: typing -->
<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=17&duration=3000&pause=1000&color=FFD166&background=2B105500&center=true&vCenter=true&width=550&height=42&lines=Bot+Multi-Platform+Satu+Proses;823+Plugin+%E2%80%A2+32+Kategori;Senja+di+Pegunungan+Weixi%2C+Yunnan" alt="Typing Animation" />

<br/>

<!-- SECTION: illustration -->
<img src="./assets/image/vino-store.png" width="450" alt="Ilustrasi Pixel Art WeixiMD" />

<p><sub><code>✦ [ LV.11 ] · WEIXI HIGHLANDS · ✦</code></sub></p>

</div>

---

<!-- SECTION: about -->

## ✦ Tentang WeixiMD

**WeixiMD** (v1.1.0) adalah bot multi-platform berbasis **Node.js ESM** yang berjalan dalam **satu proses** untuk melayani **WhatsApp**, **Telegram**, dan **Discord** sekaligus. Seluruh saklar platform, token, dan batasan plugin diatur terpusat lewat satu file `config.json`, sementara 823 plugin aktif tetap berjalan tanpa perlu diedit satu per satu.

Nama **Weixi** terinspirasi dari **Weixi**, sebuah kawasan dataran tinggi di Yunnan, China — tempat langit ungu tua bertemu jingga senja di balik siluet pegunungan. Nuansa tenang namun hidup itu yang ingin dibawa WeixiMD: satu rumah kecil yang stabil di panel, siap menjawab berbagai perintah dari tiga dunia berbeda.

---

<!-- SECTION: features -->

## ✦ Fitur Utama

- **Multi-Platform Satu Proses**: Jalankan WhatsApp, Telegram, dan Discord sekaligus dari satu runtime Node.js di panel Pterodactyl. Adapter yang dimatikan di `config.json` tidak akan di-import sehingga hemat RAM.
- **823 Plugin Aktif (32 Kategori)**: Mulai dari AI, RPG, mini-game, downloader, sticker, canvas, utilitas grup, hingga manajemen VPS & panel.
- **Deteksi Otomatis Plugin Khusus WhatsApp**: Loader memindai otomatis **68** file plugin yang meng-import langsung library WhatsApp (`haidar`), lalu memblokirnya dengan aman di Telegram dan Discord tanpa perlu daftar manual.
- **Menu Otomatis per Platform**: `.menu` (dan `/menu` / `/menu@NamaBot` di Telegram) otomatis menyembunyikan plugin khusus WhatsApp saat dipanggil dari Telegram atau Discord.
- **Konfigurasi Terpusat (`config.json`)**: Satu file untuk menyalakan/mematikan platform, mengisi token, mengatur `ownerIds` per platform, dan menonaktifkan plugin tertentu.
- **Compatibility Layer & Fallback Media**: Sticker animasi/statis, `relayMessage` interactive/buttons, dan mention `@628xxx` diturunkan secara aman menjadi gambar/video/file atau teks biasa di platform yang tidak mendukungnya.
- **Isolasi Error per Adapter & Plugin**: Token salah atau error di satu plugin tidak akan mematikan adapter lain maupun proses utama bot.

---

<!-- SECTION: platforms -->

## ✦ Platform yang Didukung

| Platform | Status | Catatan |
| --- | --- | --- |
| **WhatsApp** | Aktif (`haidar` / `wileys`) | Menggunakan session di `storage/session` (pairing code / QR lewat `config.js` & `settings.json`). Tidak memaksa pairing ulang. |
| **Telegram** | Aktif (`grammy` `^1.48.0`) | Mode **long polling** (tidak butuh domain publik) dengan `drop_pending_updates: true`. Isi token dari `@BotFather`, matikan **privacy mode** (`/setprivacy` → `Disable`) agar prefix `.` terbaca di grup, lalu kirim `/id` untuk mendapatkan `ownerIds`. |
| **Discord** | Aktif (`discord.js` `14.28.0`) | Prefix `.` (tanpa slash command), cache dibatasi agar hemat RAM, dan `allowedMentions` aman (blokir `@everyone`/`@here`). Wajib aktifkan **Message Content Intent** & **Server Members Intent** di Discord Developer Portal, lalu kirim `.id` untuk mengisi `ownerIds`. |
| **Matrix** | Ditunda | Slot konfigurasi tersedia di `config.json`, namun adapter belum diimplementasikan. |

### Ringkasan Batas & Keamanan Platform

| Platform | Batas Teks | Batas Upload | Command Bantuan ID |
| --- | --- | --- | --- |
| **WhatsApp** | Native WA | Native WA | — |
| **Telegram** | Dipecah otomatis per `4096` karakter | `50 MB` (download maks `20 MB`) | `/id` atau `.id` |
| **Discord** | Dipecah otomatis per `2000` karakter | `25 MB` (server biasa) | `.id` |

---

<!-- SECTION: plugins -->

## ✦ Kategori Plugin

Total **823** plugin aktif di folder `plugins/` yang terbagi ke dalam **32 kategori** *(305 file arsip di `plugins_archived/` tidak di-load saat runtime)*.

| Kategori | Jumlah | Kategori | Jumlah |
| --- | :---: | --- | :---: |
| `owner` | 153 | `stalker` | 14 |
| `group` | 102 | `store` | 14 |
| `rpg` | 72 | `random` | 12 |
| `tools` | 50 | `clan` | 9 |
| `cek` | 48 | `primbon` | 8 |
| `ai` | 45 | `vps` | 6 |
| `fun` | 41 | `asupan` | 4 |
| `game` | 39 | `religi` | 4 |
| `search` | 39 | `utility` | 3 |
| `download` | 25 | `anime` | 2 |
| `sticker` | 24 | `islamic` | 2 |
| `main` | 23 | `media` | 2 |
| `panel` | 22 | `tts` | 2 |
| `canvas` | 20 | `convert` | 1 |
| `user` | 18 | `ephoto` | 1 |
| `info` | 17 | `jpm` | 1 |

---

<!-- SECTION: installation -->

## ✦ Instalasi

> **Prasyarat:** Node.js `>= 20.0.0` (sesuai `engines` di `package.json`), dukungan ESM (`"type": "module"`).

### 1. Manual (Linux / macOS / VPS)

```bash
git clone [https://github.com/vinovian7/weiximd.git](https://github.com/vinovian7/weiximd.git)
cd weiximd
cp config.example.json config.json
npm install
npm start
```

### 2. Panel Pterodactyl

Bot menyertakan `startup-pterodactyl.sh`, `Dockerfile`, dan `pterodactyl-egg-nodejs.json`.

1. Upload source code ke `/home/container` (jika update versi, **jangan timpa** folder `storage/session/` dan `node_modules/`).
2. Salin `config.example.json` menjadi `config.json`, lalu aktifkan platform yang diinginkan.
3. Startup script (`startup-pterodactyl.sh`) menjalankan perintah berikut secara otomatis (atau pakai `npm run start:pterodactyl`):

```bash
npm install --legacy-peer-deps   # jika node_modules belum ada
exec npm start                   # menjalankan node index.js
```

### 3. Termux (Android)

Tersedia `install-termux.sh`, `check-termux.sh`, `start-termux.sh`, dan panduan lengkap di `TERMUX_README.txt`.

```bash
bash install-termux.sh
bash start-termux.sh
```

### 4. Windows

Tersedia script `start-windows.bat` dan panduan lengkap di `WINDOWS.md`.

```bat
npm install
start-windows.bat
```

---

<!-- SECTION: configuration -->

## ✦ Konfigurasi

Salin `config.example.json` menjadi `config.json`. File ini **khusus** mengatur platform mana yang aktif, token masing-masing platform, `ownerIds`, dan pembatasan plugin. Pengaturan lama WhatsApp (API key, session, aset, dan nomor owner WA) tetap berada di `config.js` dan `settings.json`.

```json
{
  "platforms": {
    "whatsapp": {
      "enabled": true
    },
    "telegram": {
      "enabled": false,
      "token": "ISI_TOKEN_BOTFATHER_DI_SINI",
      "ownerIds": [
        "123456789"
      ]
    },
    "discord": {
      "enabled": false,
      "token": "ISI_TOKEN_DISCORD_BOT_DI_SINI",
      "ownerIds": [
        "987654321098765432"
      ]
    },
    "matrix": {
      "enabled": false,
      "homeserver": "[https://matrix.org](https://matrix.org)",
      "accessToken": "ISI_ACCESS_TOKEN_MATRIX_DI_SINI"
    }
  },
  "plugins": {
    "disabled": [],
    "onlyWhatsapp": [
      "sticker",
      "toimg",
      "brat",
      "bratimg",
      "bratvid",
      "qc",
      "swgc",
      "swgcall",
      "swgcv2",
      "swgcv2all",
      "upch",
      "jpm",
      "savekontak",
      "listjadibot",
      "listjadibotaktif"
    ]
  }
}
```

### Penjelasan Field Penting

- **`platforms.<nama>.enabled`**: `true` untuk menyalakan, `false` untuk mematikan adapter tanpa me-load dependency-nya.
- **`platforms.telegram.ownerIds`**: Daftar User ID Telegram yang berhak menjalankan plugin owner-only. Nomor WA di `config.js` **tidak** otomatis menjadi owner Telegram.
- **`platforms.discord.ownerIds`**: Daftar User ID Discord yang berhak menjalankan plugin owner-only.
- **`plugins.disabled`**: Daftar nama/alias command yang dimatikan di semua platform.
- **`plugins.onlyWhatsapp`**: Daftar command/kategori yang hanya diizinkan di WhatsApp (melengkapi deteksi otomatis import `haidar`).

> **Peringatan Keamanan:** Jangan pernah meng-commit `config.json` asli (yang berisi token), `config.js` berisi API key, ataupun folder `storage/session/` ke repository publik. Pastikan hanya `config.example.json` yang ikut ter-commit (`.gitignore` sudah disiapkan untuk mengabaikan `config.json`).

### Persiapan Singkat Telegram & Discord

- **Telegram**: Buat bot di `@BotFather` (`/newbot`) → salin token → kirim `/setprivacy` → pilih bot → **`Disable`** agar prefix `.` terbaca di grup → restart bot → kirim `/id` → isi `platforms.telegram.ownerIds`.
- **Discord**: Buat aplikasi di Discord Developer Portal → tab **Bot** → aktifkan **Message Content Intent** & **Server Members Intent** → reset & salin token → **OAuth2 → URL Generator** (scope: `bot`; permission: `View Channels`, `Send Messages`, `Send Messages in Threads`, `Read Message History`, `Attach Files`, `Embed Links`, `Add Reactions`) → undang ke server → restart bot → kirim `.id` → isi `platforms.discord.ownerIds`.

---

<!-- SECTION: techstack -->

## ✦ Tech Stack

<div align="center">

<img src="https://img.shields.io/badge/Node.js-%3E%3D20.0.0-ffd166?style=flat-square&labelColor=2b1055&logo=node.js&logoColor=ffd166" alt="Node.js" />
<img src="https://img.shields.io/badge/JavaScript-ESM-ff8c42?style=flat-square&labelColor=2b1055&logo=javascript&logoColor=ff8c42" alt="JavaScript" />
<img src="https://img.shields.io/badge/license-ISC-b83a5e?style=flat-square&labelColor=2b1055" alt="License ISC" />
<img src="https://img.shields.io/badge/WhatsApp-wileys%20(haidar)-ffd166?style=flat-square&labelColor=2b1055" alt="wileys" />
<img src="https://img.shields.io/badge/Telegram-grammy%20%5E1.48.0-ff8c42?style=flat-square&labelColor=2b1055" alt="grammy" />
<img src="https://img.shields.io/badge/Discord-discord.js%2014.28.0-b83a5e?style=flat-square&labelColor=2b1055" alt="discord.js" />
<img src="https://img.shields.io/badge/Canvas-%40napi--rs%2Fcanvas-ff8c42?style=flat-square&labelColor=2b1055" alt="Canvas" />
<img src="https://img.shields.io/badge/Image-sharp%20%26%20jimp-b83a5e?style=flat-square&labelColor=2b1055" alt="sharp & jimp" />
<img src="https://img.shields.io/badge/Media-fluent--ffmpeg-ffd166?style=flat-square&labelColor=2b1055" alt="ffmpeg" />
<img src="https://img.shields.io/badge/Database-lowdb%20v7-ff8c42?style=flat-square&labelColor=2b1055" alt="lowdb" />
<img src="https://img.shields.io/badge/HTTP-axios%20%26%20undici-b83a5e?style=flat-square&labelColor=2b1055" alt="axios" />

</div>

---

<!-- SECTION: stats -->

## ✦ Statistik

<div align="center">

<img src="https://github-readme-stats.vercel.app/api?username=vinovian7&show_icons=true&bg_color=2b1055&title_color=ffd166&text_color=fff3e0&icon_color=ff8c42&border_color=b83a5e&hide_border=false" alt="GitHub Stats" />

<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=vinovian7&layout=compact&bg_color=2b1055&title_color=ffd166&text_color=fff3e0&border_color=b83a5e" alt="Top Languages" />

</div>

---

<!-- SECTION: credits -->

## ✦ Kredit

- **Owner & Developer**: `vinovian7`
- **Library utama**:
  - `wileys` *(di-alias sebagai `haidar` di `package.json`)* — library koneksi WhatsApp
  - `grammy` — framework Bot API Telegram
  - `discord.js` — library Discord API v10
  - `lowdb`, `axios`, `cheerio`, `sharp`, `@napi-rs/canvas`, `fluent-ffmpeg`, `wa-sticker-formatter`, `tesseract.js`, `yt-search`, dan seluruh library open-source yang tercantum di `package.json`.
- **Lisensi proyek**: **ISC** (sesuai `package.json`).

---

<!-- SECTION: footer -->
<div align="center">

<sub><i>"Di atas puncak Weixi, senja tak pernah benar-benar pergi — ia hanya berganti warna menjadi bintang."</i></sub>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:ffd166,25:ff8c42,60:b83a5e,100:2b1055&height=120&section=footer" width="100%" alt="WeixiMD Footer" />

</div>
