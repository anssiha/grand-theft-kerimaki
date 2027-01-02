'use strict';

// Daily rhythm: villagers go home at night (they leave the map) and a few are
// somewhere else at certain hours. Data-driven, evaluated against the game
// clock. A move that would happen in front of the player waits until they look
// away (at most 20 s), so nobody pops out of existence while you watch.
//
//   away: [from, to]   hours (0-24, may wrap midnight) when the NPC is at home (scene 'hidden')
//   alt:  { h: [from, to], scene, x, y, face?, barks? }   hours when the NPC is elsewhere
GTK.schedule = (function () {
  const data = {
    tuula:  { away: [22, 6] },
    sirkka: { away: [22, 7] },
    ijas:   { away: [17, 7] },
    pappi:  { away: [20, 7] },
    pirkko: { away: [0, 7] },
    tapani: { away: [5, 22] },
    raija:  { away: [5, 22] },
    unikalle: { away: [5, 22] },
    hilla:  { away: [18, 9] },
    mauno:  { alt: { h: [20, 24], scene: 'koira', x: 300, y: 200, barks: ['Mie oon vapaalla. Poliisi on aina vapaalla, ku on kaljaa.', 'Älä sano Jarille.', 'Yks pieni vielä, sitte takasin asemalle.'] } },
    taisto: { alt: { h: [22, 5], scene: 'out', x: 1000, y: 982, barks: ['Zzz... haarukka... zzz...', '*kävelee silmät kiinni*', 'Hauki... ei... älä... zzz...'] } },
    kauppinen: { alt: { h: [22, 6], scene: 'out', x: 190, y: 532 } },      // night training under the street lamp
  };
  const enabled = { on: true };

  const inRange = (h, r) => (r[0] <= r[1] ? h >= r[0] && h < r[1] : h >= r[0] || h < r[1]);
  const hourOf = (g) => (g.min / 60) % 24;

  function slotFor(g, n, spec) {
    const h = hourOf(g);
    if (spec.away && inRange(h, spec.away)) return { scene: 'hidden', x: n.home.x, y: n.home.y };
    if (spec.alt && inRange(h, spec.alt.h)) return spec.alt;
    return n.home;
  }

  function update(g, dt) {
    if (!enabled.on || g.state === 'title') return;
    for (const id of Object.keys(data)) {
      const n = g.npcs.find(x => x.id === id);
      if (!n) continue;
      if (!n.home) n.home = { scene: n.scene, x: n.x, y: n.y, face: n.face, ambient: n.ambient, barks: n.barks };
      const want = slotFor(g, n, data[id]);
      if (n.scene === want.scene && (want.scene === 'hidden' || n.sched === want)) { n.schedWait = 0; continue; }
      if (n.sched === want) continue;
      // Leaving or arriving: wait if the player is looking at the spot.
      const watching = (n.scene === g.scene && Math.hypot(n.x - g.player.x, n.y - g.player.y) < 230) ||
                       (want.scene === g.scene && Math.hypot(want.x - g.player.x, want.y - g.player.y) < 230);
      n.schedWait = (n.schedWait || 0) + dt;
      if (watching && n.schedWait < 20) continue;
      n.schedWait = 0;
      n.sched = want;
      n.scene = want.scene; n.x = want.x; n.y = want.y; n.vx = 0; n.vy = 0;
      if (want.face) n.face = want.face;
      if (want === n.home) { n.ambient = n.home.ambient; n.barks = n.home.barks; }
      else if (want.barks) { n.ambient = true; n.barks = want.barks; }
    }
  }

  // Is this character away from the village right now (asleep at home)?
  const isAway = (g, id) => { const n = g.npcs.find(x => x.id === id); return !!n && n.scene === 'hidden'; };

  return { data, update, isAway, enabled };
})();
