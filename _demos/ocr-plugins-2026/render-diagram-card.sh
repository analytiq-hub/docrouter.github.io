#!/usr/bin/env bash
# Render the diagram card (diagram-card.html) as four 1920x1080 PNGs, one per build-up state:
# out/diagram-card-0.png (the diagram alone) to out/diagram-card-3.png (all three steps).
# Needs Google Chrome; the fonts and background are this repository's _brand/.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
mkdir -p "$HERE/out"
for n in 0 1 2 3; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --force-device-scale-factor=1 --window-size=1920,1080 --virtual-time-budget=2000 \
    --screenshot="$HERE/out/diagram-card-$n.png" "file://$HERE/diagram-card.html#$n" 2>/dev/null
  echo "out/diagram-card-$n.png"
done
