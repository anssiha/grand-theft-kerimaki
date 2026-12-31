'use strict';
// Power cut and Kimmo's locked cupboard. Run: node tests/blackout.js
process.env.GTK_BLACKOUT = '1';
const h = require('./harness')();
const { g, GTK, step, press, talkAll, check, visit } = h;
const B = GTK.blackout;
step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.flags.dressed = true; g.scene = 'out';

check('first blackout starts day 1 at 19:30', B.startOf(1) === 19.5 * 60);
g.min = 12 * 60; check('no blackout at noon', !B.active(g));
g.min = 19.6 * 60; check('blackout in the evening', B.active(g));
g.min = (19.5 * 60) + B.DURATION + 1; check('and it ends', !B.active(g));
for (let d = 2; d < 40; d++) { const s = B.startOf(d) - (d - 1) * 1440; if (s < 18 * 60 || s > 22 * 60) check('start in range day ' + d, false); }
check('later days start 18:00-22:00', true);

// effects
g.min = 19.6 * 60; step(3);
check('start toast and counter', g.flags.blackouts === 1 && !!g.radioMsg);
g.scene = 'out';
const tuula = g.npcs.find((n) => n.id === 'tuula'); g.scene = 'out';
g.player.x = tuula.x; g.player.y = tuula.y + 8; step(2); press('KeyE'); step(2);
check('Tuula is closed during the cut', g.dlg && /Sähkökatko/.test(JSON.stringify(g.dlg.lines || g.dlg)), JSON.stringify(g.dlg).slice(0, 80));
talkAll(); g.state = 'play';

// cupboard: open by itself in the dark
g.scene = 'asunto'; g.player.x = 200; g.player.y = 150; g.state = 'play';
const d = GTK.dialogue.props.kaappi(g);
check('cupboard opens in a blackout', /Sähkökatko/.test(d.lines[0]) && typeof d.after === 'function');
d.after(); check('reward and flag', g.flags.kaappi === true);
g.flags.kaappi = false; g.min = 12 * 60; step(2);
check('lights back on', !B.active(g) && g.boOn === false);
const locked = GTK.dialogue.props.kaappi(g);
check('locked with a hint during the day', /Koodi/.test(locked.lines[0] + locked.lines[1]) && typeof locked.after === 'function');
locked.after(); check('code menu opens', g.state === 'menu');
press('KeyE'); step(2);                          // first option: 1952 (wrong)
check('wrong code does not open', !g.flags.kaappi && g.state === 'play', g.state);
locked.after(); press('KeyS'); step(1); press('KeyE'); step(2);   // 1974
talkAll();
check('right code (1974) opens it', g.flags.kaappi === true);
h.done();
