'use strict';

// Save and continue. The game state is mostly plain data, so a snapshot is a
// handful of fields. Saved only while playing (not mid-dialogue), because
// dialogue callbacks cannot be serialised. The tab may die at any time on a
// phone, so we autosave every few seconds and when the page is hidden.
GTK.save = (function () {
  const KEY = 'gtk.save.v1';
  const g = GTK.game.state;
  let timer = 0;

  const has = () => { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } };
  const clear = () => { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } };

  function snapshot() {
    const veh = g.player.vehicle ? g.vehicles.indexOf(g.player.vehicle) : -1;
    return {
      v: 2, savedAt: Date.now(),
      scene: g.scene, player: { x: g.player.x, y: g.player.y, face: g.player.face, vehicle: veh },
      promille: g.promille, hangover: g.hangover, clock: g.clock,
      stats: g.stats, flags: g.flags, q: g.q, clues: g.clues, clueSeq: g.clueSeq, clothes: g.clothes, lastOut: g.lastOut, lastWake: g.lastWake || null,
      vomits: g.vomits, wetT: g.wetT, smelly: g.smelly, heat: g.heat, min: g.min, day: g.day,
      pickups: g.pickups.map((p) => (p.alive ? 1 : 0)).join(''),
      npcs: g.npcs.slice(0, g.baseNpcs).map((n) => ({ x: n.x, y: n.y, face: n.face, flags: n.flags })),
      vehicles: g.vehicles.map((v) => ({ x: v.x, y: v.y, h: v.h })),
    };
  }

  function save() {
    if (g.state !== 'play') return false;
    try { localStorage.setItem(KEY, JSON.stringify(snapshot())); return true; } catch (e) { return false; }
  }

  function load() {
    let d;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { return false; }
    if (!d || (d.v !== 1 && d.v !== 2)) return false;
    const moved = d.v === 1;      // saved in the old village: keep the story, but not the places
    if (moved && (d.scene === 'out' || !GTK.world.interiors[d.scene])) { d.scene = 'out'; Object.assign(d.player, GTK.world.start, { vehicle: -1 }); d.flags.rowing = false; }
    g.reinit();
    g.scene = d.scene;
    Object.assign(g.player, { x: d.player.x, y: d.player.y, face: d.player.face });
    g.promille = d.promille; g.hangover = d.hangover; g.clock = d.clock;
    g.clues = d.clues || {}; g.clueSeq = d.clueSeq || 0; g.clueN = Object.keys(g.clues).length;
    Object.assign(g.stats, d.stats); g.flags = d.flags; Object.assign(g.q, d.q); g.clothes = d.clothes;
    if (!moved) g.lastOut = d.lastOut;
    g.lastWake = d.lastWake; g.vomits = moved ? [] : d.vomits || []; g.wetT = d.wetT || 0; g.smelly = !!d.smelly; g.heat = d.heat || 0;
    if (d.min) { g.min = d.min; g.day = d.day || 1; }
    g.pickups.forEach((p, i) => { if (!moved || p.scene === 'out') p.alive = d.pickups[i] !== '0'; else if (g.clothes[p.type]) p.alive = false; });
    g.npcs.forEach((n, i) => { const s = d.npcs[i]; if (s) { if (!moved) { n.x = s.x; n.y = s.y; n.face = s.face; } n.flags = s.flags || {}; } });
    g.vehicles.forEach((v, i) => { const s = d.vehicles[i]; if (s && !moved) { v.x = s.x; v.y = s.y; v.h = s.h; v.speed = 0; } });
    if (d.player.vehicle >= 0) g.player.vehicle = g.vehicles[d.player.vehicle];
    // A save from before a house was built may have the player or a vehicle inside its walls: move them to the front.
    GTK.world.buildings.forEach((b) => {
      const inside = (o, r) => GTK.util.hitRect(o.x, o.y, r, b);
      g.vehicles.forEach((v) => {
        if (!inside(v, v.type.r - 1)) return;
        v.x = b.x + b.w - 10; v.y = b.y + b.h + v.type.r + 4;
        if (g.player.vehicle === v) { g.player.x = v.x; g.player.y = v.y; }
      });
      if (g.scene === 'out' && !g.player.vehicle && inside(g.player, 3)) { g.player.x = b.door.x; g.player.y = b.y + b.h + 12; }
    });
    if (GTK.clues) GTK.clues.sync(g);
    g.hideTitle();
    g.state = 'play';
    g.snapCamera();
    g.toast('Peli jatkuu.', 2);
    return true;
  }

  // Pause menu (Esc, or ☰ and ⚙ on touch): continue, save now, settings, read the controls, or wipe the save and start over.
  function openMenu() {
    if (g.state !== 'play') return;
    g.openMenu({
      title: 'VALIKKO',
      options: [
        { label: 'Jatka peliä' },
        { label: 'Tallenna nyt', note: has() ? 'peli tallentuu myös itsestään' : 'ei vielä tallennusta' },
        { label: 'Asetukset', note: 'äänet ja näyttö' },
        { label: 'Ohjeet', note: 'näppäimet ja vinkit' },
        { label: 'Aloita alusta', note: 'poistaa tallennuksen' },
      ],
      onPick(i) {
        if (i === 1) { g.state = 'play'; g.toast(save() ? 'Peli tallennettu.' : 'Tallennus ei onnistunut (selaimen tila estää).', 2.5); return; }
        if (i === 2) { g.state = 'play'; GTK.settings.open(openMenu); return; }
        if (i === 3) { GTK.journal.openHelp(); return; }
        if (i === 4) {
          g.openMenu({
            title: 'ALOITETAANKO ALUSTA?',
            options: [{ label: 'Ei, jatka peliä' }, { label: 'Kyllä, poista tallennus ja aloita alusta', note: 'ei voi perua' }],
            onPick(j) { if (j === 1) { clear(); g.state = 'title'; g.reinit(); } else g.state = 'play'; },
          });
          return;
        }
        g.state = 'play';
      },
    });
  }

  function update(dt) {
    if (g.state === 'ending') { clear(); return; }
    timer += dt;
    if (timer > 4) { timer = 0; save(); }
  }

  // Title screen: show "continue" when a save exists.
  function refreshTitle() {
    const c = document.getElementById('titleContinue');
    if (c) c.hidden = !has();
  }
  const c = document.getElementById('titleContinue');
  if (c) c.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (g.state === 'title') load(); });
  window.addEventListener('keydown', (e) => { if (e.code === 'KeyC' && g.state === 'title') load(); });
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });
  refreshTitle();

  return { openMenu, save, load, clear, has, update, refreshTitle, snapshot };
})();
