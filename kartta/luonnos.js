'use strict';
// Draws the map sketch: the real roads and shore of Kerimäki squeezed to the size of the game world, with the
// game's places on top. Run `node kartta/luonnos.js` -> kartta/luonnos.svg (and a check of overlaps and distances).
//
// The squeeze is one piecewise linear scale per axis (KX, KY): [metres from the church, world pixels].
// It keeps every road connected and every place in its true direction, but gives dense spots more room.
const fs = require('fs'), path = require('path');
const osm = JSON.parse(fs.readFileSync(path.join(__dirname, 'osm.json'), 'utf8'));

const W = 1600, H = 1400;
const KX = [[-790, 40], [-635, 190], [-375, 520], [-200, 770], [0, 1060], [140, 1340], [300, 1560]];
const KY = [[-470, 50], [-330, 190], [-210, 360], [-80, 530], [0, 650], [85, 790], [170, 900], [280, 1020], [480, 1150], [620, 1230], [900, 1400]];
const warp = (k, v) => {
  let i = 1;
  while (i < k.length - 1 && v > k[i][0]) i++;
  const [a, pa] = k[i - 1], [b, pb] = k[i];
  return pa + ((v - a) * (pb - pa)) / (b - a);
};
const P = ([x, y]) => [Math.round(warp(KX, x) * 10) / 10, Math.round(warp(KY, y) * 10) / 10];

// at: the real spot in metres; size: the building in the game; nudge: pixels moved by hand to clear a road.
const places = [
  { n: 1, name: 'Kerimäen kirkko', now: 'maailman suurin puukirkko', at: [0, 0], size: [210, 170], c: '#e8dfc0' },
  { n: 2, name: 'Terveyskeskus', now: 'Terveyskeskus', at: [137, -90], size: [150, 80], c: '#eef0ec' },
  { n: 3, name: 'K-Market / Marino', now: 'Sairasen kauppa, toisella puolella Marino', at: [-120, -36], size: [120, 80], c: '#e0563c' },
  { n: 4, name: 'Wanha Koira & Kermakannu', now: 'nykyinen Alko', at: [-281, 91], size: [140, 70], c: '#a0703e' },
  { n: 5, name: 'Kerihovi', now: 'pelin Europub', at: [64, 171], size: [150, 80], c: '#b5483a' },
  { n: 6, name: 'Poliisiasema', now: 'vanha virastotalo, PAIKKA ARVAUS', at: [-223, -416], size: [130, 80], c: '#8fb0e0', guess: true },
  { n: 7, name: 'Kerimäen koulu', now: 'koulu', at: [-635, -240], size: [200, 90], c: '#d8b24a' },
  { n: 8, name: 'Liikuntahalli', now: 'Kauppinen', at: [-686, -150], size: [120, 70], c: '#c8c0b0' },
  { n: 9, name: 'Pukukoppi', now: 'ALOITUS', at: [-337, -353], size: [90, 46], c: '#ffd84a' },
  { n: 10, name: 'Järvikalastusmuseo', now: 'Puruvedentie 65', at: [-4, 197], size: [140, 66], c: '#9bb7c9' },
  { n: 11, name: 'Nakkikioski', now: 'torin laita, PAIKKA ARVAUS', at: [-150, 70], size: [70, 40], c: '#f0b070', guess: true },
  { n: 12, name: 'Kirkkorannan uimaranta', now: 'pelin Kirkkolampi', at: [139, 468], size: [90, 40], c: '#ecd896', flat: true },
  { n: 13, name: 'Venesatama', now: 'laituri ja vene', at: [-14, 569], size: [24, 90], c: '#9a7448', flat: true },
  { n: 14, name: 'Nuotiosaari', now: 'keksitty saari', at: [-170, 790], size: [130, 70], c: '#6fa658', flat: true, guess: true },
  { n: 15, name: 'Beach volley -kentät', now: 'nykyisen kotiseutumuseon kohdalla', at: [-63, 278], size: [150, 76], c: '#ecd896', flat: true },
];
const nudge = {};
try { Object.assign(nudge, JSON.parse(fs.readFileSync(path.join(__dirname, 'siirrot.json'), 'utf8'))); } catch (e) { /* no moves yet */ }
places.forEach((p) => {
  const [x, y] = P(p.at), [dx, dy] = nudge[p.n] || [0, 0];
  p.cx = x + dx; p.cy = y + dy;
  p.box = { x: p.cx - p.size[0] / 2, y: p.cy - p.size[1] / 2, w: p.size[0], h: p.size[1] };
});

// The roads that would be in the game; the rest are drawn faintly and left out.
const KEEP = /^(Kerimäentie|Hälväntie|Puruvedentie|Koulutie|Jouhenniementie|Kirkkotie|Multamäentie|Tuulensuu|Yhtymäntie|Aittokannantie|Urheilukuja)$/;
const MAIN = /^(primary|secondary|tertiary)$/, MID = /^(residential|unclassified|pedestrian)$/;
const all = osm.roads.filter((r) => MAIN.test(r.type) || MID.test(r.type));
const roads = all.filter((r) => KEEP.test(r.name) || MAIN.test(r.type));
const d = (pts) => 'M' + pts.map((p) => P(p).join(' ')).join('L');
const esc = (s) => s.replace(/&/g, '&amp;');
const out = [];
out.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W + 440} ${H}" width="${W + 440}" height="${H}" font-family="Helvetica, Arial, sans-serif">`);
out.push(`<rect width="${W + 440}" height="${H}" fill="#14141c"/><clipPath id="v"><rect width="${W}" height="${H}"/></clipPath><g clip-path="url(#v)"><rect width="${W}" height="${H}" fill="#5c9440"/>`);
osm.shore.forEach((s) => out.push(`<path d="${d(s)}Z" fill="#3f7fa8" stroke="#d8c890" stroke-width="5"/>`));
osm.pitches.filter((p) => /athletics|ice_hockey/.test(p.sport)).forEach((p) => out.push(`<path d="${d(p.pts)}Z" fill="${/ice/.test(p.sport) ? '#dff0fa' : '#b5583e'}" stroke="#fff" stroke-width="3"/>`));
all.filter((r) => !roads.includes(r)).forEach((r) => out.push(`<path d="${d(r.pts)}" fill="none" stroke="#ffffff38" stroke-width="7"/>`));
roads.forEach((r) => out.push(`<path d="${d(r.pts)}" fill="none" stroke="#a39a86" stroke-width="${MAIN.test(r.type) ? 30 : 18}" stroke-linejoin="round" stroke-linecap="round"/>`));
osm.buildings.forEach((b) => out.push(`<path d="${d(b.pts)}Z" fill="#00000030"/>`));
places.forEach((p) => {
  const b = p.box;
  out.push(`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="${p.c}" stroke="${p.guess ? '#ff4fd8' : '#222'}" stroke-width="4" ${p.guess ? 'stroke-dasharray="10 6"' : ''}/>`);
  out.push(`<circle cx="${p.cx}" cy="${p.cy}" r="19" fill="#14141c"/><text x="${p.cx}" y="${p.cy + 8}" fill="#fff" font-size="23" font-weight="bold" text-anchor="middle">${p.n}</text>`);
});
const label = (x, y, t, a) => out.push(`<text x="${x}" y="${y}" font-size="19" fill="#fff" stroke="#222" stroke-width="4" paint-order="stroke" text-anchor="middle" ${a ? `transform="rotate(${a} ${x} ${y})"` : ''}>${t}</text>`);
{ const [x, y] = P([-190, -240]); label(x, y, 'Kerimäentie', -90); }
{ const [x, y] = P([-560, 110]); label(x, y, 'Puruvedentie'); }
{ const [x, y] = P([190, -232]); label(x, y, 'Hälväntie'); }
{ const [x, y] = P([-374, -212]); label(x, y, 'Yleisurheilukenttä'); }
{ const [x, y] = P([-338, -318]); label(x, y + 4, 'Kaukalo'); }
{ const [x, y] = P([-330, 700]); label(x, y, 'Jouhenlahti'); }
// The screen: what the player sees at once (480 x 270).
out.push(`<rect x="${W - 500}" y="20" width="480" height="270" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="14 8"/><text x="${W - 488}" y="280" font-size="18" fill="#fff">pelaajan ruutu (480 × 270)</text></g>`);
let y = 46;
const line = (t, o = {}) => { out.push(`<text x="${W + 24 + (o.in || 0)}" y="${y}" fill="${o.f || '#fff'}" font-size="${o.s || 19}" ${o.b ? 'font-weight="bold"' : ''}>${esc(t)}</text>`); y += o.h || 24; };
line('Kerimäki Noir: karttaluonnos', { b: 1, s: 24, h: 44 });
places.forEach((p) => { line(p.n + '. ' + p.name, { b: 1 }); line(p.now, { in: 28, f: p.guess ? '#ff9be8' : '#b8b8c0', s: 17, h: 36 }); });
y += 16;
line('Vaaleanpunainen katkoviiva = paikka arvattu', { f: '#ff9be8', s: 17 });
line('Ohuet vaaleat viivat = kujia, jotka jäisivät pois', { f: '#b8b8c0', s: 17 });
line('Tummat varjot = oikeat talot tänään', { f: '#b8b8c0', s: 17, h: 40 });
line('© OpenStreetMap contributors (ODbL)', { f: '#b8b8c0', s: 17 });
out.push('</svg>');
fs.writeFileSync(path.join(__dirname, 'luonnos.svg'), out.join('\n'));

// ---- checks ----
const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
places.forEach((a, i) => places.slice(i + 1).forEach((b) => { if (hit(a.box, b.box)) console.log('päällekkäin:', a.name, '/', b.name); }));
places.filter((p) => !p.flat).forEach((p) => {
  const names = new Set();
  roads.forEach((r) => {
    const half = MAIN.test(r.type) ? 15 : 9, q = r.pts.map(P);
    for (let i = 1; i < q.length; i++) for (let t = 0; t <= 1; t += 0.05) {
      const x = q[i - 1][0] + (q[i][0] - q[i - 1][0]) * t, yy = q[i - 1][1] + (q[i][1] - q[i - 1][1]) * t;
      if (x > p.box.x - half && x < p.box.x + p.box.w + half && yy > p.box.y - half && yy < p.box.y + p.box.h + half) names.add(r.name || r.type);
    }
  });
  if (names.size) console.log('tien päällä:', p.name, '->', [...names].join(', '), Object.values(p.box).map(Math.round).join(','));
});
const dist = (a, b) => { const q = (n) => places.find((p) => p.n === n); return Math.round(Math.hypot(q(a).cx - q(b).cx, q(a).cy - q(b).cy)); };
console.log('matkat (px): koppi-kirkko', dist(9, 1), 'koppi-koulu', dist(9, 7), 'koppi-Kerihovi', dist(9, 5), 'koppi-laituri', dist(9, 13), 'koulu-terveyskeskus', dist(7, 2));
