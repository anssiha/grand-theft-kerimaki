'use strict';

// Village map (K, or ☰ and 🗺 on touch). It shows only the places the player has
// visited: a building counts once you have been inside or close to its door, other places
// (pond, river, pier, anthill) once you have walked near them. Visits are stored in
// g.flags.visited, so they are saved with the game.
GTK.map = (function () {
  const W = GTK.world;
  const g = GTK.game.state;
  const NEAR = 55;                      // px from a place that counts as "been there"

  const rectsOf = (id) => W.swim.filter((s) => s.id === id).map((s) => ({ x: s.x, y: s.y, w: s.w, h: s.h }));
  const places = [];
  W.buildings.forEach((b) => places.push({ id: b.id, name: b.name, rects: [{ x: b.x, y: b.y, w: b.w, h: b.h }], color: b.wall || '#aaa', roof: b.roof, scene: b.enter }));
  places.push({ id: 'kirkkolampi', name: 'Kirkkoranta', rects: rectsOf('kirkkolampi'), color: '#4a90c8', water: true });
  places.push({ id: 'jouhenjoki', name: 'Jouhenjoki', rects: rectsOf('jouhenjoki'), color: '#7a6a3a', water: true });
  places.push({ id: 'laituri', name: 'Laituri', rects: [W.pier], color: '#8a6a3a' });
  places.push({ id: 'nuotiosaari', name: 'Nuotiosaari', rects: [{ x: W.island.x, y: W.island.y, w: W.island.w, h: W.island.h }], color: '#6a8a4a' });
  places.push({ id: 'muurahaispesa', name: 'Muurahaispesä', rects: [{ x: W.anthill.x - 14, y: W.anthill.y - 10, w: 28, h: 20 }], color: '#5a3a1a' });

  const dist = (r, x, y) => {
    const dx = Math.max(r.x - x, 0, x - (r.x + r.w)), dy = Math.max(r.y - y, 0, y - (r.y + r.h));
    return Math.hypot(dx, dy);
  };
  const visited = () => (g.flags.visited = g.flags.visited || {});

  // Called every frame while playing.
  function update() {
    if (g.state !== 'play') return;
    const v = visited();
    for (const p of places) {
      if (v[p.id]) continue;
      if (p.scene && g.scene === p.scene) { v[p.id] = true; continue; }
      if (g.scene === 'out' && p.rects.some((r) => dist(r, g.player.x, g.player.y) < NEAR)) v[p.id] = true;
    }
  }

  function draw(cv) {
    const c = cv.getContext('2d'), S = Math.min(cv.width / W.w, cv.height / W.h), v = visited();
    c.fillStyle = '#d9c9a0'; c.fillRect(0, 0, cv.width, cv.height);
    c.strokeStyle = 'rgba(90,70,40,0.25)'; c.lineWidth = 1;
    for (let x = 0; x <= W.w; x += 200) { c.beginPath(); c.moveTo(x * S, 0); c.lineTo(x * S, cv.height); c.stroke(); }
    for (let y = 0; y <= W.h; y += 200) { c.beginPath(); c.moveTo(0, y * S); c.lineTo(cv.width, y * S); c.stroke(); }
    // The streets are always there; places appear once you have been to them.
    c.strokeStyle = '#b9a67a'; c.lineCap = c.lineJoin = 'round';
    W.roads.forEach((r) => {
      if (!r.pts || r.w < 18) return;
      c.lineWidth = r.w * S; c.beginPath();
      r.pts.forEach((p, i) => (i ? c.lineTo(p[0] * S, p[1] * S) : c.moveTo(p[0] * S, p[1] * S)));
      c.stroke();
    });
    c.font = 'bold 15px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'bottom';
    for (const p of places) {
      if (!v[p.id]) continue;
      p.rects.forEach((r) => {
        const pad = p.id === 'muurahaispesa' ? 2 : 0;
        c.fillStyle = p.color; c.fillRect(r.x * S - pad, r.y * S - pad, Math.max(4, r.w * S) + pad * 2, Math.max(4, r.h * S) + pad * 2);
        if (p.roof) { c.fillStyle = p.roof; c.fillRect(r.x * S, r.y * S, r.w * S, Math.max(3, r.h * S * 0.3)); }
        c.strokeStyle = '#3a2a14'; c.lineWidth = 1.5; c.strokeRect(r.x * S, r.y * S, Math.max(4, r.w * S), Math.max(4, r.h * S));
      });
      const r = p.rects[0];
      c.fillStyle = 'rgba(239,230,204,0.85)'; const label = p.name, tw = c.measureText(label).width;
      const lx = Math.max(tw / 2 + 4, Math.min(cv.width - tw / 2 - 4, (r.x + r.w / 2) * S));
      c.fillRect(lx - tw / 2 - 3, r.y * S - 19, tw + 6, 17);
      c.fillStyle = '#2a1c0a'; c.fillText(label, lx, r.y * S - 4);
    }
    // You are here
    const px = g.scene === 'out' ? g.player.x : (g.lastOut ? g.lastOut.x : g.player.x), py = g.scene === 'out' ? g.player.y : (g.lastOut ? g.lastOut.y : g.player.y);
    c.fillStyle = '#c0392b'; c.beginPath(); c.arc(px * S, py * S, 6, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
  }

  function open() {
    if (g.state !== 'play') return;
    const n = places.filter((p) => visited()[p.id]).length;
    const S = Math.min(960 / W.w, 640 / W.h);           // the sheet has the shape of the village
    GTK.journal.openHtml('KARTTA', '<canvas id="mapCv" width="' + Math.round(W.w * S) + '" height="640"></canvas><p class="mapNote">Paikkoja löydetty ' + n + '/' + places.length + '. Punainen piste on sinä. Paikat ilmestyvät kartalle, kun käyt niissä.<br>Tiet ja ranta: © OpenStreetMap contributors (ODbL)</p>', 'map');
    draw(document.getElementById('mapCv'));
  }

  return { open, update, places };
})();
