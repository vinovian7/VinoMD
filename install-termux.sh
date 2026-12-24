#!/data/data/com.termux/files/usr/bin/bash
set -e

cd "$(dirname "$0")"

echo "======================================"
echo " WeixiMD - TERMUX INSTALLER"
echo "======================================"
echo

if [[ "$PWD" == *"/storage/"* ]]; then
  echo "ERROR: Bot jangan dijalankan dari /storage/..."
  echo "Pindahkan folder ke home Termux terlebih dahulu."
  echo
  echo "Contoh:"
  echo "  mv ~/storage/downloads/vemzo-ai-menu-game-termux ~/vemzo"
  echo "  cd ~/vemzo"
  exit 1
fi

pkg update -y
pkg install -y git nodejs-lts ffmpeg python make clang pkg-config

echo
echo "[1/3] Membersihkan instalasi dependency lama..."
rm -rf node_modules package-lock.json yarn.lock

echo
echo "[2/3] Memasang dependency..."
yarn install --ignore-engines

echo
echo "[3/3] Memeriksa environment..."
if [ -d node_modules/wa-sticker-formatter/node_modules/sharp ] && [ ! -L node_modules/wa-sticker-formatter/node_modules/sharp ]; then
  echo "Memperbaiki nested sharp..."
  rm -rf node_modules/wa-sticker-formatter/node_modules/sharp
  ln -s ../../sharp node_modules/wa-sticker-formatter/node_modules/sharp
fi
node --version
yarn --version
ffmpeg -version >/dev/null 2>&1

echo
echo "======================================"
echo " INSTALL SELESAI"
echo "======================================"
echo "Jalankan bot dengan:"
echo "  yarn start"
echo
