#!/bin/bash
# Headless-Chrome screenshot helper.
#   tests/screens.sh NAME 'JS that sets up game state (g = GTK.game.state)' [WxH]
# Output: tests/out/NAME.png  (git-ignored). macOS Chrome path; override with CHROME.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="$ROOT/tests/out"; mkdir -p "$OUT"
NAME="$1"; SETUP="$2"; SIZE="${3:-1280,720}"
PAGE="$OUT/$NAME.html"
python3 - "$ROOT" "$PAGE" "$SETUP" <<'PY'
import sys
root,page,setup=sys.argv[1:4]
s=open(root+'/index.html').read()
s=s.replace('<head>','<head><base href="file://'+root+'/">')
s=s.replace('</body>','<script>const g=GTK.game.state;document.getElementById("title").hidden=true;g.state="play";g.wake=0;g.time=5;'+setup+'</script></body>')
open(page,'w').write(s)
PY
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size="$SIZE" --virtual-time-budget=2500 \
  --screenshot="$OUT/$NAME.png" "file://$PAGE" >/dev/null 2>&1
echo "$OUT/$NAME.png"
