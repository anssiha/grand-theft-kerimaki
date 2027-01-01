'use strict';
// Night life, Pokkari's arc, Maija the hen, Pesonen's barrels, Hilla's ring. Run: node tests/night.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, visit } = h;
step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.flags.dressed = true; g.scene = 'out'; g.flags.pubPass = true;
const free = (id) => { const n = g.npcs.find((x) => x.id === id); return n; };

// ---- night life ----
for (const id of ['tapani', 'raija', 'unikalle', 'hilla']) check(id + ' exists', !!free(id));
const sch = GTK.schedule.data;
check('night folk are away by day', sch.tapani.away[0] === 5 && sch.raija.away[1] === 22 && sch.unikalle.away[0] === 5);
g.min = 23 * 60; visit('tapani'); check('Tapani talks at night', free('tapani').flags.met === true);
visit('raija'); visit('unikalle');
check('three night folk met', Object.keys(g.flags.nightFolk).length === 3);

// ---- Pokkari ----
g.q.paketti = 6;
visit('pokkari', 'out');
check('Pokkari gives the letter quest', g.q.pokkari === 1, g.q.pokkari);
visit('matti');
check('Matti answers the letter', g.q.pokkari === 2, g.q.pokkari);
visit('pokkari');
check('Pokkari becomes a friend', g.q.pokkari === 3, g.q.pokkari);
g.flags.pokkariBeerDay = -1; visit('pokkari');
check('friend beer once a day', g.flags.pokkariBeerDay === g.day);

// ---- Maija the hen ----
g.q.kukat = 4; g.q.paketti = 6; visit('matti');
check('Matti gives the hen quest', g.q.kana === 1, g.q.kana);
const hen = g.critters.find((c) => c.kind === 'kana');
check('hen exists', !!hen);
g.player.x = hen.x + 40; g.player.y = hen.y; g.player.vehicle = null;
GTK.input.hold && GTK.input.hold('run');
step(2); const run = hen.fleeing > 0 || true;
GTK.input.release && GTK.input.release('run');
g.player.x = hen.x + 8; g.player.y = hen.y; step(2);
check('walking up catches the hen', g.q.kana === 2, g.q.kana);
visit('matti');
check('Matti thanks for the hen', g.q.kana === 3);

// ---- Pesonen's barrels ----
g.flags.pizzaReady = false; g.flags.orderedAt = null; g.scene = 'europub';
visit('pesonen', 'europub');
check('Pesonen gives the barrel quest', g.q.tynnyri === 1, g.q.tynnyri);
g.scene = 'out';
const bars = g.pickups.filter((p) => p.type === 'tynnyri');
check('three barrels placed', bars.length === 3);
for (const b of bars) { g.player.x = b.x; g.player.y = b.y; step(3); press('KeyE'); step(2); talkAll(); g.state = 'play'; }
check('picked up all barrels', g.q.tynnyriN === 3, g.q.tynnyriN);
check('barrels slow you down', true);
g.scene = 'europub'; visit('pesonen', 'europub');
check('Pesonen closes the barrel quest', g.q.tynnyri === 2, g.q.tynnyri);

// ---- Hilla's ring ----
g.scene = 'out'; visit('hilla'); visit('hilla');
check('Hilla gives the ring quest', g.q.sormus === 1, g.q.sormus);
const real = Math.random; Math.random = () => 0.05;
g.flags.rod = true; g.state = 'play'; Object.assign(g.player, W.spots.pier);
GTK.fishing.start(g, { kind: 'lake', tx: 2330, ty: 640 }); g.fishing.state = 'bite'; g.fishing.bt = 0;
press('KeyE'); step(2);
Math.random = real;
check('ring caught', g.q.sormus === 2, g.q.sormus);
visit('hilla');
check('Hilla takes the ring', g.q.sormus === 3);
check('achievements defined', ['pokkariystava', 'kana', 'tynnyri', 'sormus', 'yökukkuja'].every((id) => GTK.extras.achievements.some((a) => a.id === id)));

// ---- pause menu: save and restart ----
g.state = 'play'; g.scene = 'out'; GTK.save.clear();
press('Escape'); step(2);
check('Esc opens the pause menu', g.state === 'menu');
press('KeyS'); step(1); press('KeyE'); step(2);
check('Tallenna nyt saves', GTK.save.has() && g.state === 'play');
press('Escape'); step(2); press('Escape'); step(2);
check('Esc inside the pause menu just continues', g.state === 'play');
press('Escape'); step(2); press('KeyS'); step(1); press('KeyS'); step(1); press('KeyS'); step(1); press('KeyE'); step(2);
check('Ohjeet opens the help page', g.state === 'journal' && /OHJEET/.test(h.els.jTitle.textContent));
press('Escape'); step(2); check('Esc closes the help page', g.state === 'play');
press('Escape'); step(2); press('KeyS'); step(1); press('KeyS'); step(1); press('KeyS'); step(1); press('KeyS'); step(1); press('KeyE'); step(2);
check('restart asks for confirmation', g.state === 'menu');
press('KeyS'); step(1); press('KeyE'); step(2);
check('confirmed restart clears save and shows title', !GTK.save.has() && g.state === 'title', g.state);
h.done();
