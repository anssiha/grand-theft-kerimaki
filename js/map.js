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
  places.push({ id: 'kaukalo', name: 'Kaukalo', rects: [W.rink], color: '#b9c4c8' });
  places.push({ id: 'volley', name: 'Beach volley', rects: W.ground.filter((z) => z.kind === 'volley'), color: '#dcc58c' });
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
    c.fillStyle = '#8fb4c8'; c.beginPath();
    GTK.kerimaki.shore.forEach((ring) => { ring.forEach((p, k) => (k ? c.lineTo(p[0] * S, p[1] * S) : c.moveTo(p[0] * S, p[1] * S))); c.closePath(); });
    c.fill('evenodd');
    c.strokeStyle = '#b9a67a'; c.lineCap = c.lineJoin = 'round';
    W.roads.forEach((r) => {
      if (!r.pts || r.w < 18) return;
      c.lineWidth = r.w * S; c.beginPath();
      r.pts.forEach((p, i) => (i ? c.lineTo(p[0] * S, p[1] * S) : c.moveTo(p[0] * S, p[1] * S)));
      c.stroke();
    });
    c.font = 'bold 15px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'bottom';
    const shown = places.filter((p) => v[p.id]), taken = [], box = (r) => ({ x: r.x * S, y: r.y * S, w: Math.max(4, r.w * S), h: Math.max(4, r.h * S) });
    for (const p of shown) {
      p.rects.forEach((r) => {
        const pad = p.id === 'muurahaispesa' ? 2 : 0, q = box(r);
        c.fillStyle = p.color; c.fillRect(q.x - pad, q.y - pad, q.w + pad * 2, q.h + pad * 2);
        if (p.roof) { c.fillStyle = p.roof; c.fillRect(q.x, q.y, q.w, Math.max(3, q.h * 0.3)); }
        c.strokeStyle = '#3a2a14'; c.lineWidth = 1.5; c.strokeRect(q.x, q.y, q.w, q.h);
        taken.push(q);
      });
    }
    // Names go above the place, or else below or beside it, where nothing else is in the way.
    for (const p of shown) {
      const q = box(p.rects[0]), tw = c.measureText(p.name).width + 6, th = 17, mx = q.x + q.w / 2 - tw / 2, my = q.y + q.h / 2 - th / 2;
      const spots = [[mx, q.y - th - 2], [mx, q.y + q.h + 2], [q.x + q.w + 3, my], [q.x - tw - 3, my], [q.x, q.y - th - 2], [q.x + q.w - tw, q.y - th - 2]]
        .map(([x, y]) => ({ x: Math.max(2, Math.min(cv.width - tw - 2, x)), y: Math.max(2, Math.min(cv.height - th - 2, y)), w: tw, h: th }));
      const cost = (o) => taken.reduce((n, t) => n + Math.max(0, Math.min(o.x + o.w, t.x + t.w) - Math.max(o.x, t.x)) * Math.max(0, Math.min(o.y + o.h, t.y + t.h) - Math.max(o.y, t.y)), 0);
      const o = spots.reduce((best, k) => (cost(k) < cost(best) ? k : best));
      taken.push(o);
      c.fillStyle = 'rgba(239,230,204,0.85)'; c.fillRect(o.x, o.y, o.w, o.h);
      c.fillStyle = '#2a1c0a'; c.fillText(p.name, o.x + tw / 2, o.y + 15);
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
