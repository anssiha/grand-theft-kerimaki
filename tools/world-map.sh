#!/bin/bash
# Renders the whole outdoor world (baked terrain plus NPC, pickup and vehicle markers) to tests/out/NAME.png.
#   tools/world-map.sh NAME
cd "$(dirname "$0")/.."
NAME="${1:-world}"
bash tests/screens.sh "$NAME" '
if (!GTK.render.worldImage()) GTK.render.bake(GTK.world);
const W = GTK.world, c = document.createElement("canvas"); c.width = W.w; c.height = W.h;
const x = c.getContext("2d"); x.drawImage(GTK.render.worldImage(), 0, 0);
W.trees.forEach(t => { x.fillStyle = t.kind === "koivu" ? "#9fd070" : "#2f6a3a"; x.fillRect(t.x - 4, t.y - 10, 8, 12); });
x.font = "bold 9px monospace";
W.npcs.forEach(n => { x.fillStyle = "#ff2"; x.fillRect(n.x - 3, n.y - 3, 6, 6); x.fillStyle = "#000"; x.fillText(n.id, n.x + 5, n.y); });
W.pickups.forEach(p => { x.fillStyle = "#f0f"; x.fillRect(p.x - 2, p.y - 2, 4, 4); });
W.vehicles.forEach(p => { x.fillStyle = "#f60"; x.fillRect(p.x - 4, p.y - 4, 8, 8); });
c.style.cssText = "position:fixed;left:0;top:0;z-index:9999;width:" + W.w + "px;height:" + W.h + "px";
document.body.appendChild(c);
' 1500,900
