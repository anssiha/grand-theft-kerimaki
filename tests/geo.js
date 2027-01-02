'use strict';
// Bent roads and winding shores (js/geo.js), and the exported map of the real village (js/kerimaki.js).
const fs = require('fs'), path = require('path');
const h = require('./harness')();
const { GTK, g, check, W } = h;
const G = GTK.geo;
global.GTK = {}; (0, eval)(fs.readFileSync(path.join(__dirname, '..', 'js', 'kerimaki.js'), 'utf8')); const K = global.GTK.kerimaki;

// ---- roads ----
const bend = { w: 20, pts: [[0, 0], [100, 0], [100, 100]] };
check('on a bent road', G.onRoad(bend, 50, 9) && G.onRoad(bend, 109, 60) && !G.onRoad(bend, 50, 50) && G.onRoad(bend, 50, 16, 8));
check('on a straight road', G.onRoad(W.roads[0], W.roads[0].x + 5, W.roads[0].y + 5) && !G.onRoad(W.roads[0], W.roads[0].x - 5, W.roads[0].y));
check('length and points along the road', G.length(bend) === 200 && G.along(bend, 150).x === 100 && G.along(bend, 150).y === 50);
let ok = true; for (let i = 0; i < 500; i++) { const p = G.randomOn(i % 2 ? bend : W.roads[i % W.roads.length], Math.random); if (!G.onRoad(i % 2 ? bend : W.roads[i % W.roads.length], p.x, p.y)) ok = false; }
check('random points are on the road', ok);

// ---- water ----
const inside = (rects, x, y) => rects.some((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
const box = { x: 0, y: 0, w: 200, h: 200 };
const tri = G.polyRects([[[0, 0], [200, 0], [0, 200]], [[20, 20], [60, 20], [60, 60], [20, 60]]], box, 4, [{ x: 100, y: 0, w: 20, h: 40 }]);
check('a polygon becomes rectangles', inside(tri, 10, 100) && !inside(tri, 150, 150));
check('an island in it stays dry', !inside(tri, 40, 40));
check('a hole stays dry', !inside(tri, 110, 20) && inside(tri, 90, 20));
check('the rectangles do not overlap', tri.every((a, i) => tri.every((b, j) => i >= j || a.x >= b.x + b.w || b.x >= a.x + a.w || a.y >= b.y + b.h || b.y >= a.y + a.h)));
const nr = G.nearest([{ x: 10, y: 10, w: 10, h: 10 }], 0, 15, 20);
check('nearest water', nr && nr.x === 10 && nr.d === 10 && !G.nearest([{ x: 10, y: 10, w: 10, h: 10 }], -50, 15, 20));

// ---- the real village ----
const water = G.polyRects(K.shore, { x: 0, y: 0, w: K.w, h: K.h }, 4);
check('the lake is in the south', inside(water, 600, 1250) && !inside(water, 600, 1000) && !inside(water, 800, 200), water.length + ' rects');
check('not too many rectangles', water.length < 900, water.length);
const onAny = (x, y) => K.roads.some((r) => G.onRoad(r, x, y));
// Flood fill over the roads: every road can be reached from every other without leaving them.
const at = (x, y) => x >= 0 && y >= 0 && x <= K.w && y <= K.h && onAny(x, y);
const start = G.along(K.roads.find((r) => r.name === 'Kerimäentie'), 300), seen = new Set(), q = [[Math.round(start.x / 5), Math.round(start.y / 5)]];
while (q.length) { const [a, b] = q.pop(), k = a + ',' + b; if (seen.has(k) || !at(a * 5, b * 5)) continue; seen.add(k); q.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); }
const cut = K.roads.filter((r) => { const n = G.length(r); let any = false, hit = false; for (let d = 0; d <= n; d += 5) { const p = G.along(r, d); if (p.x > 5 && p.y > 5 && p.x < K.w - 5 && p.y < K.h - 5) { any = true; if (seen.has(Math.round(p.x / 5) + ',' + Math.round(p.y / 5))) hit = true; } } return any && !hit; });
check('the road network is in one piece', !cut.length, cut.map((r) => r.name + ' ' + r.pts[0]).join(' / '));

// ---- walking by a winding shore ----
W.solids.push(...G.polyRects([[[300, 800], [420, 860], [300, 860]]], { x: 300, y: 800, w: 120, h: 60 }, 4));
g.scene = 'out'; g.flags.dressed = true;
check('the shore stops the walker', g.collides(320, 840, 5) && !g.collides(400, 815, 5));
h.done();
