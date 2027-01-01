'use strict';
// Collision grid, touch controls and save/continue. Run: node tests/mobile.js
const h = require('./harness')();
const { g, W, GTK, els, step, press, talkAll, check } = h;
const U = GTK.util;

step(3); press('KeyE'); step(2); talkAll();

// ---- collision grid must agree with brute force ----
function brute(S, x, y, r) {
  if (x < r || y < r || x > S.w - r || y > S.h - r) return true;
  for (const s of S.solids) if (U.hitRect(x, y, r, s)) return true;
  if (S === W && !g.flags.dressed && U.hitRect(x, y, r, W.gate)) return true;
  return false;
}
let bad = 0, n = 0;
for (const id of ['out'].concat(Object.keys(W.interiors))) {
  g.scene = id; const S = id === 'out' ? W : W.interiors[id];
  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * S.w, y = Math.random() * S.h, r = 3 + Math.random() * 14;
    n++; if (g.collides(x, y, r) !== brute(S, x, y, r)) bad++;
  }
}
check('collision grid equals brute force (' + n + ' samples)', bad === 0, bad + ' mismatches');
g.scene = 'out';
let t0 = Date.now(); for (let i = 0; i < 200000; i++) g.collides(Math.random() * W.w, Math.random() * W.h, 5);
check('200k collision queries are fast', Date.now() - t0 < 1500, (Date.now() - t0) + ' ms');

// ---- touch stick ----
GTK.touch.enable();
check('touch mode enabled', GTK.touch.isOn());
els.stickZone.fire('pointerdown', { pointerId: 1, clientX: 100, clientY: 200 });
els.stickZone.fire('pointermove', { pointerId: 1, clientX: 160, clientY: 200 });
check('stick right holds "right"', GTK.input.held('right') && !GTK.input.held('left'));
els.stickZone.fire('pointermove', { pointerId: 1, clientX: 100, clientY: 140 });
check('stick up holds "up" only', GTK.input.held('up') && !GTK.input.held('right'));
els.stickZone.fire('pointermove', { pointerId: 2, clientX: 100, clientY: 300 });
check('other pointers are ignored', GTK.input.held('up') && !GTK.input.held('down'));
check('short drag does not run', !GTK.input.held('run'));
els.stickZone.fire('pointermove', { pointerId: 1, clientX: 100, clientY: 20 });
check('dragging far past the ring runs', GTK.input.held('run') && GTK.input.held('up'));
els.stickZone.fire('pointermove', { pointerId: 1, clientX: 100, clientY: 155 });
check('easing back to the ring walks again', !GTK.input.held('run'));
els.stickZone.fire('pointermove', { pointerId: 1, clientX: 100, clientY: 20 });
els.stickZone.fire('pointerup', { pointerId: 1 });
check('releasing the stick stops running', !GTK.input.held('run'));
check('release lets go of all directions', !['up', 'down', 'left', 'right'].some((a) => GTK.input.held(a)));
// Moving the player with the stick
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; Object.assign(g.player, W.spots.road); g.promille = 0; g.hangover = 0;
els.stickZone.fire('pointerdown', { pointerId: 1, clientX: 100, clientY: 200 });
els.stickZone.fire('pointermove', { pointerId: 1, clientX: 160, clientY: 200 });
const x0 = g.player.x; step(30);
check('player walks with the virtual stick', g.player.x > x0 + 10, g.player.x - x0);
els.stickZone.fire('pointerup', { pointerId: 1 });
// The ☰ button: opens the list, an item acts, then the same button closes the page
const item = (act) => els.tmenu.fire('pointerdown', { target: { closest: () => ({ dataset: { a: act } }) } });
g.state = 'play'; els.tmore.fire('pointerdown', {});
check('☰ opens the button list', GTK.touch.isMenuOpen() && els.tmenu.hidden === false);
item('journal'); step(2);
check('journal opens from the list, list closes', g.state === 'journal' && !GTK.touch.isMenuOpen());
els.tmore.fire('pointerdown', {}); step(2);
check('the same button closes the page', g.state === 'play' && !GTK.touch.isMenuOpen());
els.tmore.fire('pointerdown', {}); item('menu'); step(2); check('pause menu opens from the list', g.state === 'menu');
els.tmore.fire('pointerdown', {}); step(2); check('and closes', g.state === 'play');
els.tmore.fire('pointerdown', {}); els.stickZone.fire('pointerdown', { pointerId: 1, clientX: 100, clientY: 200 });
check('moving closes the list', !GTK.touch.isMenuOpen()); els.stickZone.fire('pointerup', { pointerId: 1 });
// The button is hidden when it has nothing to do
g.state = 'play'; step(1); check('☰ is shown in play', els.tmore.hidden === false);
g.openDialog('Test', ['a', { text: 'b', opts: [{ label: 'x', lines: [] }, { label: 'y', lines: [] }] }]); step(2);
check('☰ is hidden during dialogue', els.tmore.hidden === true);
step(90); press('KeyE'); step(90); press('KeyE'); step(2);
check('and during its questions', g.state === 'menu' && els.tmore.hidden === true, g.state);
talkAll(); g.state = 'play'; step(1); check('and comes back afterwards', els.tmore.hidden === false);
g.openMenu({ title: 't', options: [{ label: 'a' }], onPick() {} }); step(1);
check('✕ is shown in an ordinary menu', els.tmore.hidden === false); press('Escape'); step(2); g.state = 'play';
// Tapping the dialogue box advances
g.openDialog('Test', ['a', 'b']); step(90);
els.dialog.fire('pointerdown', {}); step(2);
check('tap on dialogue advances it', g.dlg && g.dlg.i === 1, g.dlg && g.dlg.i);
els.dialog.fire('pointerdown', {}); step(90); els.dialog.fire('pointerdown', {}); step(2);
talkAll();

// ---- save / continue ----
GTK.save.clear();
check('no save at start', !GTK.save.has());
g.state = 'play'; g.scene = 'europub'; g.promille = 1.1; g.q.kissa = 2; g.flags.pubPass = true; g.flags.dressed = true;
g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.player.x = 200; g.player.y = 150;
const cat = g.pickups.find((p) => p.type === 'kissa'); if (cat) cat.alive = false;
const bottles = g.pickups.filter((p) => p.type === 'olut'); bottles[0].alive = false;
g.npcs[0].flags.testFlag = 7;
check('autosave works while playing', GTK.save.save() && GTK.save.has());
g.state = 'dialog'; const before = JSON.stringify(GTK.save.snapshot());
check('no save during a dialogue', GTK.save.save() === false);
g.state = 'play';
// Wreck the state, then load
g.q.kissa = 0; g.scene = 'out'; g.flags = {}; g.player.x = 1; g.npcs[0].flags = {}; bottles[0].alive = true;
check('load succeeds', GTK.save.load());
check('quest, scene, flags restored', g.q.kissa === 2 && g.scene === 'europub' && g.flags.pubPass && g.flags.dressed);
check('position restored', Math.abs(g.player.x - 200) < 1e-6 && Math.abs(g.player.y - 150) < 1e-6);
check('picked up items stay gone', g.pickups.filter((p) => p.type === 'olut')[0].alive === false);
check('npc flags restored', g.npcs[0].flags.testFlag === 7);
check('state is play after load', g.state === 'play');
step(30); check('game runs after load', g.state === 'play');
// Vehicle in save
g.scene = 'out'; g.player.vehicle = g.vehicles[0]; g.vehicles[0].x = 500; g.vehicles[0].y = 600; GTK.save.save(); g.player.vehicle = null;
GTK.save.load(); check('driving a vehicle is restored', g.player.vehicle === g.vehicles[0]);
g.player.vehicle = null;
// Corrupt save does not crash
h.sandbox.localStorage.setItem('gtk.save.v1', '{oops'); check('corrupt save is rejected', GTK.save.load() === false);
GTK.save.clear();
h.done();
