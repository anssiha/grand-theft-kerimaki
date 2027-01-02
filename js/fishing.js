'use strict';

// Fishing with the old rod (found by Kirkkolampi). Walk up to Kirkkolampi, Jouhenjoki or the lake shore,
// press E to cast, then press E when the bobber dips. Kosti buys the catch.
GTK.fishing = (function () {
  const U = GTK.util, W = GTK.world, input = GTK.input;

  const TABLES = {
    pond: [
      { name: 'ahven', val: 2, w: 5 }, { name: 'kiiski', val: 1, w: 5 }, { name: 'siika', val: 3, w: 3 },
      { name: 'saapas', val: 0, w: 1, msg: 'Vanha saapas. Se on tyylikäs, mutta ei kala.' },
    ],
    lake: [
      { name: 'hauki', val: 5, w: 2 }, { name: 'kuha', val: 4, w: 3 }, { name: 'lahna', val: 2, w: 5 },
      { name: 'muikku', val: 1, w: 5 }, { name: 'museon kala', val: 0, w: 1, msg: 'Museon kala. Sen jalassa on lappu: "Palautettava Taistolle."' },
    ],
    river: [
      { name: 'ruskea kala', val: 1, w: 4, smell: true }, { name: 'pyöränrengas', val: 0, w: 3, msg: 'Pyöränrengas. Joku on menettänyt jotain isompaakin.' },
      { name: 'saapas', val: 0, w: 2, msg: 'Toinen saapas. Pari löytyy ehkä Ramilta.' }, { name: 'kultahammas?', val: 1, w: 1, msg: 'Hammas. Ei se ole kultaa. Mutta se on jonkun.' },
    ],
  };

  function spot(g) {
    const pl = g.player;
    if (g.scene !== 'out' || pl.vehicle || g.swimming || !g.flags.rod) return null;
    const pond = W.swim.find(s => s.id === 'kirkkolampi');
    const cx = pond.x + pond.w / 2, cy = pond.y + pond.h / 2, rx = pond.w / 2 + 34, ry = pond.h / 2 + 34;
    if (Math.pow((pl.x - cx) / rx, 2) + Math.pow((pl.y - cy) / ry, 2) < 1) return { kind: 'pond', tx: cx + (pl.x - cx) * 0.35, ty: cy + (pl.y - cy) * 0.35 };
    for (const s of W.swim) {
      if (!s.dirty) continue;
      if (pl.x > s.x - 20 && pl.x < s.x + s.w + 20 && pl.y > s.y - 28 && pl.y < s.y + s.h + 28) return { kind: 'river', tx: U.clamp(pl.x + 8, s.x, s.x + s.w), ty: s.y + s.h / 2 };
    }
    const p = W.pier;
    if (pl.x > p.x - 4 && pl.x < p.x + p.w + 6 && pl.y > p.y - 6 && pl.y < p.y + p.h + 6) return { kind: 'lake', tx: p.x + p.w + 22, ty: p.y + 6 };
    // The open shore, but not the pier's root or the island (the boat is there).
    const by = (r, pad) => U.pointInRect(pl.x, pl.y, { x: r.x - pad, y: r.y - pad, w: r.w + 2 * pad, h: r.h + 2 * pad });
    if (by(p, 40) || by(W.island, 10)) return null;
    const w = GTK.geo.nearest(W.water, pl.x, pl.y, 40);
    if (!w || w.d < 4) return null;
    return { kind: 'lake', tx: w.x + ((w.x - pl.x) / w.d) * 30, ty: w.y + ((w.y - pl.y) / w.d) * 30 };
  }

  function start(g, sp) {
    let wait = 2 + Math.random() * 3.5;
    if (g.q.bait > 0) { g.q.bait--; wait = 1 + Math.random() * 1.6; }
    g.fishing = { sp, state: 'wait', t: 0, wait, bt: 0, bait: wait < 2.7 };
    g.player.face = sp.tx >= g.player.x ? 1 : -1;
    g.toast(g.fishing.bait ? 'Mato koukkuun ja siima veteen. Kala tulee pian. (Matoja ' + g.q.bait + ')' : 'Heitit uistimen. Odota, että koho vajoaa. Sitten E.', 3);
  }

  function pickCatch(kind) {
    const g = GTK.game.state, night = GTK.clock && GTK.clock.isNight(g);
    if (kind === 'lake' && g.q.sormus === 1 && Math.random() < 0.18) return { name: 'sormus', val: 0, ring: true, msg: 'Sormus! Se oli kalan suussa. Kala näytti anteeksipyytävältä. Vie sormus Hillalle.' };
    let t = TABLES[kind];
    if (night && kind === 'lake') t = t.map(c => (c.name === 'hauki' || c.name === 'kuha') ? Object.assign({}, c, { w: c.w * 2.5 }) : c).concat([{ name: 'kultaruutana', val: 8, w: 1 }]);
    const tot = t.reduce((a, b) => a + b.w, 0);
    let r = Math.random() * tot;
    for (const c of t) { r -= c.w; if (r <= 0) return c; }
    return t[0];
  }

  function end(g) { g.fishing = null; }

  // Returns true while a cast is active (the game then skips normal interaction this frame).
  function update(g, dt) {
    const f = g.fishing;
    if (!f) return false;
    if (g.player.moving || g.player.vehicle) { g.toast('Kelasit siiman sisään.', 1.5); end(g); return false; }
    const press = input.consume('act');
    f.t += dt;
    if (f.state === 'wait') {
      if (press) { g.toast('Liian aikaisin. Ei vielä. Siima sisään.', 2); end(g); return true; }
      if (f.t >= f.wait) { f.state = 'bite'; f.bt = 0; g.toast('PURI! Paina E nyt!', 1.4); }
    } else {
      f.bt += dt;
      if (press) {
        const c = pickCatch(f.sp.kind), q = g.q;
        if (c.val > 0 || c.msg) {
          if (c.val > 0) { q.fishN = (q.fishN || 0) + 1; q.fishVal = (q.fishVal || 0) + c.val; g.stats.fish = (g.stats.fish || 0) + 1; }
          g.toast(c.msg || 'Sait: ' + c.name + '!', 3);
        }
        if (c.ring) g.q.sormus = 2;
        if (c.name === 'saapas') g.stats.boots = (g.stats.boots || 0) + 1;
        if (c.name === 'hauki') g.stats.pike = (g.stats.pike || 0) + 1;
        if (c.smell && !g.smelly) { g.smelly = true; g.toast('Sait ruskean kalan. Se haisi. Nyt sinäkin haiset.', 3.5); }
        end(g); return true;
      }
      if (f.bt > 1.0) { g.toast('Kala pääsi karkuun. Se nauroi.', 2); end(g); }
    }
    return true;
  }

  function draw(ctx, g, vis) {
    const f = g.fishing;
    if (!f || g.scene !== 'out') return;
    const pl = g.player, x0 = Math.round(pl.x + (pl.face > 0 ? 6 : -6)), y0 = Math.round(pl.y - 14);
    const dip = f.state === 'bite' ? 3 + Math.sin(f.bt * 40) : 0;
    const tx = Math.round(f.sp.tx), ty = Math.round(f.sp.ty);
    ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0 + 8); ctx.lineTo(x0 + (tx > x0 ? 10 : -10), y0 - 6); ctx.stroke();
    ctx.strokeStyle = 'rgba(240,240,240,0.7)'; ctx.beginPath(); ctx.moveTo(x0 + (tx > x0 ? 10 : -10), y0 - 6); ctx.lineTo(tx, ty + dip); ctx.stroke();
    ctx.fillStyle = '#e8e8e8'; ctx.fillRect(tx - 1, ty - 1 + dip, 3, 2);
    ctx.fillStyle = '#d83030'; ctx.fillRect(tx - 1, ty - 3 + dip, 3, 2);
    if (f.state === 'bite') { ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(tx, ty + 1, 4 + f.bt * 8, 2 + f.bt * 4, 0, 0, Math.PI * 2); ctx.stroke(); }
  }

  return { spot, start, update, draw, TABLES };
})();
