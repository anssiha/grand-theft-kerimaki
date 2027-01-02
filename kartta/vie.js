'use strict';
// Exports the squeezed map to js/kerimaki.js (GTK.kerimaki): the bent roads and the outline of the lake.
// Run `node kartta/vie.js` after changing pohja.js. The game does not load the file yet (stage 4).
const fs = require('fs'), path = require('path');
const { osm, W, H, P, MAIN, roads } = require('./pohja.js');
const EDGE = 60;                                        // keep this much outside the world, so that roads run off it

// Ramer-Douglas-Peucker: drop the points that bend the line less than `tol` px.
function simplify(q, tol) {
  if (q.length < 3) return q;
  const a = q[0], b = q[q.length - 1], n = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let far = 0, at = 0;
  for (let i = 1; i < q.length - 1; i++) {
    const d = n ? Math.abs((b[0] - a[0]) * (a[1] - q[i][1]) - (a[0] - q[i][0]) * (b[1] - a[1])) / n : Math.hypot(q[i][0] - a[0], q[i][1] - a[1]);
    if (d > far) { far = d; at = i; }
  }
  return far <= tol ? [a, b] : simplify(q.slice(0, at + 1), tol).slice(0, -1).concat(simplify(q.slice(at), tol));
}

// The real data cuts a street into pieces: join the ones that share an end, a name and a width.
const lines = roads.map((r) => ({ name: r.name, w: MAIN.test(r.type) ? 30 : 20, pts: r.pts.map(P) }));
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
for (let again = true; again;) {
  again = false;
  for (let i = 0; i < lines.length && !again; i++) for (let j = i + 1; j < lines.length && !again; j++) {
    const a = lines[i], b = lines[j], end = (q) => q[q.length - 1];
    if (a.name !== b.name || a.w !== b.w) continue;
    let pts = null;
    if (same(end(a.pts), b.pts[0])) pts = a.pts.concat(b.pts.slice(1));
    else if (same(end(b.pts), a.pts[0])) pts = b.pts.concat(a.pts.slice(1));
    else if (same(a.pts[0], b.pts[0])) pts = a.pts.slice().reverse().concat(b.pts.slice(1));
    else if (same(end(a.pts), end(b.pts))) pts = a.pts.concat(b.pts.slice(0, -1).reverse());
    if (pts) { a.pts = pts; lines.splice(j, 1); again = true; }
  }
}
// Cut away what is outside the world. A road that leaves and returns becomes two roads.
const near = (x0, y0, x1, y1) => Math.max(x0, x1) > -EDGE && Math.min(x0, x1) < W + EDGE && Math.max(y0, y1) > -EDGE && Math.min(y0, y1) < H + EDGE;
const out = [];
lines.forEach((l) => {
  let run = [];
  const flush = () => { if (run.length > 1) out.push({ name: l.name, w: l.w, pts: simplify(run, 2).map((p) => p.map(Math.round)) }); run = []; };
  for (let i = 1; i < l.pts.length; i++) {
    const a = l.pts[i - 1], b = l.pts[i];
    if (near(a[0], a[1], b[0], b[1])) { if (!run.length) run.push(a); run.push(b); } else flush();
  }
  flush();
});

// The lake: points far outside are only pulled closer (the outline must stay closed), then thinned.
const pull = ([x, y]) => [Math.max(-400, Math.min(W + 400, x)), Math.max(-400, Math.min(H + 400, y))];
const shore = osm.shore.map((s) => simplify(s.map(P).map(pull).filter((p, i, q) => !i || !same(p, q[i - 1])), 1.5).map((p) => p.map(Math.round)))
  .filter((s) => s.length > 2);

// Ordinary houses: real ones, thinned out, where a house of the game's size fits beside the roads.
const houses = [];
const geo = (() => { const ctx = { GTK: {} }; require('vm').runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'geo.js'), 'utf8'), ctx); return ctx.GTK.geo; })();
const lake = geo.polyRects(shore, { x: 0, y: 0, w: W, h: H }, 4);
osm.buildings.filter((b) => !/shed|garage|boathouse|church|bell/.test(b.type)).forEach((b) => {
  const c = P([0, 1].map((k) => b.pts.reduce((n, p) => n + p[k], 0) / b.pts.length)).map(Math.round);
  if (c[0] < 50 || c[1] < 50 || c[0] > W - 50 || c[1] > H - 60) return;
  const clear = [[-32, -24], [32, -24], [-32, 30], [32, 30], [0, -24], [0, 30], [-32, 0], [32, 0]].every(([dx, dy]) => !out.some((r) => geo.onRoad(r, c[0] + dx, c[1] + dy, 4)) && !geo.nearest(lake, c[0] + dx, c[1] + dy, 14));
  if (clear && houses.every((q) => Math.abs(q[0] - c[0]) > 100 || Math.abs(q[1] - c[1]) > 84)) houses.push(c);
});

const row = (o) => '    ' + JSON.stringify(o);
fs.writeFileSync(path.join(__dirname, '..', 'js', 'kerimaki.js'), `'use strict';

// Made by kartta/vie.js from OpenStreetMap data: do not edit by hand.
// © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright
GTK.kerimaki = {
  w: ${W}, h: ${H},
  roads: [
${out.map(row).join(',\n')},
  ],
  // The outline of the lake and the islands in it.
  shore: [
${shore.map(row).join(',\n')},
  ],
  // Centres of ordinary houses (world.js leaves out the ones that are in the way).
  houses: ${JSON.stringify(houses)},
};
`);
console.log('teitä', out.length, 'pisteitä', out.reduce((n, r) => n + r.pts.length, 0), 'rantaviivan pisteitä', shore.map((s) => s.length).join('+'));
