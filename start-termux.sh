#!/data/data/com.termux/files/usr/bin/bash
set -e
cd "$(dirname "$0")"
export FFMPEG_PATH="${FFMPEG_PATH:-$(command -v ffmpeg)}"
yarn start
