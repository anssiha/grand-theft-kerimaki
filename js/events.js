'use strict';

// Random outdoor events. Every 45-90 real seconds (while walking around
// outside) one of these may happen near the player. Events spawn temporary NPCs
// (`ttl` seconds to live, removed afterwards) and are data: add an entry to
// `GTK.events.list`.
GTK.events = (function () {
  const U = GTK.util, W = GTK.world;

  const npc = (def) => Object.assign({ vx: 0, vy: 0, hitCd: 0, bubble: null, flags: {}, face: 1, scene: 'out', temp: true, ttl: 60 }, def);

  // Find a free spot on or beside the main road, 90-170 px from the player.
  function spotNear(g, minD, maxD) {
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * Math.PI * 2, d = minD + Math.random() * (maxD - minD);
      const x = g.player.x + Math.cos(a) * d, y = g.player.y + Math.sin(a) * d;
      if (x > 40 && y > 40 && x < W.w - 40 && y < W.h - 40 && !g.collides(x, y, 8)) return { x, y };
    }
    return null;
  }

  const list = [
    {
      id: 'hirvi', weight: 3,
      run(g) {
        const p = spotNear(g, 90, 170); if (!p) return false;
        g.npcs.push(npc({ id: 'hirvi', name: 'Hirvi', animal: 'hirvi', ambient: true, x: p.x, y: p.y, ttl: 45, scale: 1.4, shirt: '#6a4a2a', pants: '#6a4a2a', hair: '#4a3a1a', barks: ['*Hirvi mulkoilee.*', '*Hirvi pureskelee.*', '*Hirvi puhaltaa.*'] }));
        g.toast('Hirvi on tiellä. Se ei aio väistää.', 3.5);
        return true;
      },
    },
    {
      id: 'kalamies', weight: 3,
      run(g) {
        const p = spotNear(g, 80, 150); if (!p) return false;
        g.npcs.push(npc({ id: 'kalamies', name: 'Kalamies', x: p.x, y: p.y, ttl: 55, shirt: '#4a6a3a', pants: '#3a3a2a', hair: '#8a8a8a', cap: '#4a5a2a', stache: true }));
        g.toast('Kalamies huutaa sinulle.', 3);
        return true;
      },
    },
    {
      id: 'haat', weight: 2,
      run(g) {
        // A wedding procession walks along Puruvedentie below the church, if the player is near enough to see it.
        const route = W.procession, from = route[0], mid = route[1];
        if (U.dist(g.player.x, g.player.y, mid.x, mid.y) > 480) return false;
        const mk = (id, name, dx, look) => npc(Object.assign({ id, name, talk: 'haat', ambient: true, x: from.x + dx, y: from.y + dx * 0.27 + (dx % 3) * 4, route, once: true, wp: 1, speed: 26, ttl: 120, barks: ['Eläköön!', 'Onnea!', 'Hääpari!', 'Missä se kuohuviini on?'] }, look));
        g.npcs.push(mk('morsian', 'Morsian', 0, { shirt: '#f4f0f0', pants: '#f4f0f0', hair: '#c8a060' }));
        g.npcs.push(mk('sulhanen', 'Sulhanen', 18, { shirt: '#1a1a22', pants: '#1a1a22', hair: '#3a2a1a' }));
        g.npcs.push(mk('haavieras', 'Kaaso', 36, { shirt: '#8a2a5a', pants: '#2a2a3a', hair: '#7a5a2a' }));
        g.npcs.push(mk('haavieras', 'Vieras Eino', 52, { shirt: '#3a5a8a', pants: '#2a2a2a', hair: '#cccccc', stache: true }));
        g.toast('Hääkulkue kulkee Puruvedentietä!', 3.5);
        return true;
      },
    },
  ];

  let timer = 40;
  function update(g, dt) {
    // Remove expired temporary NPCs (never the one you are talking to).
    if (g.state === 'play') {
      for (let i = g.npcs.length - 1; i >= 0; i--) {
        const n = g.npcs[i];
        if (!n.temp) continue;
        n.ttl -= dt;
        if (n.ttl <= 0 && U.dist(g.player.x, g.player.y, n.x, n.y) > 20) g.npcs.splice(i, 1);
      }
    }
    if (g.state !== 'play' || g.scene !== 'out' || g.player.vehicle && g.chasers.length) return;
    if (!api.enabled) return;
    timer -= dt;
    if (timer > 0) return;
    timer = 45 + Math.random() * 45;
    if (g.chasers.length || g.npcs.some(n => n.temp)) return;
    const total = list.reduce((s, e) => s + e.weight, 0);
    let r = Math.random() * total, ev = list[0];
    for (const e of list) { r -= e.weight; if (r <= 0) { ev = e; break; } }
    ev.run(g);
  }

  const api = { update, list, enabled: true, reset() { timer = 40; } };
  return api;
})();
