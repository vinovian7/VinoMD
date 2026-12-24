#!/data/data/com.termux/files/usr/bin/bash
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WASM="$ROOT/node_modules/@img/sharp-wasm32"

if [ -d "$WASM/lib" ]; then
  JS_FILE="$(find "$WASM/lib" -maxdepth 1 -type f -name 'sharp-wasm32-*.node.js' | head -n 1 || true)"
  WASM_FILE="$(find "$WASM/lib" -maxdepth 1 -type f -name 'sharp-wasm32-*.node.wasm' | head -n 1 || true)"

  if [ -n "$JS_FILE" ] && [ ! -f "$WASM/index.cjs" ]; then
    cp "$JS_FILE" "$WASM/index.cjs"
  fi

  if [ -n "$WASM_FILE" ]; then
    BASE="$(basename "$WASM_FILE")"
    if [ ! -f "$WASM/$BASE" ]; then
      cp "$WASM_FILE" "$WASM/$BASE"
    fi
  fi
fi

echo "Termux sharp WASM compatibility checked."
