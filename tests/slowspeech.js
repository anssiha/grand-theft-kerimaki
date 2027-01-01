'use strict';
// Very drunk player speech is slower and stalls. Run: node tests/slowspeech.js
const h = require('./harness')();
const { g, GTK, step, press, talkAll, check } = h;
step(3); press('KeyE'); step(2); talkAll();
const time = (p) => {
  g.state = 'play'; g.promille = p;
  g.openDialog('Sinä', ['Moi, mie oon täällä, ja mie haluan kalaa. Paljon kalaa!']);
  let n = 0; while (g.state === 'dialog' && g.dlg.shown < g.dlg.lines[0].text.length && n < 2000) { g.promille = p; step(1); n++; }
  const len = n; g.state = 'play'; g.dlg = null; return len;
};
const sober = time(0.1), tipsy = time(1.2), drunk = time(2.8);
check('sober speed unchanged', sober < 80, sober);
check('1.2 per mille is not slowed', Math.abs(tipsy - sober) <= 3, tipsy);
check('very drunk takes much longer', drunk > sober * 1.8, sober + ' vs ' + drunk);
// NPC lines are never slowed
g.promille = 3; g.openDialog('Reijo', ['Moi, mie oon täällä, ja mie haluan kalaa. Paljon kalaa!']);
let n = 0; while (g.dlg && g.dlg.shown < g.dlg.lines[0].text.length && n < 200) { step(1); n++; }
check('NPC speech not slowed', n < 80, n);
h.done();
