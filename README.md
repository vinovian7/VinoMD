<!-- SECTION: header -->
<div align="center">
​<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2b1055,45:b83a5e,80:ff8c42,100:ffd166&height=210&section=header&text=WeixiMD&fontSize=72&fontColor=ffd166&fontAlignY=38&desc=Multi-Platform%20Bot%20%E2%80%A2%20WhatsApp%20%C3%97%20Telegram%20%C3%97%20Discord&descSize=19&descColor=fff3e0&descAlignY=60&animation=fadeIn" width="100%" alt="WeixiMD Banner" />
​<!-- SECTION: badges -->
<p>
<img src="https://img.shields.io/badge/version-v1.1.0-ffd166?style=flat-square&labelColor=2b1055" alt="Version 1.1.0" />
<img src="https://img.shields.io/badge/node-%3E%3D20.0.0-ff8c42?style=flat-square&labelColor=2b1055" alt="Node >= 20" />
<img src="https://img.shields.io/badge/license-ISC-b83a5e?style=flat-square&labelColor=2b1055" alt="License ISC" />
<img src="https://img.shields.io/badge/plugins-823%20aktif-ff8c42?style=flat-square&labelColor=2b1055" alt="823 Plugins" />
</p>
<p>
<img src="https://img.shields.io/badge/WhatsApp-Aktif-ffd166?style=flat-square&labelColor=2b1055" alt="WhatsApp" />
<img src="https://img.shields.io/badge/Telegram-grammY-ff8c42?style=flat-square&labelColor=2b1055" alt="Telegram" />
<img src="https://img.shields.io/badge/Discord-discord.js%20v14-b83a5e?style=flat-square&labelColor=2b1055" alt="Discord" />
<img src="https://img.shields.io/badge/ESM-JavaScript-ffd166?style=flat-square&labelColor=2b1055" alt="Node.js ESM" />
</p>
​<!-- SECTION: typing -->
<img src="https://readme-typing-svg.demolab.com?font=Press+Start+2P&size=13&duration=3200&pause=1000&color=FFD166&background=2B105500&center=true&vCenter=true&width=680&height=42&lines=Bot+Multi-Platform+Satu+Proses+Node.js;823+Plugin+Siap+Pakai+%E2%80%A2+32+Kategori;Terinspirasi+Senja+di+Pegunungan+Weixi%2C+Yunnan" alt="Typing Animation" />
​<!-- SECTION: illustration -->
<img src="./assets/image/vino-landscape.jpg" width="450" alt="Ilustrasi WeixiMD" />
​<p><sub><code>✦ [ LV.11 ] ── WEIXI HIGHLANDS ── 27.1°N · YUNNAN ── ✦</code></sub></p>
​</div>
​▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
​<!-- SECTION: about -->
​✦ Tentang WeixiMD
​WeixiMD (v1.1.0) adalah bot multi-platform berbasis Node.js ESM yang berjalan dalam satu proses untuk melayani WhatsApp, Telegram, dan Discord sekaligus. Seluruh saklar platform, token, dan batasan plugin diatur terpusat lewat satu file config.json, sementara 823 plugin aktif tetap berjalan tanpa perlu diedit satu per satu.
​Nama Weixi terinspirasi dari Weixi, sebuah kawasan dataran tinggi di Yunnan, China — tempat langit ungu tua bertemu jingga senja di balik siluet pegunungan. Nuansa tenang namun hidup itu yang ingin dibawa WeixiMD: satu rumah kecil yang stabil di panel, siap menjawab berbagai perintah dari tiga dunia berbeda.
​░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
​<!-- SECTION: features -->
​✦ Fitur Utama
​Multi-Platform Satu Proses — Jalankan WhatsApp, Telegram, dan Discord sekaligus dari satu runtime Node.js di panel Pterodactyl. Adapter yang dimatikan di config.json tidak akan di-import sehingga hemat RAM.
​823 Plugin Aktif (32 Kategori) — Mulai dari AI, RPG, mini-game, downloader, sticker, canvas, utilitas grup, hingga manajemen VPS & panel.
​Deteksi Otomatis Plugin Khusus WhatsApp — Loader memindai otomatis 68 file plugin yang meng-import langsung library WhatsApp (haidar), lalu memblokirnya dengan aman di Telegram dan Discord tanpa perlu daftar manual.
​Menu Otomatis per Platform — .menu (dan /menu / /menu@NamaBot di Telegram) otomatis menyembunyikan plugin khusus WhatsApp saat dipanggil dari Telegram atau Discord.
​Konfigurasi Terpusat (config.json) — Satu file untuk menyalakan/mematikan platform, mengisi token, mengatur ownerIds per platform, dan menonaktifkan plugin tertentu.
​Compatibility Layer & Fallback Media — Sticker animasi/statis, relayMessage interactive/buttons, dan mention @628xxx diturunkan secara aman menjadi gambar/video/file atau teks biasa di platform yang tidak mendukungnya.
​Isolasi Error per Adapter & Plugin — Token salah atau error di satu plugin tidak akan mematikan adapter lain maupun proses utama bot.
​░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
​<!-- SECTION: platforms -->
​✦ Platform yang Didukung
