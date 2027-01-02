'use strict';
// Core smoke test: runs the whole game loop headlessly. Run: node tests/smoke.js
const h = require('./harness')();
const { g, W, GTK, step, press, key, visit, talkAll, npc, check } = h;

// ---- start: naked in the bathroom of Rami's flat ----
step(3); press('KeyE'); step(2); talkAll();
check('game starts in play state', g.state === 'play');
check('player starts naked in the flat', g.scene === 'asunto' && !g.flags.dressed && !g.clothes.paita);
const ex = W.interiors.asunto.exit;
const tryExit = () => { g.player.x = ex.x + 18; g.player.y = ex.y + 3; step(3); };
tryExit();
check('cannot leave the flat naked', g.scene === 'asunto', g.scene);

// ---- clothes ----
const pk = (t, sc) => g.pickups.find((p) => p.type === t && (sc ? p.scene === sc : true));
for (const t of ['kengat', 'housut', 'paita']) { const p = pk(t, 'asunto'); check(t + ' is in the flat and reachable', p && !g.collides(p.x, p.y, 6)); g.player.x = p.x; g.player.y = p.y; step(3); }
check('dressed after finding all three', g.flags.dressed);
tryExit();
check('cannot leave without the door handle', g.scene === 'asunto', g.scene);
const fr = W.interiors.asunto.props.find((p) => p.id === 'jaakaappi');
g.player.x = fr.x; g.player.y = fr.y; step(3); press('KeyE'); step(2); talkAll();
check('the handle is in the fridge', g.flags.handle);
tryExit();
check('left the flat', g.scene === 'out', g.scene);

// ---- package chain ----
visit('reijo'); check('Reijo starts package chain', g.q.paketti === 1);
visit('ilpo'); visit('pappi'); visit('raili'); visit('matti');
check('package reached Pokkari step', g.q.paketti === 5, g.q.paketti);
visit('pokkari');
check('Pokkari twist: pass + secret', g.q.paketti === 6 && g.flags.pubPass && g.flags.knowsSecret);

// ---- side quests ----
visit('raili'); check('Raili offers cat', g.q.kissa === 1);
const cat = g.pickups.find((p) => p.type === 'kissa'); check('cat visible during quest', g.pickupVisible(cat));
g.player.x = cat.x; g.player.y = cat.y; step(3); check('cat picked up', g.q.kissa === 2);
visit('raili'); check('cat quest done', g.q.kissa === 3, g.q.kissa);

// ---- interiors: enter and leave each ----
for (const b of W.buildings.filter((b) => b.enter)) {
  g.flags.pubPass = true; g.scene = 'out'; g.state = 'play';
  g.player.x = b.door.x; g.player.y = b.y + b.h + 4; step(2); press('KeyE'); step(5);
  check('enter ' + b.enter, g.scene === b.enter);
  const I = W.interiors[b.enter];
  check(b.enter + ': spawn/npcs/pickups not in walls',
    !I.solids.some((s) => GTK.util.hitRect(I.spawn.x, I.spawn.y, 4, s)) &&
    !I.npcs.some((n) => I.solids.some((s) => GTK.util.hitRect(n.x, n.y, 4, s))) &&
    !I.pickups.some((p) => I.solids.some((s) => GTK.util.hitRect(p.x, p.y, 3, s))));
  g.player.x = I.exit.x + I.exit.w / 2; g.player.y = I.exit.y + 4; step(3);
  check('leave ' + b.enter, g.scene === 'out');
}

// ---- school / church / pub-debt quests ----
const koti = W.buildings.find((b) => b.enter === 'asunto');
g.scene = 'asunto'; g.state = 'play'; g.flags.dressed = true; g.flags.handle = true; g.player.x = ex.x + ex.w / 2; g.player.y = ex.y + 3; step(3);
check('the flat opens to its own yard', g.scene === 'out' && Math.abs(g.player.x - koti.door.x) < 5 && g.interact && g.interact.b === koti, g.interact && g.interact.label);
press('KeyE'); step(2); check('and its door leads back into the flat, by the door', g.scene === 'asunto' && !g.collides(g.player.x, g.player.y, 5) && g.player.y > 180, g.scene); g.scene = 'out';
const koulu = W.buildings.find((b) => b.id === 'koulu');
g.player.x = koulu.door.x; g.player.y = koulu.y + koulu.h + 4; step(2); press('KeyE'); step(4);
const ij = npc('ijas', 'koulu'); g.player.x = ij.x; g.player.y = ij.y + 10; step(2); press('KeyE'); step(2); talkAll();
check('Ijas offers board quest', g.q.rehtori === 1);
g.player.x = 240; g.player.y = 62; step(2); press('KeyE'); step(2); talkAll();
check('board wiped', g.q.rehtori === 2);
g.player.x = ij.x; g.player.y = ij.y + 10; step(2); press('KeyE'); step(2); talkAll();
check('Ijas closes the board quest', g.q.rehtori === 3, g.q.rehtori);
g.scene = 'out';

// ---- pub: order, wait, win ----
g.flags.pubPass = true; g.q.tynnyri = 2;
const pub = W.buildings.find((b) => b.id === 'europub');
g.player.x = pub.door.x; g.player.y = pub.y + pub.h + 4; step(2); press('KeyE'); step(5);
g.player.x = 150; g.player.y = 96; step(2); press('KeyE'); step(2); talkAll();
check('Pesonen opens a menu', g.state === 'menu', g.state);
press('KeyS'); step(2); press('KeyS'); step(2); press('KeyE'); step(2); talkAll();
check('pizza ordered', g.flags.orderedAt != null);
step(60 * (GTK.config.pizzaWaitSec + 1)); check('pizza ready after wait', g.flags.pizzaReady);
press('KeyE'); step(2); talkAll(); check('game won', g.state === 'ending');

// ---- replay resets state ----
press('KeyE'); step(3);
check('replay resets to title', g.state === 'title' && g.scene === 'asunto' && g.q.paketti === 0 && !g.flags.dressed);

// ---- drunk systems don't crash ----
g.state = 'play'; g.promille = 2.4; g.visionCd = 0; step(20);
check('visions appear when very drunk', g.visions.length > 0);
g.promille = 3.3; for (let i = 0; i < 900 && g.state !== 'passout'; i++) step(1);
check('passes out at very high promille', g.state === 'passout');
step(60 * 6); talkAll();
check('wakes up with reduced promille', g.promille < 2 && g.state === 'play', g.promille.toFixed(2));

// ---- an old save may have been made where a house stands now ----
g.scene = 'out'; g.state = 'play'; g.player.vehicle = null; g.player.x = koti.x + 50; g.player.y = koti.y + 30;
g.vehicles[0].x = koti.x + 20; g.vehicles[0].y = koti.y + 20;
GTK.save.save(); GTK.save.load();
check('loading moves the player out of the walls', !g.collides(g.player.x, g.player.y, 5), g.player.x + ',' + g.player.y);
check('and the vehicle too', !g.collides(g.vehicles[0].x, g.vehicles[0].y, g.vehicles[0].type.r), g.vehicles[0].x + ',' + g.vehicles[0].y);
// ---- a save from the old village (version 1) keeps the story and starts at the changing room ----
g.state = 'play'; g.scene = 'out'; g.player.vehicle = null; g.q.rehtori = 3; GTK.save.save();
const old = JSON.parse(h.sandbox.localStorage.getItem('gtk.save.v1')); old.v = 1; old.scene = 'harjumaja'; old.player.x = 60; old.player.y = 100;
h.sandbox.localStorage.setItem('gtk.save.v1', JSON.stringify(old)); g.q.rehtori = 0;
check('an old save opens in the new village', GTK.save.load() && g.scene === 'out' && g.player.x === W.start.x && g.q.rehtori === 3, g.scene);
h.done();
