'use strict';
// The lost night between the prologue and the morning. Run: node tests/night-start.js
process.env.GTK_NIGHT = '1';
const h = require('./harness')();
const { g, GTK, els, step, press, talkAll, check } = h;
const SEC = Math.round(1000 / 16);
step(3); press('KeyE'); step(2);
check('the evening has no hangover clock yet', g.evening === true);
talkAll();
check('the night starts after the prologue', g.state === 'night' && g.scene === 'europub', g.state + '/' + g.scene);
step(3 * SEC); check('the pub gets blurry', g.haze > 0.2 && g.haze < 1, g.haze);
const x = g.player.x; h.key('KeyD', true); step(SEC); h.key('KeyD', false);
check('the player cannot move', g.player.x === x);
press('KeyE'); step(2); check('E does not skip it the first time', g.state === 'night');
step(6 * SEC);
check('black screen, already in the flat, undressed', g.blackout === 1 && g.scene === 'asunto' && !g.clothes.housut);
const seen = new Set(); let n = 0;
while (g.state === 'night' && n++ < (GTK.night.seconds() + 5) * SEC) { step(1); if (els.nightTime.textContent) seen.add(els.nightTime.textContent); }
check('every scrap of the night is shown', GTK.dialogue.night.every((s) => seen.has(s.who)), [...seen].join());
check('then the morning dialogue starts with a clear picture', g.state === 'dialog' && g.haze === 0 && g.blackout === 0 && g.evening === false);
check('the clock still says ten', Math.floor(g.min / 60) === 10, g.min);
check('drunkenness is untouched', g.promille === 0, g.promille);
// The second time it can be skipped.
g.reinit(); step(2); press('KeyE'); step(2); talkAll(); step(SEC);
check('the night starts again', g.state === 'night');
press('KeyE'); step(SEC);
check('a single E does not skip it', g.state === 'night');
h.key('KeyE', true); step(Math.round(0.6 * SEC)); h.key('KeyE', false); step(5); h.key('KeyE', true); step(Math.round(0.8 * SEC));
check('letting go starts the hold over', g.state === 'night');
step(SEC); h.key('KeyE', false); step(2);
check('holding E skips it once it has been seen', g.state === 'dialog' && g.scene === 'asunto' && els.night.hidden === true, g.state + '/' + g.scene);
h.done();
