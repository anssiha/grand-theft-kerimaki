'use strict';

// Game state, update loop, interaction and HUD.
// `g` is the single mutable game state object; item/dialogue code receives it.
GTK.game = (function () {
  const C = GTK.config, U = GTK.util, W = GTK.world, D = GTK.dialogue, ITEMS = GTK.items;
  const input = GTK.input;
  const $ = (id) => document.getElementById(id);

  const screen = $('screen');
  const sctx = screen.getContext('2d');
  const scene = document.createElement('canvas');
  scene.width = C.viewW;
  scene.height = C.viewH;
  const ctx = scene.getContext('2d');

  const el = {
    barHang: $('barHang'), barProm: $('barProm'), valProm: $('valPromille'), valClock: $('valClock'), valClues: $('valClues'),
    arrow: $('arrow'), goalText: $('goalText'), toast: $('toast'), prompt: $('prompt'),
    dialog: $('dialog'), dlgName: $('dlgName'), dlgText: $('dlgText'),
    title: $('title'), ending: $('ending'), endStats: $('endStats'), endTitle: $('endTitle'), endTag: $('endTag'),
    wanted: $('wanted'), wantedLabel: $('wantedLabel'), stars: $('stars'),
  };

  const g = {};
  const thresholds = [
    { p: 0.8, msg: 'Kultainen nousuhumala. Nyt uskaltaa kysyä mitä vaan.' },
    { p: 1.5, msg: 'Maailma alkaa kallistua.' },
    { p: 1.8, msg: 'Lattia liikkuu. Pokkari ei enää päästä sisään, ja Mauno tarkkailee.' },
    { p: 2.5, msg: 'Nyt olisi hyvä istua. Tai nukkua.' },
  ];

  // ---- Setup -------------------------------------------------------------

  function init() {
    g.state = 'title';
    g.time = 0;
    g.clock = 0;
    g.promille = C.startPromille;
    g.hangover = C.startHangover;
    g.wake = 0;
    g.haze = 0;          // 0..1, the lost night (night.js)
    g.evening = false;   // true from the prologue until the morning
    g.shake = 0;
    g.stats = { drinks: 0, hits: 0, bumps: 0, maxPromille: 0, earned: 0 };
    g.crossed = 0;
    g.scene = 'asunto';
    g.flags = {};
    // Quest progress. paketti: 0 new, 1..5 = next stop, 6 done. kissa/kalja: 0 new, 1 active, 2 ready, 3/2 done.
    g.clues = {}; g.clueSeq = 0; g.clueN = 0;   // the search for Rami (clues.js)
    g.q = { paketti: 0, kissa: 0, kalja: 0, kaljaBase: 0, rehtori: 0, velka: 0, kello: 0, fishN: 0, fishVal: 0, calls: 0, bait: 0, pokkari: 0, kana: 0, tynnyri: 0, tynnyriN: 0, sormus: 0, hammas: 0, murha: 0, kukat: 0, uimahousut: 0, opa: 0, opaHits: 0, eggs: 0, vene: 0, veneAirot: 0, veneTulppa: 0, veneTerva: 0 };
    g.clothes = {};      // kengat, housut, paita: you start naked in an anthill
    GTK.chase.init(g);
    GTK.clock.init(g);
    g.dayEnd = false;
    g.run = [];
    g.visions = [];
    g.vomits = [];
    g.wetT = 0; g.smelly = false; g.swimming = null; g.swimT = 0; g.swimApplied = null;
    g.lastOut = { x: 340, y: 863 };           // in front of the flat
    g.visionCd = 6;
    g.passT = 0;
    g.blackout = 0;
    g.arrowQuest = false;   // false: arrow follows the Rami lead, true: the open favour
    g.fade = 0;
    g.player = { x: W.interiors.asunto.spawn.x, y: W.interiors.asunto.spawn.y, face: 1, phase: 0, moving: false, vehicle: null, stumbleCd: 3, stumbleT: 0, sx: 0, sy: 0 };
    g.npcs = [];
    const addNpcs = (list, scene) => list.forEach(n => g.npcs.push(Object.assign({ vx: 0, vy: 0, hitCd: 0, bubble: null, flags: {}, face: 1, scene }, n)));
    addNpcs(W.npcs, 'out');
    Object.keys(W.interiors).forEach(id => addNpcs(W.interiors[id].npcs, id));
    g.baseNpcs = g.npcs.length;
    if (GTK.events) GTK.events.reset();
    if (GTK.critters) GTK.critters.init(g);
    g.vehicles = W.vehicles.map(v => Object.assign({ speed: 0 }, v, { type: GTK.vehicleTypes[v.type] }));
    g.pickups = W.pickups.map(p => Object.assign({ alive: true, scene: 'out' }, p));
    Object.keys(W.interiors).forEach(id => W.interiors[id].pickups.forEach(p => g.pickups.push(Object.assign({ alive: true, scene: id }, p))));
    g.cam = { x: 0, y: 0 };
    g.dlg = null;
    g.toastT = 0;
    g.interact = null;
    updateCamera(1, true);
    el.title.hidden = false;
    el.ending.hidden = true;
    if (GTK.save) GTK.save.refreshTitle();
    el.dialog.hidden = true;
    el.toast.classList.remove('on');
  }

  g.toast = function (msg, sec) {
    el.toast.textContent = msg;
    el.toast.classList.add('on');
    g.toastT = sec || 2.6;
  };

  g.drink = function (promille, hangoverRelief) {
    g.promille = Math.min(C.maxPromille, g.promille + promille);
    g.hangover = Math.max(0, g.hangover - hangoverRelief);
    g.stats.drinks++;
  };

  // Money is gone from the game. The switched-off side stories (config.sideQuests) still call this;
  // they need a rewrite when they come back.
  g.pay = function () {};

  g.dress = function (type) {
    g.clothes[type] = true;
    const n = ['kengat', 'housut', 'paita'].filter(k => g.clothes[k]).length;
    if (n === 3 && !g.flags.dressed) {
      g.flags.dressed = true;
      g.toast(g.scene === 'asunto' ? 'Vaatteet päällä! Nyt vain ovi.' : 'Täysin puettuna! Itäpuolen pensaikko väistyy. Tie aukeaa.', 4);
    }
  };

  const visionKinds = {
    norsu: 'vaaleanpunainen norsu', kala: 'lentävä kala', nalle: 'laulava nalle',
    nakki: 'tanssiva nakki', kirkko: 'kävelevä kirkko', hauki: 'pystyssä seisova hauki', rami: 'Rami pyyhkeessä',
    silmat: 'taivaan silmät', kana: 'viulua soittava kana', kuu: 'kuun muotoinen olut',
  };
  // Which hallucinations can show up at a given promille: ordinary ones first, absurd ones when it gets bad.
  const visionPool = (p) => p > 2.4 ? Object.keys(visionKinds) : p > 1.6 ? ['norsu', 'kala', 'nalle', 'nakki', 'rami', 'kana', 'hauki'] : ['norsu', 'kala', 'nalle', 'nakki'];
  g.spawnVision = function (kind) {
    const S = scn();
    const pl = g.player;
    const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 40;
    const x = U.clamp(pl.x + Math.cos(a) * d, 30, S.w - 30), y = U.clamp(pl.y + Math.sin(a) * d, 60, S.h - 20);
    g.visions.push({ x, y, kind, t: 0, life: 6, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.5) * 8 });
  };

  // Quest pickups are hidden until their quest reaches the required state.
  g.pickupVisible = function (p) {
    return !p.needs || g.q[p.needs.q] === p.needs.v;
  };

  g.give = function (type) {
    const it = ITEMS[type];
    it.apply(g);
    g.toast(typeof it.msg === 'function' ? it.msg(g) : it.msg);
  };

  g.win = function (kind) {
    const X = GTK.extras;
    kind = X ? X.pickEnding(kind) : 'pizza';
    g.state = 'ending';
    g.endKind = kind;
    if (X) X.onWin(kind);
    const E = X ? X.endings[kind] : { title: 'PITSA JA OLUT', tag: 'Perille päästiin. Jotenkin.' };
    el.endTitle.textContent = E.title;
    el.endTag.textContent = g.endTagOverride || E.tag;
    g.endTagOverride = null;
    const s = g.stats, secs = Math.round(g.clock);
    const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, '0');
    el.endStats.innerHTML =
      'Aika: ' + mm + ':' + ss + ' (kello ' + GTK.clock.hhmm(g) + ', päivä ' + g.day + ')<br>' +
      'Juotuja juomia: ' + s.drinks + '<br>' +
      'Suurin promille: ' + s.maxPromille.toFixed(2) + ' ‰<br>' +
      'Kolhittuja kyläläisiä: ' + s.hits + '<br>' +
      'Kolhittuja seiniä: ' + s.bumps +
      (X ? '<br>' + X.summaryHtml() : '');
    el.ending.hidden = false;
  };

  // Expose internals the chase engine (and later modules) need.
  g.collides = (x, y, r) => collides(x, y, r);
  g.moveCollide = (e, dx, dy, r) => moveCollide(e, dx, dy, r);
  g.openDialog = (name, lines, after) => openDialog(name, lines, after);
  g.changeScene = (scene, x, y) => changeScene(scene, x, y);

  g.passout = () => startPassout();
  g.reinit = () => init();
  g.hideTitle = () => { el.title.hidden = true; };
  g.snapCamera = () => updateCamera(1, true);

  function start() {
    if (GTK.save) GTK.save.clear();
    el.title.hidden = true;
    // Prologue: the evening before, at the Europub bar. Then the morning in the bathtub.
    const home = { x: g.player.x, y: g.player.y };
    g.clothes = { kengat: 1, housut: 1, paita: 1 };   // dressed for the evening
    changeScene('europub', 150, 104);
    g.fade = 0;
    g.evening = true;
    openDialog('Rami', D.prologue, () => {
      GTK.night.start(g, () => {
        g.clothes = {};
        changeScene('asunto', home.x, home.y);
      }, () => {
        g.evening = false;
        openDialog('Sinä', D.intro);
      });
    });
  }

  // ---- Collision ---------------------------------------------------------

  // The map the player is currently in: the outdoor world or an interior.
  // Both expose w, h and solids.
  function scn() { return g.scene === 'out' ? W : W.interiors[g.scene]; }

  // Spatial grid over the static solids: the outdoor map has hundreds of them,
  // and every walking entity tests collisions several times per frame.
  const CELL = 64;
  const grids = new Map();
  function gridFor(S) {
    let gr = grids.get(S);
    if (gr && gr.n === S.solids.length) return gr;
    const cols = Math.ceil(S.w / CELL), rows = Math.ceil(S.h / CELL);
    const cells = [];
    for (let i = 0; i < cols * rows; i++) cells.push([]);
    S.solids.forEach((s, i) => {
      const x0 = Math.max(0, Math.floor((s.x - 16) / CELL)), x1 = Math.min(cols - 1, Math.floor((s.x + s.w + 16) / CELL));
      const y0 = Math.max(0, Math.floor((s.y - 16) / CELL)), y1 = Math.min(rows - 1, Math.floor((s.y + s.h + 16) / CELL));
      for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) cells[cy * cols + cx].push(i);
    });
    gr = { n: S.solids.length, cols, rows, cells };
    grids.set(S, gr);
    return gr;
  }

  function collides(x, y, r) {
    const S = scn();
    if (x < r || y < r || x > S.w - r || y > S.h - r) return true;
    const gr = gridFor(S), solids = S.solids;
    const cx0 = Math.max(0, ((x - r) / CELL) | 0), cx1 = Math.min(gr.cols - 1, ((x + r) / CELL) | 0);
    const cy0 = Math.max(0, ((y - r) / CELL) | 0), cy1 = Math.min(gr.rows - 1, ((y + r) / CELL) | 0);
    for (let cy = cy0; cy <= cy1; cy++) {
      for (let cx = cx0; cx <= cx1; cx++) {
        const cell = gr.cells[cy * gr.cols + cx];
        for (let i = 0; i < cell.length; i++) if (U.hitRect(x, y, r, solids[cell[i]])) return true;
      }
    }
    if (S === W && !g.flags.dressed && U.hitRect(x, y, r, W.gate)) return true;
    return false;
  }

  // Axis-separated move so entities slide along walls. Returns true if blocked.
  function moveCollide(e, dx, dy, r) {
    let hit = false;
    e.x += dx;
    if (collides(e.x, e.y, r)) { e.x -= dx; hit = true; }
    e.y += dy;
    if (collides(e.x, e.y, r)) { e.y -= dy; hit = true; }
    return hit;
  }

  // ---- Dialogue ----------------------------------------------------------

  // Lines may be plain strings (spoken by `name`) or { who, text }. A long line is cut at a
  // sentence end so that no box holds a wall of text. A line with `opts` is a question to the
  // player: { text, opts: [{ label, say?, lines, ask?, after? }] }. Picking an option plays its
  // lines; `ask: true` brings the question back (minus that option) afterwards.
  const LONG_LINE = 125;
  function splitLong(who, text) {
    if (text.length <= LONG_LINE) return [{ who, text }];
    const parts = text.match(/[^.!?…]+[.!?…]+["”]?\s*|[^.!?…]+$/g) || [text];
    const out = []; let cur = '';
    for (const s of parts) {
      if (cur && (cur + s).length > LONG_LINE) { out.push(cur.trim()); cur = ''; }
      cur += s;
    }
    if (cur.trim()) out.push(cur.trim());
    return out.map(t => ({ who, text: t }));
  }
  function normLines(name, lines) {
    const out = [];
    for (const l of lines) {
      if (typeof l === 'string') out.push(...splitLong(name, l));
      else if (l.opts) out.push(Object.assign({ who: name, text: '' }, l));
      else out.push(...splitLong(l.who, l.text).map(x => Object.assign({}, l, x)));
    }
    return out;
  }

  function askChoice(d) {
    const ln = d.lines[d.i];
    g.openMenu({
      title: ln.title || 'Mitä sanot?', required: true,
      options: ln.opts.map(o => ({ label: o.label, note: o.note })),
      onPick(i) {
        if (i < 0) { askChoice(d); return; }              // an answer is required
        const o = ln.opts[i];
        g.state = 'dialog';
        const ins = [];
        if (o.say !== null) ins.push({ who: 'Sinä', text: o.say || o.label });
        ins.push(...normLines(d.name, o.lines || []));
        const left = ln.opts.filter((_, k) => k !== i);
        // The question itself is not read out again: an empty text opens the menu straight away.
        if (o.ask && left.length) ins.push(Object.assign({}, ln, { text: '', opts: left }));
        if (o.after) o.after();
        d.lines.splice(d.i, 1, ...ins);
        d.shown = 0; d.stall = 0; d.lastStall = 0;
        if (d.i >= d.lines.length) closeDialog();
      },
    });
  }

  // The speaker's name; your own lines have their own colour and narration (who: '') has no name.
  function showWho(who) {
    el.dlgName.textContent = who || '\u00a0';
    el.dialog.classList.toggle('me', who === 'Sinä');
    el.dialog.classList.toggle('narration', !who);
  }

  function openDialog(name, lines, after) {
    g.state = 'dialog';
    // Lines may be plain strings (spoken by `name`) or { who, text }.
    const norm = normLines(name, lines);
    g.dlg = { name, lines: norm, i: 0, shown: 0, after };
    el.dialog.hidden = false;
    showWho(norm[0].who);
    el.dlgText.textContent = '';
  }

  function closeDialog() {
    const after = g.dlg.after;
    g.dlg = null;
    el.dialog.hidden = true;
    g.state = 'play';
    if (after) after();
  }

  function dialogUpdate(dt) {
    const d = g.dlg;
    const line = d.lines[d.i].text;
    if (d.lines[d.i].opts && line === '') { askChoice(d); return; }
    // Very drunk: your own words come out slowly, in fits and starts.
    let rate = 55;
    if (d.lines[d.i].who === 'Sinä' && g.promille > 1.5) {
      const slow = Math.min(1, (g.promille - 1.5) / 1.5);
      d.stall = Math.max(0, (d.stall || 0) - dt);
      const ch = line.charAt(Math.floor(d.shown));
      if (d.stall <= 0 && Math.floor(d.shown) > (d.lastStall || 0) && /[ ,.!?…]/.test(ch) && Math.random() < 0.35 + slow * 0.4) {
        d.stall = 0.25 + slow * 0.7 * Math.random();
        d.lastStall = Math.floor(d.shown);
      }
      rate = d.stall > 0 ? 0 : 55 - slow * 33;
    }
    d.shown = Math.min(line.length, d.shown + dt * rate);
    if (input.consume('act')) {
      if (d.shown < line.length) {
        d.shown = line.length;
      } else if (d.lines[d.i].opts) {
        askChoice(d); return;
      } else {
        d.i++;
        d.shown = 0; d.stall = 0; d.lastStall = 0;
        if (d.i >= d.lines.length) { closeDialog(); return; }
      }
    }
    showWho(d.lines[d.i].who);
    el.dlgText.textContent = d.lines[d.i].text.slice(0, Math.floor(d.shown));
  }

  // ---- Player ------------------------------------------------------------

  // Very drunk: now and then the controls flip for a moment.
  function scramble(dt, p) {
    const pl = g.player;
    if (pl.invertT > 0) { pl.invertT -= dt; return -1; }
    if (p > 1.6) {
      pl.invertCd = (pl.invertCd == null ? 5 : pl.invertCd) - dt;
      if (pl.invertCd <= 0) {
        pl.invertCd = 7 + Math.random() * 7 / p;
        pl.invertT = 0.6 + Math.random() * 0.5;
        g.toast('Suunta hukassa!', 1.2);
      }
    }
    return 1;
  }

  function walk(dt) {
    const pl = g.player, p = g.promille;
    const inp = input.axis();
    const inv = scramble(dt, p);
    let ax = inp.x * inv, ay = inp.y * inv;
    const len = Math.hypot(ax, ay);
    pl.moving = len > 0;
    if (len > 0) {
      ax /= len; ay /= len;
      // Drunk steering: input direction drifts left and right.
      const wob = (Math.sin(g.time * 1.9) + Math.sin(g.time * 3.3 + 1)) * 0.5 * Math.min(p, 3) * 0.55;
      const c = Math.cos(wob), s = Math.sin(wob);
      const nx = ax * c - ay * s;
      ay = ax * s + ay * c;
      ax = nx;
      if (ax > 0.1) pl.face = 1; else if (ax < -0.1) pl.face = -1;
    }

    // Random stumbles when properly drunk.
    if (p > 0.45) {
      pl.stumbleCd -= dt;
      if (pl.stumbleCd <= 0) {
        pl.stumbleCd = 2 + Math.random() * 4 / p;
        pl.stumbleT = 0.35;
        const a = Math.random() * Math.PI * 2;
        pl.sx = Math.cos(a) * (32 + 18 * Math.min(p, 3));
        pl.sy = Math.sin(a) * (32 + 18 * Math.min(p, 3));
        if (Math.random() < 0.4) g.toast('*hik*', 1);
      }
    }
    if (pl.stumbleT > 0) {
      pl.stumbleT -= dt;
      moveCollide(pl, pl.sx * dt, pl.sy * dt, C.playerRadius);
    }

    let speed = input.held('run') ? C.runSpeed : C.walkSpeed;
    speed *= 1 - (g.hangover / 100) * 0.3;
    if (!g.clothes.kengat) speed *= 0.85;                      // barefoot
    if (g.swimming) speed *= 0.65;                             // wading
    if (g.q.tynnyri === 1 && g.q.tynnyriN > 0) speed *= 1 - 0.07 * g.q.tynnyriN;   // carrying barrels
    if (g.wetT > 0) speed *= 0.88;                             // soaked clothes
    const blocked = moveCollide(pl, ax * speed * dt, ay * speed * dt, C.playerRadius);
    if (blocked && !g.flags.dressed && g.scene === 'out' && pl.moving && g.time - (g.nakedMsgT || -9) > 4 &&
        U.pointInRect(pl.x, pl.y, { x: W.harju.x - 14, y: W.harju.y - 14, w: W.harju.w + 28, h: W.harju.h + 28 })) {
      g.nakedMsgT = g.time;
      g.toast(g.clothes.kengat || g.clothes.housut || g.clothes.paita ? 'Vaatteita puuttuu vielä. Metsä ei päästä sinua ulos.' : 'Et lähde alasti. Metsä on liian tiheä. Etsi vaatteet.', 3);
    }
    if (pl.moving) pl.phase += dt * (input.held('run') ? 14 : 9);
  }

  function drive(dt) {
    const pl = g.player, v = pl.vehicle, T = v.type, p = g.promille;
    const inp = input.axis();
    inp.x *= scramble(dt, p);
    const throttle = -inp.y;

    if (throttle > 0) v.speed += T.accel * dt;
    else if (throttle < 0) v.speed -= (v.speed > 0 ? T.brake : T.accel * 0.5) * dt;
    else v.speed -= Math.sign(v.speed) * Math.min(Math.abs(v.speed), T.friction * dt);
    v.speed = U.clamp(v.speed, -T.max * 0.4, T.max);

    // Steering needs forward motion. Drunk drivers wander across the road.
    const grip = Math.min(1, Math.abs(v.speed) / 40) * Math.sign(v.speed);
    const drift = (Math.sin(g.time * 1.3) + Math.sin(g.time * 2.9 + 2)) * 0.5 * Math.min(p, 3) * 0.65;
    v.h += (inp.x * T.turn + drift) * grip * dt;

    const hit = moveCollide(v, Math.cos(v.h) * v.speed * dt, Math.sin(v.h) * v.speed * dt, T.r);
    if (hit) {
      if (Math.abs(v.speed) >= C.crashSpeed) { startCrash(); return; }
      if (Math.abs(v.speed) > 60) {
        g.shake = 5;
        g.stats.bumps++;
        g.hangover = Math.min(100, g.hangover + 3);
        if (g.promille > 0.4) GTK.chase.addHeat(g, 6, 'bump');
        g.toast(U.pick(D.bumpLines), 1.2);
      }
      v.speed *= 0.4;
    }
    pl.x = v.x; pl.y = v.y;
    pl.moving = false;
    if (Math.cos(v.h) > 0.2) pl.face = 1; else if (Math.cos(v.h) < -0.2) pl.face = -1;
  }

  function enterVehicle(v) {
    const pl = g.player;
    pl.vehicle = v;
    pl.x = v.x; pl.y = v.y;
    g.toast(v.type.name + ': ylös/alas kaasu ja jarru, sivulle ohjaus. E poistuu.', 3.2);
  }

  function exitVehicle() {
    const pl = g.player, v = pl.vehicle;
    for (let k = 0; k < 24; k++) {
      const a = v.h + Math.PI / 2 + k * (Math.PI / 12);
      const d = v.type.r + 8;
      const x = v.x + Math.cos(a) * d, y = v.y + Math.sin(a) * d;
      if (!collides(x, y, C.playerRadius)) {
        pl.x = x; pl.y = y; pl.vehicle = null; v.speed = 0;
        return;
      }
    }
    g.toast('Ei ole tilaa nousta pois.');
  }

  // ---- NPCs / pickups ----------------------------------------------------

  function npcUpdate(dt) {
    for (const n of g.npcs) {
      if (n.scene !== g.scene) continue;
      if (n.hitCd > 0) n.hitCd -= dt;
      if (n.stun > 0) n.stun -= dt;
      // Cycling granny: follow the route, slow down near the player, stop while talking.
      if (n.route && !(n.stun > 0) && g.state === 'play') {
        const wp = n.route[n.wp || 0];
        const dx = wp.x - n.x, dy = wp.y - n.y, d = Math.hypot(dx, dy);
        if (d < 4) { if (n.once && (n.wp || 0) >= n.route.length - 1) n.ttl = 0; else n.wp = ((n.wp || 0) + 1) % n.route.length; }
        else {
          const pd = U.dist(g.player.x, g.player.y, n.x, n.y);
          const slow = U.clamp((pd - 18) / 40, 0, 1);
          n.x += (dx / d) * n.speed * slow * dt;
          n.y += (dy / d) * n.speed * slow * dt;
          if (Math.abs(dx) > 1) n.face = dx > 0 ? 1 : -1;
        }
      }
      if (n.bubble) { n.bubble.t -= dt; if (n.bubble.t <= 0) n.bubble = null; }
      if (n.vx || n.vy) {
        moveCollide(n, n.vx * dt, n.vy * dt, 4);
        const k = Math.exp(-4 * dt);
        n.vx *= k; n.vy *= k;
        if (Math.hypot(n.vx, n.vy) < 3) { n.vx = 0; n.vy = 0; }
      }
      // Running people over (very GTA).
      for (const v of g.vehicles) {
        if (Math.abs(v.speed) < 70 || n.hitCd > 0) continue;
        if (U.dist(v.x, v.y, n.x, n.y) < v.type.r + 6) {
          const dir = Math.sign(v.speed);
          n.vx = Math.cos(v.h) * Math.abs(v.speed) * 1.1 * dir;
          n.vy = Math.sin(v.h) * Math.abs(v.speed) * 1.1 * dir;
          n.hitCd = 1.5;
          if (n.route) n.stun = 2.5;
          n.bubble = { text: U.pick(n.route ? D.grannyHitLines : D.hitLines), t: 1.8 };
          g.stats.hits++;
          g.shake = 4;
          GTK.chase.addHeat(g, 40, 'hit');
        }
      }
    }
  }

  function pickupUpdate() {
    const pl = g.player;
    const reach = 11 + (pl.vehicle ? pl.vehicle.type.r : 0);
    for (const p of g.pickups) {
      if (!p.alive || p.scene !== g.scene || !g.pickupVisible(p)) continue;
      if (U.dist(pl.x, pl.y, p.x, p.y) < reach) {
        p.alive = false;
        g.give(p.type);
      }
    }
  }

  function findInteraction() {
    const pl = g.player;
    if (pl.vehicle) return { kind: 'exit', label: 'Poistu: ' + pl.vehicle.type.name };
    if (g.flags.rowing) return GTK.boat ? GTK.boat.interaction(g) : null;
    let best = null, bd = C.interactRange;
    const consider = (d, it) => { if (d < bd) { bd = d; best = it; } };
    for (const n of g.npcs) {
      if (n.scene !== g.scene) continue;
      const d = U.dist(pl.x, pl.y, n.x, n.y) * (C.interactRange / (n.reach || C.interactRange));
      consider(d, { kind: 'npc', npc: n, label: 'Puhu: ' + n.name });
    }
    if (g.scene === 'out') {
      for (const v of g.vehicles) {
        consider(U.dist(pl.x, pl.y, v.x, v.y) - v.type.r + 6, { kind: 'vehicle', v, label: 'Nouse: ' + v.type.name });
      }
      const fs = GTK.fishing && GTK.fishing.spot(g);
      if (fs && !g.fishing) consider(12, { kind: 'fish', spot: fs, label: 'Onki: kalasta' });
      const bt = GTK.boat && GTK.boat.interaction(g);
      if (bt) consider(bt.dist, bt);
      if (g.q.opa === 1 && g.q.eggs > 0) {
        const car = W.car;
        consider(U.dist(pl.x, pl.y, car.x + car.w / 2, car.y + car.h / 2) - 22, { kind: 'car', label: 'Heitä muna autoon (' + g.q.eggs + ')' });
      }
      for (const b of W.buildings) {
        if (!b.enter) continue;
        consider(U.dist(pl.x, pl.y, b.door.x, b.y + b.h), { kind: 'door', b, label: 'Mene sisään: ' + b.name });
      }
    } else {
      for (const pr of W.interiors[g.scene].props) {
        consider(U.dist(pl.x, pl.y, pr.x, pr.y), { kind: 'prop', prop: pr, label: pr.label });
      }
    }
    return best;
  }

  function talk(n) {
    const pl = g.player;
    n.face = pl.x < n.x ? -1 : 1;
    const first = !n.flags.met;
    const res = D.npc[n.talk || n.id](g, n);
    let lines = D.prelude(g, n).concat(res.lines);
    if (GTK.banter) lines = GTK.banter.wrap(g, n, lines, first, res);
    openDialog(n.name, lines, res.after);
  }

  function changeScene(scene, x, y) {
    g.scene = scene;
    g.player.x = x; g.player.y = y;
    g.player.stumbleT = 0;
    g.fade = 0.4;
    g.interact = null;
    updateCamera(1, true);
  }

  function enterBuilding(b) {
    const I = W.interiors[b.enter];
    // The bouncer decides who gets in. Without a pass the door "talks" to him.
    if (b.enter === 'europub' && !g.flags.pubPass) {
      talk(g.npcs.find(n => n.id === 'pokkari'));
      return;
    }
    if (g.smelly && (b.enter === 'europub' || b.enter === 'koira')) {
      openDialog(b.enter === 'europub' ? 'Pokkari' : 'Pirkko', b.enter === 'europub'
        ? ['Seis. Mikä tuo haju on? Onko se Jouhenjoki?', 'Sie haiset joelta. Joelta, joka on haistanu jotain pahempaa. Käy Kirkkolammessa ja tule sitte takasin.']
        : ['Älä astu tänne tuolla hajulla. Pesonenkin sulkisi ovensa.', 'Kirkkolampi on uimaranta järven rannalla. Se on ilmainen. Haju ei ole.']);
      return;
    }
    if (b.enter === 'europub' && !GTK.clock.pubOpen(g)) {
      openDialog('Pokkari', ['Kiinni. Pesonen sulki kello kaksi. Tule aamulla.', 'Ei, älä väittele. Mie oon isompi ku sun väitteet.']);
      return;
    }
    const at = b.enter === 'asunto' ? I.goal : I.spawn;      // the flat's spawn point is the bathtub
    changeScene(b.enter, at.x, at.y);
  }

  function leaveBuilding() {
    if (g.scene === 'asunto' && g.clock < 90) g.flags.fastExit = true;
    if (g.scene === 'asunto' && !g.flags.phone) { g.flags.phone = true; g.toast('Puhelin oli oven vieressä. Otat sen mukaan. [P]', 3.5); }
    const b = W.buildings.find(bb => bb.enter === g.scene) || W.buildings.find(bb => bb.id === 'harjumaja');
    changeScene('out', b.door.x, b.y + b.h + 12);
  }

  function interact() {
    const it = g.interact;
    if (!it) return;
    if (it.kind === 'exit') exitVehicle();
    else if (it.kind === 'car') GTK.sidequests.throwEgg(g);
    else if (it.kind === 'fish') GTK.fishing.start(g, it.spot);
    else if (it.kind === 'boat') GTK.boat.act(g, it);
    else if (it.kind === 'vehicle') enterVehicle(it.v);
    else if (it.kind === 'door') enterBuilding(it.b);
    else if (it.kind === 'prop') {
      const res = D.props[it.prop.id](g);
      openDialog(it.prop.label, res.lines, res.after);
    } else if (it.kind === 'npc') talk(it.npc);
  }

  // ---- Per-frame update --------------------------------------------------

  // ---- Hallucinations and passing out -----------------------------------

  function updateVisions(dt) {
    const pl = g.player, p = g.promille;
    for (const v of g.visions) {
      v.t += dt;
      v.x += v.vx * dt; v.y += v.vy * dt;
      if (U.dist(pl.x, pl.y, v.x, v.y) < 14 && v.t > 1) {
        v.t = v.life;
        g.toast(U.pick(['Se ei ollut oikea ' + visionKinds[v.kind] + '. Tai oli. Ei ollut.', 'Koskit: ' + visionKinds[v.kind] + '. Se sanoi "kiitos".', 'Se oli ' + visionKinds[v.kind] + '. Se haihtui. Se oli vähän loukkaantunut.']), 2.4);
      }
    }
    g.visions = g.visions.filter(v => v.t < v.life);
    if (p > 1.0) {
      g.visionCd -= dt;
      const cap = Math.min(7, 1 + Math.floor((p - 1) * 3));
      if (g.visionCd <= 0 && g.visions.length < cap) {
        g.visionCd = (11 + Math.random() * 9) / Math.pow(Math.min(p, 3.2), 1.6);
        g.spawnVision(U.pick(visionPool(p)));
      }
    }
  }

  function startPassout() {
    const pl = g.player;
    if (g.flags.rowing && GTK.boat) GTK.boat.abandon(g);
    if (pl.vehicle) { pl.vehicle.speed = 0; pl.vehicle = null; }
    if (GTK.extras && !g.dayEnd) {
      if (g.min < 11 * 60) g.flags.earlyPassout = true;
      if (GTK.extras.nearWater() && Math.random() < 0.5) { g.win('jarvi'); return; }
    }
    g.state = 'passout';
    g.passKind = 'passout';
    g.passTotal = 4.5;
    g.passT = g.passTotal;
    g.toast('Sammut.', 4);
  }

  // Hitting something solid at full speed: lights out, and the ambulance
  // takes you to the health centre.
  function startCrash() {
    const pl = g.player;
    if (pl.vehicle) pl.vehicle.speed = 0;      // the wreck stays where it hit
    pl.vehicle = null;
    g.stats.bumps++;
    g.shake = 12;
    g.state = 'passout';
    g.passKind = 'crash';
    g.passTotal = 3.6;
    g.passT = g.passTotal;
    g.toast('KRÄSH!', 3);
  }

  function finishCrash() {
    g.promille *= 0.4;                         // a drip and a nap
    g.hangover = U.clamp(g.hangover - 10, 0, 100);
    g.visions = [];
    g.chasers = []; g.heat = 0; g.heatHits = 0; g.heatDrunkDriving = false;
    g.flags.crashed = (g.flags.crashed || 0) + 1;
    g.min += C.crashMinutes;
    g.state = 'play';
    GTK.wake.run(g, 'terveyskeskus');
  }

  function passoutUpdate(dt) {
    g.passT -= dt;
    g.blackout = U.clamp(Math.min(g.passTotal - g.passT, g.passT) / 0.8, 0, 1);
    if (g.passT <= 0) {
      const pl = g.player;
      g.blackout = 0;
      if (g.passKind === 'crash') { finishCrash(); return; }
      g.promille = 1.4;
      g.hangover = Math.min(100, g.hangover + 25);
      g.visions = [];
      g.chasers = []; g.heat = 0; g.heatHits = 0; g.heatDrunkDriving = false;
      g.state = 'play';
      GTK.wake.run(g);
      GTK.clock.afterWake(g);
    }
  }

  // Wading in Jouhenjoki (dirty, you start to smell) or Kirkkolampi (clean, the smell goes).
  function swimUpdate(dt) {
    g.swimming = null;
    const onBridge = g.scene === 'out' && W.bridges.some(r => U.pointInRect(g.player.x, g.player.y, r));
    const s = g.scene === 'out' && !g.player.vehicle && !onBridge && W.swim.find(r => U.pointInRect(g.player.x, g.player.y, r));
    if (!s) { g.swimT = 0; g.swimApplied = null; return; }
    g.swimming = s;
    g.wetT = Math.max(g.wetT, 45);
    g.swimT += dt;
    if (g.swimT > 1.2 && g.swimApplied !== s.id) {
      g.swimApplied = s.id;
      if (s.dirty) {
        g.toast(g.smelly ? 'Vesi on yhä yhtä ruskeaa. Haisit jo valmiiksi.' : 'Vesi on ruskeaa ja siinä kelluu jotain. Nyt sinäkin haiset.', 4);
        g.smelly = true;
      } else if (g.smelly) {
        g.smelly = false; g.stats.washed = 1;
        g.toast('Peseydyit Kirkkolammessa. Haju lähti, ja lampi muistaa.', 4);
      } else {
        g.hangover = Math.max(0, g.hangover - 10);
        g.toast('Virkistävä uinti. Krapula -10.', 3);
      }
    }
  }

  function playUpdate(dt) {
    g.clock += dt;
    if (g.scene === 'out') { g.lastOut.x = g.player.x; g.lastOut.y = g.player.y; }
    if (g.wetT > 0) g.wetT -= dt;
    if (g.flags.rowing && GTK.boat) GTK.boat.row(g, dt);
    else if (g.player.vehicle) drive(dt); else walk(dt);
    swimUpdate(dt);
    if (GTK.news) GTK.news.update(g, dt);
    if (GTK.blackout) GTK.blackout.update(g);
    if (GTK.map) GTK.map.update();
    if (GTK.boat) GTK.boat.update(g);
    if (g.pendingRead && g.state === 'play') { g.pendingRead = false; if (GTK.news) GTK.news.read(g); }
    if (GTK.clues.showMemories && g.memoryQueue && g.memoryQueue.length && g.state === 'play' && !g.dlg && !g.player.vehicle) {
      const id = g.memoryQueue.shift(), lines = GTK.clues.memoryOf(id);
      if (lines) {
        const blurry = g.promille > 1.8;
        g.flashEnd = g.time + 7;
        openDialog('Muistikuva', blurry
          ? lines.map(l => D.slur(l, g.promille + 0.8)).concat(['(Muisto on sumea. Päiväkirjassa se on silti tallessa.)'])
          : lines);
      }
    }
    if (GTK.schedule) GTK.schedule.update(g, dt);
    if (GTK.sidequests) GTK.sidequests.update(g, dt);
    {
      const tr = g.scene === 'out' && GTK.clock.raining(g) ? 1 : 0, was = g.rainLevel || 0;
      g.rainLevel = was + (tr - was) * Math.min(1, dt * 0.6);
      g.puddle = g.rainLevel > (g.puddle || 0) ? g.rainLevel : Math.max(0, (g.puddle || 0) - dt / 150);
      if (was < 0.3 && g.rainLevel >= 0.3 && tr) g.toast('Alkoi sataa. Sade ei peitä hajua, mutta yrittää.', 3);
    }
    if (GTK.critters) GTK.critters.update(g, dt);
    npcUpdate(dt);
    pickupUpdate();
    GTK.chase.update(g, dt);
    if (GTK.banter) GTK.banter.update(g, dt);
    if (GTK.events) GTK.events.update(g, dt);
    if (GTK.mood) GTK.mood.update(g, dt);
    GTK.clock.update(g, dt);
    if (g.state !== 'play') return;
    if (g.state !== 'play') return;

    g.promille = Math.max(0, g.promille - C.promilleDecayPerSec * dt);
    g.hangover = Math.max(0, g.hangover - C.hangoverDecayPerSec * dt);
    g.stats.maxPromille = Math.max(g.stats.maxPromille, g.promille);

    while (g.crossed < thresholds.length && g.promille >= thresholds[g.crossed].p) {
      g.toast(thresholds[g.crossed].msg, 3.2);
      g.crossed++;
    }
    while (g.crossed > 0 && g.promille < thresholds[g.crossed - 1].p - 0.2) g.crossed--;

    updateVisions(dt);
    if (g.promille >= 2.9 && Math.random() < dt * 0.4) { startPassout(); return; }

    // Kitchen timer
    const f = g.flags;
    if (f.orderedAt != null && !f.pizzaReady && g.clock - f.orderedAt >= C.pizzaWaitSec) {
      f.pizzaReady = true;
      g.toast('Pitsa on valmis! Hae se tiskiltä.', 3.5);
    }

    // Walking into the exit zone leaves the building.
    if (g.scene !== 'out') {
      const ex = W.interiors[g.scene].exit;
      if (U.pointInRect(g.player.x, g.player.y, ex)) {
        if (g.scene === 'asunto' && (!g.flags.dressed || !g.flags.handle)) {
          g.player.y = ex.y - 6;
          if (g.time - (g.nakedMsgT || -9) > 3) {
            g.nakedMsgT = g.time;
            g.toast(!g.flags.dressed ? 'En mene ulos alasti. Naapuri soitti jo kerran poliisille.' : 'Ovi ei aukea: ovenkahva puuttuu. Kuka vie ovenkahvan?', 3.5);
          }
          return;
        }
        leaveBuilding(); return;
      }
    }

    if (input.consume('tab')) {
      g.arrowQuest = !g.arrowQuest;
      g.toast(g.arrowQuest ? 'Nuoli: palvelus' : 'Nuoli: Rami', 1.2);
    }
    if (input.consume('journal') && GTK.journal) { GTK.journal.open(); return; }
    if (input.consume('map') && GTK.map) { GTK.map.open(); return; }
    if (input.consume('menu') && GTK.save) { GTK.save.openMenu(); return; }
    if (input.consume('phone') && GTK.phone) { GTK.phone.open(g); return; }
    if (GTK.fishing && GTK.fishing.update(g, dt)) { g.interact = null; return; }
    g.interact = findInteraction();
    if (input.consume('act')) interact();
  }

  function updateCamera(dt, snap) {
    if (g.scene !== 'out') { g.cam.x = 0; g.cam.y = 0; g.camX = 0; g.camY = 0; return; }
    const pl = g.player, p = g.promille;
    const tx = pl.x - C.viewW / 2, ty = pl.y - C.viewH / 2 - 10;
    const k = snap ? 1 : Math.min(1, dt * 6);
    g.cam.x += (tx - g.cam.x) * k;
    g.cam.y += (ty - g.cam.y) * k;
    let ox = Math.sin(g.time * 1.2) * p * 8, oy = Math.cos(g.time * 0.9) * p * 5;
    if (g.shake > 0) { ox += (Math.random() - 0.5) * g.shake; oy += (Math.random() - 0.5) * g.shake; }
    g.camX = Math.round(U.clamp(g.cam.x + ox, 0, W.w - C.viewW));
    g.camY = Math.round(U.clamp(g.cam.y + oy, 0, W.h - C.viewH));
  }

  // Next quest destination (outdoors), or null.
  function questTarget() {
    const q = g.q;
    const npc = (id) => g.npcs.find(n => n.id === id && n.scene === 'out');
    const at = (text, o) => (o ? { text, x: o.x, y: o.y } : { text: text + ' (poissa, odota aamua)', x: null, y: null });
    const stops = {
      1: ['ilpo', 'Vie paketti Ilpolle (koulu)'],
      2: ['pappi', 'Vie paketti Papille (kirkko)'],
      3: ['raili', 'Vie paketti Railille (stadion)'],
      4: ['matti', 'Vie paketti Matille (Wanha Koira)'],
      5: ['pokkari', 'Vie kasetti Pokkarille (Europub)'],
    };
    const door = (id) => { const b = W.buildings.find(bb => bb.id === id); return { x: b.door.x, y: b.y + b.h }; };
    if (q.paketti >= 1 && q.paketti <= 5) return at(stops[q.paketti][1], npc(stops[q.paketti][0]));
    if (q.rehtori === 1) return at('Pyyhi liitutaulu koulussa', door('koulu'));
    if (q.rehtori === 2) return at('Kerro Ijäkselle (koulu)', door('koulu'));
    if (q.kello === 1) return at('Soita kirkonkelloa (kirkko)', door('kirkko'));
    if (q.kello === 2) return at('Kerro Papille (kirkko)', npc('pappi'));
    if (q.velka === 1) return at('Peri velka Matilta (Wanha Koira)', npc('matti'));
    if (q.velka === 2) return at('Vie kolikot Pirkolle (Wanha Koira)', door('koira'));
    if (q.kissa === 1) return at('Etsi Mauri-kissa stadionin pohjoispuolelta', g.pickups.find(p => p.type === 'kissa'));
    if (q.kissa === 2) return at('Vie Mauri Railille (stadion)', npc('raili'));
    if (q.kalja === 1) {
      const n = g.stats.drinks - q.kaljaBase;
      return n >= 2 ? at('Palaa Matin luo (Wanha Koira)', npc('matti'))
                    : { text: 'Juo oluita Matin kanssa (' + n + '/2)', x: null };
    }
    return GTK.sidequests ? GTK.sidequests.objective(g, at, npc, door) : null;
  }

  function objective() {
    const f = g.flags;
    if (g.scene === 'asunto' && f.dressed && !f.handle) {
      const fr = W.interiors.asunto.props.find(p => p.id === 'jaakaappi');
      return { text: 'Ovenkahva puuttuu. Missä se voi olla?', target: { x: fr.x, y: fr.y }, hint: '' };
    }
    if (!f.dressed) {
      const have = ['kengat', 'housut', 'paita'].filter(k => g.clothes[k]).length;
      const miss = g.pickups.find(p => p.alive && !g.clothes[p.type] && ['kengat', 'housut', 'paita'].indexOf(p.type) >= 0 && p.scene === g.scene);
      const target = miss ? { x: miss.x, y: miss.y } : null;
      if (g.scene === 'out') return { text: 'Etsi vaatteet (' + have + '/3): kengät, housut, paita' + (g.clothes.paita ? '' : ' (paita majalla)'), target: g.clothes.paita ? target : W.buildings.find(b => b.id === 'harjumaja') && { x: 105, y: 712 } };
      return { text: 'Etsi vaatteet (' + have + '/3)', target };
    }
    const lead = GTK.clues.nextLead(g);
    const hint = (lead || g.clues && GTK.clues.knowsRami(g)) ? (g.arrowQuest ? '[Tab] Rami' : '[Tab] tehtävä') : '';
    if (g.scene === 'out') {
      const qt = questTarget();
      if (qt && g.arrowQuest) return { text: qt.text, target: qt.x == null ? null : { x: qt.x, y: qt.y }, hint: '[Tab] Rami' };
      const kt = ramiObjective(lead);
      if (kt) return Object.assign(kt, { hint: qt ? '[Tab] tehtävä' : '' });
      if (qt) return { text: qt.text, target: qt.x == null ? null : { x: qt.x, y: qt.y }, hint: '' };
      return { text: 'Kysy kyläläisiltä Ramista', target: null, hint: '' };
    }
    const I = W.interiors[g.scene], q = g.q;
    const npc = (id) => g.npcs.find(n => n.id === id && n.scene === g.scene);
    const prop = (id) => I.props.find(pr => pr.id === id);
    let t = null, text = 'Ulos: alareunan ovi';
    if (g.scene === 'koulu') {
      if (q.rehtori === 1) { t = prop('taulu'); text = 'Pyyhi liitutaulu'; }
      else if (q.rehtori === 0 || q.rehtori === 2) { t = npc('ijas'); text = 'Puhu Ijäkselle'; }
    } else if (g.scene === 'kirkko') {
      if (q.kello === 1) { t = prop('kello'); text = 'Vedä kellonnuorasta'; }
    } else if (g.scene === 'koira') {
      if (q.velka === 0 || q.velka === 2) { t = npc('pirkko'); text = 'Puhu Pirkolle'; }
    } else if (g.scene === 'europub') {
      const f = g.flags;
      if (f.pizzaReady) { t = npc('pesonen'); text = 'Hae pitsa Pesoselta'; }
      else if (f.orderedAt != null) return { text: 'Pitsa uunissa. Juo, pelaa, odota', target: null, hint: '' };
    }
    if (t && (g.arrowQuest || !lead)) return { text, target: { x: t.x, y: t.y }, hint };
    const kt = ramiObjective(lead);
    if (kt) return Object.assign(kt, { hint });
    return { text, target: t ? { x: t.x, y: t.y } : { x: I.exit.x + 20, y: I.exit.y }, hint };
  }

  // Where to point the arrow for the search for Rami (null if nothing to say).
  function ramiObjective(lead) {
    if (GTK.clues.knowsRami(g)) {
      const o = GTK.finale && GTK.finale.target ? GTK.finale.target(g) : null;
      if (!o) return null;
      return { text: o.text, target: g.scene === 'out' ? o.target : null };
    }
    if (!lead) return null;
    const npc = lead.prop
      ? (W.interiors[lead.scene].props.find(p => p.id === lead.prop))
      : g.npcs.find(n => n.id === lead.npc && n.scene === lead.scene);
    let target = null;
    if (npc) {
      if (g.scene === lead.scene) target = { x: npc.x, y: npc.y };
      else if (g.scene === 'out') {
        const b = W.buildings.find(bb => bb.enter === lead.scene);
        target = b ? { x: b.door.x, y: b.y + b.h } : null;
      } else {
        const I2 = W.interiors[g.scene];
        target = { x: I2.exit.x + 20, y: I2.exit.y };
      }
    }
    let ltext = lead.text;
    if (!npc && !lead.prop && GTK.schedule && GTK.schedule.isAway(g, lead.npc)) ltext += ' (poissa yöllä, odota aamua)';
    return { text: ltext, target };
  }

  function updateHud(dt) {
    document.body.classList.toggle('indoor', g.scene !== 'out');
    if (GTK.touch) GTK.touch.sync(g.state);
    GTK.night.sync(g);
    el.barHang.style.width = g.hangover.toFixed(1) + '%';
    el.barProm.style.width = Math.min(100, (g.promille / C.maxPromille) * 100).toFixed(1) + '%';
    el.valProm.textContent = g.promille.toFixed(2) + ' ‰';
    el.valProm.classList.toggle('danger', g.promille > C.refuseAbovePromille);
    el.valProm.classList.toggle('golden', !!GTK.mood && GTK.mood.golden(g));
    el.valClock.textContent = GTK.clock.hhmm(g);
    el.valClues.textContent = GTK.clues.count(g) + '/' + GTK.clues.total;
    {
      const rd = $('radio');
      if (rd) { const on = !!g.radioMsg && g.state === 'play'; rd.hidden = !on; if (on) $('radioText').textContent = g.radioMsg; }
    }
    const police = g.chasers.some(c => c.kind === 'poliisi');
    const janitor = g.chasers.some(c => c.kind === 'ilpo');
    const stars = police ? (g.heat >= 60 ? '★★' : '★') : (g.heat >= 30 ? '★' : '');
    el.wanted.hidden = !(stars || janitor);
    el.wantedLabel.textContent = janitor && !police ? 'ILPO JAHTAA' : 'POLIISI';
    el.stars.textContent = janitor && !police ? '🧹' : stars;

    const obj = objective();
    el.arrow.hidden = !obj.target;
    if (obj.target) {
      const dx = obj.target.x - g.player.x, dy = obj.target.y - g.player.y;
      el.arrow.style.transform = 'rotate(' + Math.atan2(dy, dx) + 'rad)';
      el.goalText.textContent = obj.text + ' · ' + Math.round(Math.hypot(dx, dy) / 4) + ' m' + (obj.hint ? '  ' + obj.hint : '');
    } else {
      el.goalText.textContent = obj.text + (obj.hint ? '  ' + obj.hint : '');
    }

    el.prompt.textContent = (g.state === 'play' && g.interact) ? '[E] ' + g.interact.label : '';
    if (g.toastT > 0) {
      g.toastT -= dt;
      if (g.toastT <= 0) el.toast.classList.remove('on');
    }
  }

  function update(dt) {
    g.time += dt;
    if (g.wake > 0) g.wake = Math.max(0, g.wake - dt);
    if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 12);
    if (g.fade > 0) g.fade = Math.max(0, g.fade - dt);

    if (g.state === 'title') {
      if (input.consume('act')) start();
    } else if (g.state === 'play') {
      playUpdate(dt);
    } else if (g.state === 'dialog') {
      dialogUpdate(dt);
      npcUpdate(dt);
    } else if (g.state === 'night') {
      npcUpdate(dt);
      GTK.night.update(g, dt);
    } else if (g.state === 'darts') {
      GTK.darts.update(g, dt);
    } else if (g.state === 'journal') {
      GTK.journal.update(dt);
    } else if (g.state === 'menu') {
      GTK.journal.menuUpdate();
    } else if (g.state === 'passout') {
      passoutUpdate(dt);
    } else if (g.state === 'ending') {
      if (input.consume('act')) init();
    }
    updateCamera(dt);
    updateHud(dt);
  }

  function draw() {
    // render.js reads g.cam; hand it the shaken/swayed integer camera.
    const real = g.cam;
    g.cam = { x: g.camX, y: g.camY };
    GTK.render.drawScene(ctx, g);
    g.cam = real;
    GTK.effects.apply(sctx, scene, g);
  }

  let last = 0;
  function frame(ts) {
    const dt = Math.min(0.05, (ts - last) / 1000 || 0);
    last = ts;
    update(dt);
    if (GTK.audio) GTK.audio.update(g, dt);
    if (GTK.save) GTK.save.update(dt);
    if (GTK.extras) GTK.extras.update(dt);
    draw();
    input.endFrame();
    requestAnimationFrame(frame);
  }

  function boot() {
    GTK.render.bake(W);
    init();
    requestAnimationFrame(frame);
  }

  boot();
  return { state: g };
})();
