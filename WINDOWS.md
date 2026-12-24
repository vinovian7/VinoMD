# Menjalankan WeixiMD di Windows

## Prasyarat

- Node.js 20 atau lebih baru, termasuk npm.
- Python 3 tidak wajib untuk menjalankan bot. Python hanya mungkin diperlukan
  jika npm harus membangun modul native dari source.
- FFmpeg opsional, tetapi diperlukan oleh beberapa fitur pemrosesan audio/video.

## Menjalankan

Jalankan `start-windows.bat` dari folder bot. Launcher akan memeriksa versi
Node.js, npm, Python, FFmpeg, dan dependency produksi.

Jika dependency belum terpasang, launcher meminta konfirmasi sebelum
menjalankan instalasi. npm akan mengutamakan cache lokal dan memasang hanya
dependency produksi, tanpa dependency development. Instalasi pertama tetap
membutuhkan koneksi internet untuk paket yang tidak ada di cache.

Sesi WhatsApp dan data bot disimpan di folder proyek. Jangan menghapus folder
`storage/`, `database/`, atau file konfigurasi jika ingin mempertahankan sesi
dan data.
