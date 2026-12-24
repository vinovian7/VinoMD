#!/bin/bash
echo "=== 1. FILE INTI ==="
for f in src/lib/vino-socket.js src/lib/vino-serialize.js src/lib/vino-logger.js src/lib/vino-group-protection.js config.js package.json; do
  [ -f "$f" ] && echo "✅ ADA    : $f" || echo "❌ HILANG : $f"
done

echo
echo "=== 2. BUTTON WA / INTERACTIVE ==="
grep -q "interactiveButtons" src/lib/vino-socket.js && echo "✅ interactiveButtons di sendMessage" || echo "❌ interactiveButtons HILANG"
grep -q "sendInteractive" src/lib/vino-socket.js && echo "✅ sock.sendInteractive" || echo "❌ sock.sendInteractive HILANG"
grep -q "sock.sendButton" src/lib/vino-socket.js && echo "✅ sock.sendButton" || echo "❌ sock.sendButton HILANG"
grep -q "INTERACTIVE_ADDITIONAL_NODES" src/lib/vino-socket.js && echo "✅ additionalNodes untuk interactive/carousel" || echo "❌ additionalNodes HILANG"

echo
echo "=== 3. SENDPREVIEW (perbaikan terakhir) ==="
grep -q "sock.sendPreview" src/lib/vino-socket.js && echo "✅ sock.sendPreview di vino-socket.js" || echo "❌ sock.sendPreview BELUM ADA, perlu patch ulang"
grep -q "extendedTextMessage" src/lib/vino-socket.js && echo "✅ extendedTextMessage untuk link preview" || echo "❌ extendedTextMessage HILANG"
grep -q "sock.sendPreview" src/lib/vino-serialize.js && echo "✅ sendPreview dipakai di vino-serialize.js (replyVariant 4)" || echo "❌ pemakaian sendPreview di serialize HILANG"
[ -f src/lib/vino-socket.js.bak ] && echo "✅ Backup vino-socket.js.bak ada" || echo "⚠️  Backup .bak tidak ada"

echo
echo "=== 4. FUNGSI SOCKET LAIN ==="
for fn in sendText sendContact sendImageAsSticker relayMessage; do
  grep -q "sock.$fn" src/lib/vino-socket.js && echo "✅ sock.$fn" || echo "❌ sock.$fn HILANG"
done

echo
echo "=== 5. PLUGIN SLOT & DEBUG ==="
find . -path ./node_modules -prune -o -iname "*slot*" -print
grep -rn "DEBUG" --include="*slot*" . 2>/dev/null | grep -v node_modules && echo "⚠️  Jebakan DEBUG di slot masih ada, nanti dihapus" || echo "✅ Tidak ada DEBUG di slot / slot tidak ketemu"

echo
echo "=== 6. CONFIG & ASSET REPLY ==="
grep -q "website" config.js && echo "✅ config.info.website" || echo "❌ config website HILANG"
grep -q "saluran" config.js && echo "✅ config.saluran" || echo "❌ config saluran HILANG"
grep -rn "vino3\|vino-mp4\|getAssetBuffer" src/lib/vino-serialize.js | head -5

echo
echo "=== 7. SINTAKS ==="
node --check src/lib/vino-socket.js && echo "✅ vino-socket.js OK"
node --check src/lib/vino-serialize.js && echo "✅ vino-serialize.js OK"
