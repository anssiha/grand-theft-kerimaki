'use strict';
// Sleeping off a hangover in Kimmo's bed. Run: node tests/sleep.js
const h = require('./harness')();
const { g, GTK, step, press, talkAll, check } = h;
step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.flags.dressed = true; g.scene = 'asunto';
g.promille = 0; g.hangover = 0;
let d = GTK.dialogue.props.sanky(g);
check('no sleeping when sober', !d.after);
g.promille = 2; g.hangover = 50; g.min = 12 * 60;
d = GTK.dialogue.props.sanky(g);
check('bed offers sleep when drunk', typeof d.after === 'function');
d.after(); check('menu opens', g.state === 'menu');
press('KeyE'); step(2);
check('2 h of sleep lowers promille and hangover and moves the clock', Math.abs(g.promille - 1) < 0.01 && Math.abs(g.hangover - 34) < 0.2 && Math.abs(g.min - 14 * 60) < 3, g.promille + '/' + g.hangover + '/' + g.min);

// other places to sleep
const W = GTK.world;
check('stadium has an interior', !!W.interiors.katsomo && W.buildings.find((b) => b.id === 'stadion').enter === 'katsomo');
check('sleep props exist', W.interiors.katsomo.props.some((x) => x.id === 'patja') && W.interiors.harjumaja.props.some((x) => x.id === 'punkka'));
g.promille = 1.5; g.hangover = 40; g.min = 15 * 60;
for (const id of ['punkka', 'patja']) { const dd = GTK.dialogue.props[id](g); check(id + ' offers sleep', typeof dd.after === 'function'); }
h.done();
