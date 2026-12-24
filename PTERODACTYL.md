# Pterodactyl

## Persyaratan

- Egg Pterodactyl dengan Docker Node.js 20.
- FFmpeg tersedia pada image atau Docker.
- Minimal RAM 1 GB; 2 GB disarankan.

## Egg

Import [pterodactyl-egg-nodejs.json](./pterodactyl-egg-nodejs.json) melalui:

`Admin -> Nests -> Create/Import Egg`

Variabel egg:

- `LOGIN_METHOD`: `pairing` (default) atau `qr`.
- `NODE_VERSION`: versi Node yang akan dipakai egg.

Nomor owner dan nomor WhatsApp untuk pairing hanya diatur di `config.js`,
masing-masing pada `owner.number` dan `session.pairingNumber`.

Startup egg memakai:

```text
npm run start:pterodactyl
```

Install egg menjalankan:

```text
npm install
```

## Upload Perubahan Kode

Bot memantau perubahan file saat berjalan. File `.js` baru atau yang diperbarui
di `plugins/` akan dicoba dimuat ulang otomatis setelah upload selesai. Plugin
harus menggunakan format `config` dan `handler` yang dipakai bot.

Perubahan pada `src/`, `index.js`, atau `config.js` akan dicatat di log, tetapi
tidak diterapkan ke proses yang sedang berjalan. Restart server dari panel
setelah mengunggah perubahan tersebut.

## Volume Wajib

Gunakan mount/persistensi server untuk seluruh folder `/home/container` atau minimal folder berikut:

- `storage/` untuk sesi WhatsApp
- `database/` untuk user, balance JSON, dan data bot
- `settings.json`

Jangan hapus folder `storage/` setelah bot berhasil login, atau bot akan meminta login ulang.

Data akun dan grup tidak dibersihkan otomatis. Hanya file sementara di `temp/` dan `tmp/` yang dibersihkan berkala.
