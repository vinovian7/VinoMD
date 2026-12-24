#!/data/data/com.termux/files/usr/bin/bash
set -e
cd "$(dirname "$0")"
echo "Node: $(node -v)"
echo "Yarn: $(yarn --version)"
echo "FFmpeg: $(ffmpeg -version 2>&1 | head -n 1)"
node -e "const sharp=require('sharp'); console.log('Sharp OK:', sharp.versions.sharp)"
echo "Semua pemeriksaan berhasil."
