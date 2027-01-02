'use strict';

// The old rowing boat and Nuotiosaari ("campfire island").
//
// Taisto's second boat sank at the end of the pier years ago. Once the "vene" clue is found
// (g.q.vene = 1) the player collects the oars, a plug and tar (g.q.veneAirot / veneTulppa /
// veneTerva) and repairs it (g.q.vene = 2). Rowing is a movement mode (g.flags.rowing, saved with
// the flags): the boat may only move on water, so the lake and the bay are the only way to the
// island where Rami sits by the campfire. g.flags.boatAt says where the boat is moored:
// 'pier' or 'isle'.
GTK.boat = (function () {
  const W = GTK.world, U = GTK.util, input = GTK.input;
  const R = 5;                                      // hull radius used for collisions
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  const inWater = (x, y) => W.water.some(r => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
  // The hull is a small disc; all of it has to be on water.
  function fits(x, y) {
    if (x < R || y < R || x > W.w - R || y > W.h - R) return false;
    return inWater(x, y) && inWater(x - R, y) && inWater(x + R, y) && inWater(x, y - R) && inWater(x, y + R) &&
      inWater(x - R * 0.7, y - R * 0.7) && inWater(x + R * 0.7, y - R * 0.7) && inWater(x - R * 0.7, y + R * 0.7) && inWater(x + R * 0.7, y + R * 0.7);
  }

  const PARTS = [['veneAirot', 'airot'], ['veneTulppa', 'tulppa'], ['veneTerva', 'terva']];
  const have = (g) => PARTS.filter(([k]) => g.q[k]).map(([, n]) => n);
  const missing = (g) => PARTS.filter(([k]) => !g.q[k]).map(([, n]) => n);
  const boatAt = (g) => g.flags.boatAt || 'pier';

  const wreckLines = (g) => {
    const miss = missing(g);
    if (!g.q.vene) return ['Uponnut soutuvene laiturin päässä. Vain keula pistää vedestä. Keulaan on kirjoitettu: "TAISTO. ÄLÄ KOSKE."'];
    if (!miss.length) return ['Airot, tulppa ja terva. Kaivat vanhan veneen vedestä, tulppaat reiän ja tervaat saumat. Vene on rumempi kuin koskaan, mutta se kelluu.', 'Nuotiosaari on lahden toisella puolella. Nuolet soutavat, E rantautuu.'];
    return ['Taiston vanha vene on uponnut laiturin päähän. Siihen tarvitaan airot, tulppa reikään ja terva saumoihin.', 'Mukana on: ' + (have(g).join(', ') || 'ei mitään') + '. Puuttuu: ' + miss.join(', ') + '.'];
  };

  // What an NPC (Taisto) says about the repair, depending on progress.
  function reminder(g) {
    const miss = missing(g);
    if (g.q.vene >= 2) return ['Vene kelluu! Hyvä, hyvä. Kunhan ei taas upota. Tuo hauki takaisin, kiitos.'];
    const out = [];
    if (miss.indexOf('airot') >= 0) out.push('Airot otti Pokkari talteen. Hän ei anna niitä ilman syytä.');
    if (miss.indexOf('tulppa') >= 0) out.push('Tulppa... se liittyy hauen pyrstöön. Selvitä, kuka haukea on purrut.');
    if (miss.indexOf('terva') >= 0) out.push('Tervan saa Kostilta, kalakauppiaalta. Opan Saab on osa sitä kauppaa.');
    out.push('Sitten vain laiturin päähän korjaamaan. Puuttuu: ' + miss.join(', ') + '.');
    return out;
  }

  // Called from findInteraction. Returns an interaction (with a `dist` for ranking) or null.
  function interaction(g) {
    const pl = g.player;
    if (g.flags.rowing) {
      if (dist(pl, W.boat) < 28) return { kind: 'boat', act: 'land-pier', label: 'Rantaudu laiturille', dist: 0 };
      if (dist(pl, W.boatIsle) < 26) return { kind: 'boat', act: 'land-isle', label: 'Rantaudu Nuotiosaareen', dist: 0 };
      return null;
    }
    if (boatAt(g) === 'pier' || !(g.q.vene >= 2)) {
      const d = dist(pl, W.boat);
      if (d < 46) {
        if (g.q.vene >= 2) return { kind: 'boat', act: 'board', from: 'pier', label: 'Nouse veneeseen', dist: Math.max(0, d - 24) };
        return { kind: 'boat', act: 'wreck', label: missing(g).length || !g.q.vene ? 'Tutki uponnutta venettä' : 'Korjaa vene', dist: Math.max(0, d - 24) };
      }
    }
    if (boatAt(g) === 'isle' && g.q.vene >= 2) {
      const d = dist(pl, W.boatIsle);
      if (d < 46) return { kind: 'boat', act: 'board', from: 'isle', label: 'Nouse veneeseen', dist: Math.max(0, d - 24) };
    }
    return null;
  }

  function act(g, it) {
    const pl = g.player;
    if (it.act === 'wreck') {
      if (g.q.vene === 1 && !missing(g).length) {
        g.openDialog('Sinä', wreckLines(g), () => { g.q.vene = 2; g.flags.boatAt = 'pier'; g.toast('Vene on kunnossa! Nouse veneeseen [E]', 3.5); });
      } else g.openDialog('Sinä', wreckLines(g));
    } else if (it.act === 'board') {
      const spot = it.from === 'isle' ? W.boatIsle : W.boat;
      g.flags.rowing = true;
      pl.x = spot.x; pl.y = spot.y; pl.face = -1;
      g.toast('Soutuvene: nuolet soutavat. E rantautuu, kun olet laiturin tai saaren vieressä.', 4);
    } else if (it.act === 'land-pier') {
      g.flags.rowing = false; g.flags.boatAt = 'pier';
      pl.x = W.pier.x + W.pier.w - 12; pl.y = W.pier.y + 12; pl.face = -1;
    } else if (it.act === 'land-isle') {
      g.flags.rowing = false; g.flags.boatAt = 'isle'; g.flags.isleVisited = true;
      pl.x = W.landIsle.x; pl.y = W.landIsle.y; pl.face = -1;
      g.toast('Nuotiosaari. Savu nousee pystyyn. Jossain kuorsataan.', 3.5);
    }
  }

  // Movement while rowing: slow, a little drifty when drunk. Only water is allowed.
  function row(g, dt) {
    const pl = g.player, p = Math.min(g.promille, 3);
    const inp = input.axis();
    let ax = inp.x, ay = inp.y;
    const len = Math.hypot(ax, ay);
    pl.moving = len > 0;
    if (len > 0) { ax /= len; ay /= len; }
    const sp = (input.held('run') ? 84 : 62) * (1 - g.hangover / 100 * 0.25);
    const drift = Math.sin(g.time * 1.3) * p * 9;
    const vx = ax * sp + drift * 0.6, vy = ay * sp + Math.cos(g.time * 1.1) * p * 7;
    const mx = vx * dt, my = vy * dt;
    if (fits(pl.x + mx, pl.y)) pl.x += mx;
    if (fits(pl.x, pl.y + my)) pl.y += my;
    if (ax > 0.1) pl.face = 1; else if (ax < -0.1) pl.face = -1;
    if (pl.moving) pl.phase += dt * (input.held('run') ? 8 : 5.5);
  }

  // Passing out in the boat: the boat drifts back to the pier.
  function abandon(g) {
    g.flags.rowing = false; g.flags.boatAt = 'pier';
  }

  // Housekeeping: a loaded or glitched game must never leave the player standing in the lake.
  function update(g) {
    if (g.scene !== 'out') return;
    const pl = g.player;
    if (!g.flags.rowing && !g.swimming && g.collides(pl.x, pl.y, 3) && inWater(pl.x, pl.y)) {
      pl.x = W.pier.x + W.pier.w - 12; pl.y = W.pier.y + 12;
      if (g.q.vene >= 2) g.flags.boatAt = 'pier';
    }
  }

  // The goal arrow and text while Rami's whereabouts are known.
  function objective(g) {
    const q = g.q, pl = g.player;
    const onIsle = U.pointInRect(pl.x, pl.y, { x: W.island.x - 6, y: W.island.y - 6, w: W.island.w + 12, h: W.island.h + 12 });
    if (!q.vene) return null;
    if (q.vene === 1) {
      const miss = missing(g);
      const n = ' (' + have(g).length + '/3 osaa)';
      const npcAt = (id) => { const k = g.npcs.find(nn => nn.id === id && nn.scene === 'out'); return k ? { x: k.x, y: k.y } : null; };
      const doorOf = (id) => { const b = W.buildings.find(bb => bb.id === id); return { x: b.door.x, y: b.y + b.h }; };
      if (miss.indexOf('airot') >= 0) {
        const stops = ['reijo', 'ilpo', 'pappi', 'raili', 'matti', 'pokkari'];
        return { text: 'Airot: Pokkari luopuu niistä, kun kiertävä paketti on perillä' + n, target: npcAt(stops[Math.max(0, Math.min(5, q.paketti || 0))]) };
      }
      if (miss.indexOf('tulppa') >= 0) return { text: 'Tulppa: selvitä Taistolta, kuka puri haukea' + n, target: doorOf('kalamuseo') };
      if (miss.indexOf('terva') >= 0) return { text: 'Terva: auta Kostia Opan Saabin kanssa' + n, target: npcAt('kosti') };
      return { text: 'Korjaa vene laiturin päässä (Puruvedentien päässä)', target: { x: W.pier.x + W.pier.w - 6, y: W.pier.y + 12 } };
    }
    if (onIsle) return { text: 'Rami istuu nuotion ääressä. Mene puhumaan hänelle!', target: { x: W.campfire.x + 16, y: W.campfire.y + 6 } };
    if (g.flags.rowing) return { text: 'Souda Nuotiosaareen ja rantaudu [E]', target: { x: W.boatIsle.x, y: W.boatIsle.y } };
    if (boatAt(g) === 'isle') return { text: 'Vene on saaressa. Palaa saareen.', target: { x: W.landIsle.x, y: W.landIsle.y } };
    return { text: 'Nouse veneeseen laiturin päässä ja souda Nuotiosaareen', target: { x: W.boat.x - 20, y: W.boat.y } };
  }

  return { interaction, act, row, abandon, update, objective, reminder, missing, have, fits, inWater, wreckLines };
})();
