'use strict';
// Core smoke test: runs the whole game loop headlessly. Run: node tests/smoke.js
const h = require('./harness')();
const { g, W, GTK, step, press, key, visit, talkAll, npc, check } = h;
const price = GTK.config.pizzaPrice;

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
Object.assign(g.player, W.spots.harjuGate); key('KeyD', true); step(120); key('KeyD', false);
check('east gate open when dressed', g.player.x > W.gate.x + 20, g.player.x | 0);

// ---- package chain ----
let m = g.money;
visit('reijo'); check('Reijo starts package chain', g.q.paketti === 1);
visit('ilpo'); visit('pappi'); visit('raili'); visit('matti');
check('package reached Pokkari step', g.q.paketti === 5, g.q.paketti);
visit('pokkari');
check('Pokkari twist: pass + secret', g.q.paketti === 6 && g.flags.pubPass && g.flags.knowsSecret);
const chainTotal = GTK.R.ilpo + GTK.R.pappi + GTK.R.raili + GTK.R.matti;
check('chain pays exactly the configured rewards', g.money - m === chainTotal, (g.money - m) + ' vs ' + chainTotal);

// ---- economy balance ----
const favours = GTK.R.ilpo + GTK.R.pappi + GTK.R.raili + GTK.R.matti + GTK.R.pokkari + GTK.R.kissa + GTK.R.kalja + GTK.R.rehtori + GTK.R.kello + GTK.R.velka;
const bottles = Math.floor(g.pickups.filter((p) => p.type === 'pullo').length / GTK.config.bottlesPerEuro);
const total = GTK.config.startMoney + favours + bottles;
check('money available covers the entry fee and a few drinks', total >= GTK.config.pubEntry + 2 * GTK.config.shotPrice + 8, total);
check('20-30 bottles lie around the village', g.pickups.filter((p) => p.type === 'pullo' && p.scene === 'out').length >= 20 && g.pickups.filter((p) => p.type === 'pullo' && p.scene === 'out').length <= 30);

// ---- side quests ----
visit('raili'); check('Raili offers cat', g.q.kissa === 1);
const cat = g.pickups.find((p) => p.type === 'kissa'); check('cat visible during quest', g.pickupVisible(cat));
g.player.x = cat.x; g.player.y = cat.y; step(3); check('cat picked up', g.q.kissa === 2);
m = g.money; visit('raili'); check('cat reward', g.money - m === GTK.R.kissa);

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
  g.player.x = 240; g.player.y = 256; step(3);
  check('leave ' + b.enter, g.scene === 'out');
}

// ---- school / church / pub-debt quests ----
const koulu = W.buildings.find((b) => b.id === 'koulu');
g.player.x = koulu.door.x; g.player.y = koulu.y + koulu.h + 4; step(2); press('KeyE'); step(4);
const ij = npc('ijas', 'koulu'); g.player.x = ij.x; g.player.y = ij.y + 10; step(2); press('KeyE'); step(2); talkAll();
check('Ijas offers board quest', g.q.rehtori === 1);
g.player.x = 240; g.player.y = 62; step(2); press('KeyE'); step(2); talkAll();
check('board wiped', g.q.rehtori === 2);
g.player.x = ij.x; g.player.y = ij.y + 10; step(2); m = g.money; press('KeyE'); step(2); talkAll();
check('Ijas pays', g.q.rehtori === 3 && g.money - m === GTK.R.rehtori);
g.scene = 'out';

// ---- pub: order, wait, win ----
g.money = price + 10; g.flags.pubPass = true; g.q.tynnyri = 2;
const pub = W.buildings.find((b) => b.id === 'europub');
g.player.x = pub.door.x; g.player.y = pub.y + pub.h + 4; step(2); press('KeyE'); step(5);
g.player.x = 150; g.player.y = 96; step(2); press('KeyE'); step(2); talkAll();
check('Pesonen opens a menu', g.state === 'menu', g.state);
press('KeyS'); step(2); press('KeyS'); step(2); press('KeyE'); step(2); talkAll();
check('pizza ordered and paid', g.flags.orderedAt != null && g.money === 10, g.money);
step(60 * (GTK.config.pizzaWaitSec + 1)); check('pizza ready after wait', g.flags.pizzaReady);
press('KeyE'); step(2); talkAll(); check('game won', g.state === 'ending');

// ---- replay resets state ----
press('KeyE'); step(3);
check('replay resets to title', g.state === 'title' && g.scene === 'asunto' && g.q.paketti === 0 && !g.flags.dressed);

// ---- drunk systems don't crash ----
g.state = 'play'; g.promille = 2.4; g.visionCd = 0; step(20);
check('visions appear when very drunk', g.visions.length > 0);
g.promille = 3.3; g.money = 10; for (let i = 0; i < 900 && g.state !== 'passout'; i++) step(1);
check('passes out at very high promille', g.state === 'passout');
step(60 * 6); talkAll();
check('wakes up with reduced promille', g.promille < 2 && g.state === 'play', g.promille.toFixed(2));
h.done();
