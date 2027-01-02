'use strict';

// Small animals that make the village feel alive: rabbits that bolt when you
// come close, and ducks paddling around in Kirkkoranta. Purely cosmetic: they
// are not saved and nothing collides with them.
GTK.critters = (function () {
  const U = GTK.util;
  const COUNT = 16;

  function init(g) {
    const W = GTK.world, rnd = U.rng(31337);
    g.critters = [];
    for (let tries = 0; g.critters.length < COUNT && tries < 800; tries++) {
      const x = 80 + rnd() * (W.w - 160), y = 80 + rnd() * (W.h - 160);
      if (!spotOk(g, x, y)) continue;
      g.critters.push({ kind: 'rabbit', x, y, hx: x, hy: y, vx: 0, vy: 0, t: rnd() * 4, hop: 0, face: 1, fleeing: 0, shade: rnd() < 0.3 ? 1 : 0 });
    }
    for (let tries = 0; tries < 800; tries++) {                       // Matti's hen (only visible during her quest)
      const x = 450 + rnd() * 550, y = 560 + rnd() * 500;
      if (spotOk(g, x, y)) { g.critters.push({ kind: 'kana', x, y, vx: 0, vy: 0, t: 0, hop: 0, face: 1, fleeing: 0 }); break; }
    }
    const pond = W.swim.find(s => s.id === 'kirkkolampi');
    for (let i = 0; i < 3; i++) {
      g.critters.push({ kind: 'duck', x: pond.x + 30 + i * 25, y: pond.y + 30 + (i % 2) * 14, vx: 0, vy: 0, t: i * 2, face: i % 2 ? -1 : 1, pond });
    }
  }

  // Grass only: not on roads, water, ground zones, buildings or near trees.
  function spotOk(g, x, y) {
    const W = GTK.world, scene = g.scene;
    g.scene = 'out';
    const solid = g.collides(x, y, 6);
    g.scene = scene;
    if (solid) return false;
    const inR = (r, p) => x > r.x - p && x < r.x + r.w + p && y > r.y - p && y < r.y + r.h + p;
    return !(W.roads.some(r => GTK.geo.onRoad(r, x, y, 8)) || W.ground.some(r => inR(r, 8)) || W.swim.some(r => inR(r, 14)) || W.water.some(r => inR(r, 14)));
  }

  function update(g, dt) {
    if (g.scene !== 'out' || !g.critters) return;
    const pl = g.player, W = GTK.world;
    const fear = pl.vehicle ? 130 : 62;
    for (const c of g.critters) {
      if (c.kind === 'duck') {
        c.t += dt;
        c.vx = Math.sin(c.t * 0.4 + c.x) * 6; c.vy = Math.cos(c.t * 0.33 + c.y) * 3;
        const p = c.pond;
        c.x = U.clamp(c.x + c.vx * dt, p.x + 14, p.x + p.w - 14); c.y = U.clamp(c.y + c.vy * dt, p.y + 14, p.y + p.h - 14);
        if (Math.abs(c.vx) > 1) c.face = c.vx > 0 ? 1 : -1;
        continue;
      }
      const d = U.dist(pl.x, pl.y, c.x, c.y);
      if (c.kind === 'kana') {
        if (g.q.kana !== 1) continue;
        const running = GTK.input.held('run') || pl.vehicle;
        if (d < 14 && !running) { g.q.kana = 2; g.toast('Sait kanan kiinni! Se ei pitänyt siitä. Vie se Matille.', 3.5); continue; }
        if (d < 50 && running) { const a = Math.atan2(c.y - pl.y, c.x - pl.x); c.vx = Math.cos(a) * 85; c.vy = Math.sin(a) * 85; c.fleeing = 0.9; }
        else if (c.fleeing > 0) c.fleeing -= dt;
        else { c.t -= dt; if (c.t <= 0) { c.t = 1 + Math.random() * 3; const a = Math.random() * 6.28, mv = Math.random() < 0.5; c.vx = mv ? Math.cos(a) * 12 : 0; c.vy = mv ? Math.sin(a) * 12 : 0; c.fleeing = mv ? 0.4 : 0; } }
        if (c.fleeing > 0) { const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt; if (spotOk(g, nx, ny)) { c.x = nx; c.y = ny; } else { c.vx = -c.vx; c.vy = -c.vy; } c.hop += dt * 14; c.face = c.vx >= 0 ? 1 : -1; }
        continue;
      }
      if (pl.vehicle && d < 11 && Math.abs(pl.vehicle.speed) > 40) {            // roadkill
        g.stats.roadkill = (g.stats.roadkill || 0) + 1;
        g.toast(g.stats.roadkill === 1 ? 'Jänis. Se oli ennen jänis. Anteeksi.' : 'Jänis. Taas. Olet jänisten painajainen.', 3);
        const W2 = GTK.world, rnd = Math.random;
        for (let k = 0; k < 40; k++) { const nx = 80 + rnd() * (W2.w - 400), ny = 80 + rnd() * (W2.h - 160); if (spotOk(g, nx, ny) && U.dist(nx, ny, pl.x, pl.y) > 200) { c.x = nx; c.y = ny; break; } }
        continue;
      }
      if (d < fear && c.fleeing <= 0) g.stats.scared = (g.stats.scared || 0) + 1;
      if (d < fear) {
        const a = Math.atan2(c.y - pl.y, c.x - pl.x) + (Math.random() - 0.5) * 0.8;
        c.vx = Math.cos(a) * 95; c.vy = Math.sin(a) * 95; c.fleeing = 1.2;
      } else if (c.fleeing > 0) c.fleeing -= dt;
      else {
        c.t -= dt;
        if (c.t <= 0) {                           // idle: sit, then maybe nibble over to a nearby spot
          c.t = 1.5 + Math.random() * 4;
          const a = Math.random() * Math.PI * 2, wander = Math.random() < 0.4;
          c.vx = wander ? Math.cos(a) * 18 : 0; c.vy = wander ? Math.sin(a) * 18 : 0; c.fleeing = wander ? 0.5 : 0;
        }
      }
      const moving = c.vx * c.vx + c.vy * c.vy > 4 && (c.fleeing > 0);
      if (moving) {
        const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt;
        if (spotOk(g, nx, ny) && nx > 40 && ny > 40 && nx < W.w - 40 && ny < W.h - 40) { c.x = nx; c.y = ny; }
        else { c.vx = -c.vx; c.vy = -c.vy; }
        c.hop += dt * (c.fleeing > 0.6 ? 16 : 8);
        c.face = c.vx >= 0 ? 1 : -1;
      } else c.hop = 0;
    }
  }

  function draw(ctx, g, vis) {
    if (!g.critters) return;
    for (const c of g.critters) {
      if (!vis(c.x, c.y, 16)) continue;
      if (c.kind === 'kana' && g.q.kana !== 1) continue;
      const x = Math.round(c.x), y = Math.round(c.y), f = c.face;
      if (c.kind === 'kana') {
        const hp = c.fleeing > 0 ? Math.abs(Math.sin(c.hop)) * 2 : 0;
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 4, y, 8, 1);
        ctx.fillStyle = '#f4f0e0'; ctx.fillRect(x - 4, y - 6 - hp, 8, 6); ctx.fillRect(x + (f > 0 ? 2 : -5), y - 10 - hp, 3, 4);
        ctx.fillStyle = '#d84a3a'; ctx.fillRect(x + (f > 0 ? 3 : -4), y - 12 - hp, 2, 2);
        ctx.fillStyle = '#e0a020'; ctx.fillRect(x + (f > 0 ? 5 : -6), y - 9 - hp, 2, 1); ctx.fillRect(x - 2, y, 1, 2); ctx.fillRect(x + 1, y, 1, 2);
        ctx.fillStyle = '#111'; ctx.fillRect(x + (f > 0 ? 3 : -3), y - 9 - hp, 1, 1);
        continue;
      }
      if (c.kind === 'duck') {
        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x - 6, y + 1, 12, 1);
        ctx.fillStyle = '#7a5a2a'; ctx.fillRect(x - 4, y - 3, 8, 4);
        ctx.fillStyle = '#2a7a4a'; ctx.fillRect(x + (f > 0 ? 2 : -5), y - 7, 3, 4);
        ctx.fillStyle = '#e0a020'; ctx.fillRect(x + (f > 0 ? 5 : -7), y - 5, 2, 1);
        ctx.fillStyle = '#111'; ctx.fillRect(x + (f > 0 ? 4 : -4), y - 6, 1, 1);
        continue;
      }
      const hop = c.fleeing > 0 && Math.abs(c.vx) + Math.abs(c.vy) > 1 ? Math.abs(Math.sin(c.hop)) * 4 : 0;
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 3, y, 7, 1);
      const body = c.shade ? '#cfc6b4' : '#8a7458';
      ctx.fillStyle = body; ctx.fillRect(x - 3, y - 4 - hop, 6, 4);
      ctx.fillRect(x + (f > 0 ? 2 : -4), y - 6 - hop, 3, 3);                       // head
      ctx.fillRect(x + (f > 0 ? 3 : -3), y - 9 - hop, 1, 3);                       // ears
      ctx.fillRect(x + (f > 0 ? 4 : -4), y - 9 - hop, 1, 3);
      ctx.fillStyle = '#f4f0e8'; ctx.fillRect(x + (f > 0 ? -4 : 3), y - 3 - hop, 2, 2);   // tail
      ctx.fillStyle = '#111'; ctx.fillRect(x + (f > 0 ? 4 : -3), y - 5 - hop, 1, 1);
    }
  }

  return { init, update, draw, spotOk };
})();
