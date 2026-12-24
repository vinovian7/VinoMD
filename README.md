&lt;!-- SECTION: header --&gt;
&lt;div align=&quot;center&quot;&gt;

&lt;img src=&quot;https://capsule-render.vercel.app/api?type=waving&amp;color=0:2b1055,45:b83a5e,80:ff8c42,100:ffd166&amp;height=210&amp;section=header&amp;text=WeixiMD&amp;fontSize=72&amp;fontColor=ffd166&amp;fontAlignY=38&amp;desc=Multi-Platform%20Bot%20%E2%80%A2%20WhatsApp%20%C3%97%20Telegram%20%C3%97%20Discord&amp;descSize=19&amp;descColor=fff3e0&amp;descAlignY=60&amp;animation=fadeIn&quot; width=&quot;100%&quot; alt=&quot;WeixiMD Banner&quot; /&gt;

&lt;!-- SECTION: badges --&gt;
&lt;p&gt;
  &lt;img src=&quot;https://img.shields.io/badge/version-v1.1.0-ffd166?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;Version 1.1.0&quot; /&gt;
  &lt;img src=&quot;https://img.shields.io/badge/node-%3E%3D20.0.0-ff8c42?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;Node &gt;= 20&quot; /&gt;
  &lt;img src=&quot;https://img.shields.io/badge/license-ISC-b83a5e?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;License ISC&quot; /&gt;
  &lt;img src=&quot;https://img.shields.io/badge/plugins-823%20aktif-ff8c42?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;823 Plugins&quot; /&gt;
&lt;/p&gt;
&lt;p&gt;
  &lt;img src=&quot;https://img.shields.io/badge/WhatsApp-Aktif-ffd166?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;WhatsApp&quot; /&gt;
  &lt;img src=&quot;https://img.shields.io/badge/Telegram-grammY-ff8c42?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;Telegram&quot; /&gt;
  &lt;img src=&quot;https://img.shields.io/badge/Discord-discord.js%20v14-b83a5e?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;Discord&quot; /&gt;
  &lt;img src=&quot;https://img.shields.io/badge/ESM-JavaScript-ffd166?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;Node.js ESM&quot; /&gt;
&lt;/p&gt;

&lt;!-- SECTION: typing --&gt;
&lt;img src=&quot;https://readme-typing-svg.demolab.com?font=Press+Start+2P&amp;size=13&amp;duration=3200&amp;pause=1000&amp;color=FFD166&amp;background=2B105500&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=42&amp;lines=Bot+Multi-Platform+Satu+Proses+Node.js;823+Plugin+Siap+Pakai+%E2%80%A2+32+Kategori;Terinspirasi+Senja+di+Pegunungan+Weixi%2C+Yunnan&quot; alt=&quot;Typing Animation&quot; /&gt;

<br/>

&lt;!-- SECTION: illustration --&gt;
&lt;img src=&quot;./assets/image/vino-landscape.jpg&quot; width=&quot;450&quot; alt=&quot;Ilustrasi WeixiMD&quot; /&gt;

&lt;p&gt;&lt;sub&gt;&lt;code&gt;✦ [ LV.11 ] ── WEIXI HIGHLANDS ── 27.1°N · YUNNAN ── ✦&lt;/code&gt;&lt;/sub&gt;&lt;/p&gt;

&lt;/div&gt;

`▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓`

&lt;!-- SECTION: about --&gt;
## ✦ Tentang WeixiMD

**WeixiMD** (v1.1.0) adalah bot multi-platform berbasis **Node.js ESM** yang berjalan dalam **satu proses** untuk melayani **WhatsApp**, **Telegram**, dan **Discord** sekaligus. Seluruh saklar platform, token, dan batasan plugin diatur terpusat lewat satu file `config.json`, sementara 823 plugin aktif tetap berjalan tanpa perlu diedit satu per satu.

Nama **Weixi** terinspirasi dari **Weixi**, sebuah kawasan dataran tinggi di Yunnan, China — tempat langit ungu tua bertemu jingga senja di balik siluet pegunungan. Nuansa tenang namun hidup itu yang ingin dibawa WeixiMD: satu rumah kecil yang stabil di panel, siap menjawab berbagai perintah dari tiga dunia berbeda.

`░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░`

&lt;!-- SECTION: features --&gt;
## ✦ Fitur Utama

- **Multi-Platform Satu Proses** — Jalankan WhatsApp, Telegram, dan Discord sekaligus dari satu runtime Node.js di panel Pterodactyl. Adapter yang dimatikan di `config.json` tidak akan di-import sehingga hemat RAM.
- **823 Plugin Aktif (32 Kategori)** — Mulai dari AI, RPG, mini-game, downloader, sticker, canvas, utilitas grup, hingga manajemen VPS & panel.
- **Deteksi Otomatis Plugin Khusus WhatsApp** — Loader memindai otomatis **68** file plugin yang meng-import langsung library WhatsApp (`haidar`), lalu memblokirnya dengan aman di Telegram dan Discord tanpa perlu daftar manual.
- **Menu Otomatis per Platform** — `.menu` (dan `/menu` / `/menu@NamaBot` di Telegram) otomatis menyembunyikan plugin khusus WhatsApp saat dipanggil dari Telegram atau Discord.
- **Konfigurasi Terpusat (`config.json`)** — Satu file untuk menyalakan/mematikan platform, mengisi token, mengatur `ownerIds` per platform, dan menonaktifkan plugin tertentu.
- **Compatibility Layer & Fallback Media** — Sticker animasi/statis, `relayMessage` interactive/buttons, dan mention `@628xxx` diturunkan secara aman menjadi gambar/video/file atau teks biasa di platform yang tidak mendukungnya.
- **Isolasi Error per Adapter & Plugin** — Token salah atau error di satu plugin tidak akan mematikan adapter lain maupun proses utama bot.

`░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░`

&lt;!-- SECTION: platforms --&gt;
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

`░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░`

&lt;!-- SECTION: plugins --&gt;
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

`░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░`

&lt;!-- SECTION: installation --&gt;
## ✦ Instalasi

> **Prasyarat:** Node.js `>= 20.0.0` (sesuai `engines` di `package.json`), dukungan ESM (`"type": "module"`).

### 1. Manual (Linux / macOS / VPS)

```bash
git clone https://github.com/YOUR_USERNAME/weiximd.git
cd weiximd
cp config.example.json config.json
npm install
npm start
```

### 2. Panel Pterodactyl

Bot menyertakan `startup-pterodactyl.sh`, `Dockerfile`, dan `pterodactyl-egg-nodejs.json`.

1. Upload source code ke `/home/container` (jika update versi, **jangan timpa** folder `storage/session/` dan `node_modules/`).
2. Salin `config.example.json` menjadi `config.json`, lalu aktifkan platform yang diinginkan.
3. Startup script (`startup-pterodactyl.sh`) akan otomatis menjalankan:
   ```bash
   npm install --legacy-peer-deps   # jika node_modules belum ada
   exec npm start                   # menjalankan node index.js
   ```
   atau gunakan `npm run start:pterodactyl`.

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

`░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░`

&lt;!-- SECTION: configuration --&gt;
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
      "homeserver": "https://matrix.org",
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

- `platforms.<nama>.enabled` — `true` untuk menyalakan, `false` untuk mematikan adapter tanpa me-load dependency-nya.
- `platforms.telegram.ownerIds` — Daftar User ID Telegram yang berhak menjalankan plugin owner-only. Nomor WA di `config.js` **tidak** otomatis menjadi owner Telegram.
- `platforms.discord.ownerIds` — Daftar User ID Discord yang berhak menjalankan plugin owner-only.
- `plugins.disabled` — Daftar nama/alias command yang dimatikan di semua platform.
- `plugins.onlyWhatsapp` — Daftar command/kategori yang hanya diizinkan di WhatsApp (melengkapi deteksi otomatis import `haidar`).

> **Peringatan Keamanan:** Jangan pernah meng-commit `config.json` asli (yang berisi token), `config.js` berisi API key, ataupun folder `storage/session/` ke repository publik. Pastikan hanya `config.example.json` yang ikut ter-commit (`.gitignore` sudah disiapkan untuk mengabaikan `config.json`).

### Persiapan Singkat Telegram & Discord

- **Telegram**: Buat bot di `@BotFather` (`/newbot`) → salin token → kirim `/setprivacy` → pilih bot → **`Disable`** agar prefix `.` terbaca di grup → restart bot → kirim `/id` → isi `platforms.telegram.ownerIds`.
- **Discord**: Buat aplikasi di Discord Developer Portal → tab **Bot** → aktifkan **Message Content Intent** & **Server Members Intent** → reset & salin token → **OAuth2 → URL Generator** (scope: `bot`; permission: `View Channels`, `Send Messages`, `Send Messages in Threads`, `Read Message History`, `Attach Files`, `Embed Links`, `Add Reactions`) → undang ke server → restart bot → kirim `.id` → isi `platforms.discord.ownerIds`.

`░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░`

&lt;!-- SECTION: techstack --&gt;
## ✦ Tech Stack

&lt;div align=&quot;center&quot;&gt;

&lt;img src=&quot;https://img.shields.io/badge/Node.js-%3E%3D20.0.0-ffd166?style=flat-square&amp;labelColor=2b1055&amp;logo=node.js&amp;logoColor=ffd166&quot; alt=&quot;Node.js&quot; /&gt;
&lt;img src=&quot;https://img.shields.io/badge/JavaScript-ESM-ff8c42?style=flat-square&amp;labelColor=2b1055&amp;logo=javascript&amp;logoColor=ff8c42&quot; alt=&quot;JavaScript&quot; /&gt;
&lt;img src=&quot;https://img.shields.io/badge/WhatsApp-wileys%20(haidar)-ffd166?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;wileys&quot; /&gt;
&lt;img src=&quot;https://img.shields.io/badge/Telegram-grammy%20%5E1.48.0-ff8c42?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;grammy&quot; /&gt;
&lt;img src=&quot;https://img.shields.io/badge/Discord-discord.js%2014.28.0-b83a5e?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;discord.js&quot; /&gt;
&lt;img src=&quot;https://img.shields.io/badge/Canvas-%40napi--rs%2Fcanvas-ff8c42?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;Canvas&quot; /&gt;
&lt;img src=&quot;https://img.shields.io/badge/Image-sharp%20%26%20jimp-b83a5e?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;sharp &amp; jimp&quot; /&gt;
&lt;img src=&quot;https://img.shields.io/badge/Media-fluent--ffmpeg-ffd166?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;ffmpeg&quot; /&gt;
&lt;img src=&quot;https://img.shields.io/badge/Database-lowdb%20v7-ff8c42?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;lowdb&quot; /&gt;
&lt;img src=&quot;https://img.shields.io/badge/HTTP-axios%20%26%20undici-b83a5e?style=flat-square&amp;labelColor=2b1055&quot; alt=&quot;axios&quot; /&gt;

&lt;/div&gt;

`░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░`

&lt;!-- SECTION: stats --&gt;
## ✦ Statistik

&lt;!-- Ganti YOUR_USERNAME dengan username GitHub kamu agar kartu statistik tampil --&gt;
&lt;div align=&quot;center&quot;&gt;

&lt;img src=&quot;https://github-readme-stats.vercel.app/api?username=YOUR_USERNAME&amp;show_icons=true&amp;bg_color=2b1055&amp;title_color=ffd166&amp;text_color=fff3e0&amp;icon_color=ff8c42&amp;border_color=b83a5e&amp;hide_border=false&quot; alt=&quot;GitHub Stats&quot; /&gt;

&lt;img src=&quot;https://github-readme-stats.vercel.app/api/top-langs/?username=YOUR_USERNAME&amp;layout=compact&amp;bg_color=2b1055&amp;title_color=ffd166&amp;text_color=fff3e0&amp;border_color=b83a5e&quot; alt=&quot;Top Languages&quot; /&gt;

&lt;/div&gt;

`░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░`

&lt;!-- SECTION: credits --&gt;
## ✦ Kredit

- **Owner & Developer:** `vinovian7`
- **Thanks to:**
  - `wileys` *(di-alias sebagai `haidar` di `package.json`)* — library koneksi WhatsApp
  - `grammy` — framework Bot API Telegram
  - `discord.js` — library Discord API v10
  - `lowdb`, `axios`, `cheerio`, `sharp`, `@napi-rs/canvas`, `fluent-ffmpeg`, `wa-sticker-formatter`, `tesseract.js`, `yt-search`, dan seluruh library open-source yang tercantum di `package.json`.

Lisensi proyek: **ISC** (sesuai `package.json`).

`▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓`

&lt;!-- SECTION: footer --&gt;
&lt;div align=&quot;center&quot;&gt;

&lt;sub&gt;&lt;i&gt;"Di atas puncak Weixi, senja tak pernah benar-benar pergi — ia hanya berganti warna menjadi bintang."&lt;/i&gt;&lt;/sub&gt;

&lt;img src=&quot;https://capsule-render.vercel.app/api?type=waving&amp;color=0:ffd166,25:ff8c42,60:b83a5e,100:2b1055&amp;height=120&amp;section=footer&quot; width=&quot;100%&quot; alt=&quot;WeixiMD Footer&quot; /&gt;

&lt;/div&gt;
