WeixiMD - TERMUX

Versi ini mempertahankan source, plugin, asset, menu dan game dari
vemzo-ai-menu-game-fixed.zip.

Perubahan khusus Termux:
- sharp diarahkan ke @img/sharp-wasm32 (WASM), termasuk dependency nested wa-sticker-formatter, agar tidak mencoba build sharp native Android.
- @napi-rs/canvas diperbarui agar tersedia binary Android ARM64.
- skia-canvas diberi compatibility layer berbasis @napi-rs/canvas.
- ffmpeg memakai ffmpeg bawaan Termux.
- start script diperbaiki agar tidak memakai sintaks Windows.
- installer mengikuti pola instalasi Hitori yang berhasil di Termux.

Pemasangan:
1. Ekstrak ZIP.
2. Pindahkan folder ke home Termux, bukan /storage.
3. cd ke folder bot.
4. bash install-termux.sh
5. yarn start

Sebelum yarn start, jalankan: bash check-termux.sh
Jika tertulis Sharp OK, jalankan: yarn start
