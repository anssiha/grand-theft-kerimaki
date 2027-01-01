'use strict';
// The church stays locked in the shipped game (Rami has the keys). Run: node tests/church.js
process.env.GTK_SIDEQUESTS = '0';
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;
step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; GTK.events.enabled = false;
const b = W.buildings.find((q) => q.id === 'kirkko');
const knock = () => {
  g.npcs.forEach((n) => { if (n.scene === 'out' && Math.abs(n.x - b.door.x) < 60) n.x += 200; });
  g.state = 'play'; g.scene = 'out'; g.player.vehicle = null; g.player.x = b.door.x; g.player.y = b.y + b.h + 8; step(2); press('KeyE'); step(2);
};
check('side quests are off', GTK.config.sideQuests === false);
knock();
check('the door does not open', g.scene === 'out' && g.state === 'dialog', g.scene + ' ' + g.state);
check('a locked door text is shown', /ovi|ovesta|Koputat/i.test(JSON.stringify(g.dlg.lines)), JSON.stringify(g.dlg.lines));
talkAll();
['sauna', 'nakit', 'kirkko', 'vene'].forEach((k) => GTK.clues.find(g, k, true));
knock();
check('the text knows where Rami is', g.scene === 'out' && JSON.stringify(g.dlg.lines).includes('Nuotiosaaressa'));
talkAll();
check('nobody wakes up inside the church', GTK.wakeSpots.find((s) => s.id === 'kirkko').when(g) === false);
h.done();
