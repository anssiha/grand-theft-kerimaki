#!/bin/bash
# Renders the app icons from tools/icon.html with headless Chrome. macOS Chrome path; override with CHROME.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size="$1,$1" \
  --virtual-time-budget=1000 --screenshot="$ROOT/icons/$2" "file://$ROOT/tools/icon.html?size=$1$3" >/dev/null 2>&1; }
shot 512 icon-512.png
shot 512 icon-512-maskable.png '&mask=1'
shot 192 icon-192.png
shot 180 apple-touch-icon.png
file "$ROOT"/icons/*.png
