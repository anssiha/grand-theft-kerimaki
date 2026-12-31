'use strict';
// Random-input fuzz test: mash keys for a long time and check invariants.
// Run: node tests/fuzz.js [seconds-of-game-time] [seed]
const h = require('./harness')();
const { g, W, GTK, step, press, key, check } = h;
const SECS = parseInt(process.argv[2] || '900', 10);
let seed = parseInt(process.argv[3] || '12345', 10);
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft'];
const STATES = new Set(['title', 'play', 'dialog', 'passout', 'ending', 'darts', 'menu', 'journal']);

// Make the run lively: keep the player drinking and driving.
step(3); press('KeyE'); step(2);
const held = new Set();
let bad = null, frames = 0, endings = 0, passouts = 0, jails = 0, dialogs = 0, scenes = new Set();
const t0 = Date.now();
function inv() {
  if (!STATES.has(g.state)) return 'bad state ' + g.state;
  if (!(g.money >= 0)) return 'negative money ' + g.money;
  if (!(g.promille >= 0 && g.promille <= GTK.config.maxPromille + 1e-9)) return 'promille ' + g.promille;
  if (!(g.hangover >= 0 && g.hangover <= 100.0001)) return 'hangover ' + g.hangover;
  if (g.state === 'dialog' && !g.dlg) return 'dialog state without dlg';
  if (!Number.isFinite(g.player.x) || !Number.isFinite(g.player.y)) return 'player NaN';
  const S = g.scene === 'out' ? W : W.interiors[g.scene];
  if (!S) return 'unknown scene ' + g.scene;
  if (g.player.x < 0 || g.player.y < 0 || g.player.x > S.w || g.player.y > S.h) return 'player out of map ' + g.scene + ' ' + g.player.x + ',' + g.player.y;
  if (g.state === 'play' && !g.player.vehicle && g.scene !== 'out' && g.collides(g.player.x, g.player.y, 3)) return 'player stuck in wall in ' + g.scene + ' at ' + (g.player.x | 0) + ',' + (g.player.y | 0);
  for (const n of g.npcs) if (!Number.isFinite(n.x) || !Number.isFinite(n.y)) return 'npc NaN ' + n.id;
  for (const c of g.chasers) if (!Number.isFinite(c.x) || !Number.isFinite(c.y)) return 'chaser NaN';
  if (!Number.isFinite(g.min)) return 'clock NaN';
  return null;
}
let lastState = g.state;
for (let f = 0; f < SECS * 60 && !bad; f++) {
  // random key flips
  if (rnd() < 0.05) { const k = KEYS[(rnd() * KEYS.length) | 0]; if (held.has(k)) { key(k, false); held.delete(k); } else { key(k, true); held.add(k); } }
  if (rnd() < 0.04) press('KeyE');
  if (rnd() < 0.003) press('Tab');
  if (rnd() < 0.002) press('KeyM');
  if (rnd() < 0.004) press('KeyJ');
  // booze / events to reach deep states
  if (rnd() < 0.0015) g.drink(0.6, 0);
  if (rnd() < 0.0008) { g.money += 15; }
  if (rnd() < 0.0004 && g.state === 'play') { g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; }
  if (rnd() < 0.0004 && g.state === 'play') { const v = g.vehicles[(rnd() * g.vehicles.length) | 0]; if (g.scene === 'out' && !g.player.vehicle) { g.player.x = v.x; g.player.y = v.y + 6; } }
  if (rnd() < 0.0005 && g.state === 'play' && g.scene === 'out') { const b = W.buildings.filter((q) => q.enter); const q = b[(rnd() * b.length) | 0]; g.player.x = q.door.x; g.player.y = q.y + q.h + 8; }
  try { step(1); } catch (e) { bad = 'exception: ' + e.stack.split('\n').slice(0, 3).join(' | '); break; }
  frames++;
  if (g.state === 'ending') { endings++; step(2); press('KeyE'); step(2); }
  if (g.state === 'passout' && lastState !== 'passout') passouts++;
  if (g.state === 'dialog' && lastState !== 'dialog') dialogs++;
  lastState = g.state;
  scenes.add(g.scene);
  const e = inv(); if (e) bad = e + ' (frame ' + f + ', scene ' + g.scene + ')';
}
const ms = Date.now() - t0;
console.log('frames ' + frames + ' in ' + ms + ' ms (' + (ms / Math.max(1, frames)).toFixed(3) + ' ms/frame); endings ' + endings + ', passouts ' + passouts + ', dialogs ' + dialogs + ', scenes ' + [...scenes].join(','));
check('no exceptions or broken invariants in ' + SECS + 's of random play (seed ' + process.argv[3] + ')', !bad, bad || '');
h.done();
