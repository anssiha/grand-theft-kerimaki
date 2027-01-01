'use strict';
// Time of day, darkness, pub closing. Run: node tests/clock.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;
const K = GTK.clock;
step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };

check('game starts at 10:00 on day 1', K.hhmm(g) === '10:00' && g.day === 1);
check('daylight at 10:00, no darkness', K.darkness(g) === 0 && !K.isNight(g));
const m0 = g.min; g.state = 'play'; g.promille = 0; step(60 * 10);
check('time advances while playing', g.min > m0 + 4, (g.min - m0).toFixed(1));
const setT = (hh, mm) => { g.min = (g.day - 1) * 1440 + hh * 60 + (mm || 0); };
setT(15); check('afternoon is bright', K.darkness(g) === 0);
setT(21); check('evening is dusk', K.darkness(g) > 0.4 && K.darkness(g) < 0.8, K.darkness(g).toFixed(2));
setT(25); check('01:00 is full night', K.darkness(g) === 1 && K.isNight(g));
check('pub open at 01:00', K.pubOpen(g));
check('clock format at 25:00 is 01:00', K.hhmm(g) === '01:00');
// Night police respond to less heat
setT(25); g.scene = 'out'; g.state = 'play'; g.chasers = []; g.heat = 20; g.policeCd = 0; Object.assign(g.player, W.spots.road); step(5);
check('police come at night with low heat', g.chasers.length === 1);
g.chasers = []; g.heat = 0;
setT(12); g.heat = 20; g.policeCd = 0; step(5); check('no police by day with the same heat', g.chasers.length === 0); g.heat = 0;
// Closing time: outdoors
g.scene = 'out'; Object.assign(g.player, W.spots.road); g.money = 10; g.flags.orderedAt = 5; g.promille = 0.2;
setT(25, 59); g.min += 0.5; step(60);
check('closing time knocks you out', g.state === 'passout');
step(60 * 7); talkAll();
check('wake up on day 2 at 10:00', g.day === 2 && K.hhmm(g) === '10:00', g.day + ' ' + K.hhmm(g));
check('pizza order is lost, hangover up', g.flags.orderedAt === null && g.hangover > 15);
check('pub open again on day 2', K.pubOpen(g));
// Closed pub at the door
g.state = 'play'; g.scene = 'out'; setT(26, 5); g.day = 2; g.min = 1440 + 1440 + 2 * 60 + 5;
check('pub closed after 02:00', !K.pubOpen(g));
// Ordinary passout skips two hours
g.day = 2; setT(0); g.min = 1440 + 12 * 60; const t1 = g.min;
g.promille = 3.3; g.state = 'play'; g.scene = 'out'; Object.assign(g.player, W.spots.road); g.chasers = []; for (let i = 0; i < 900 && g.state !== 'passout'; i++) step(1);
step(60 * 6); talkAll();
check('ordinary blackout costs about two hours', g.min - t1 > 100 && g.min - t1 < 160, (g.min - t1).toFixed(0));
// Time never skips the end of the day: simulate a skip past closing
g.state = 'play'; g.scene = 'out'; g.min = (g.day - 1) * 1440 + 1440 + 2 * 60 + 30; g.flags.orderedAt = null; step(3);
check('skipped past closing still ends the day', g.state === 'passout');
step(60 * 7); talkAll(); check('and starts the next morning', K.hhmm(g) === '10:00' && g.day === 3);
h.done();
