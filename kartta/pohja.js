'use strict';
// The shared base of the map tools: the real data squeezed to the size of the game world.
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

// The roads that would be in the game; the rest are drawn faintly and left out.
const KEEP = /^(Kerimäentie|Hälväntie|Puruvedentie|Koulutie|Jouhenniementie|Kirkkotie|Multamäentie|Tuulensuu|Yhtymäntie|Aittokannantie|Urheilukuja)$/;
const MAIN = /^(primary|secondary|tertiary)$/, MID = /^(residential|unclassified|pedestrian)$/;
const all = osm.roads.filter((r) => MAIN.test(r.type) || MID.test(r.type));
const roads = all.filter((r) => KEEP.test(r.name) || MAIN.test(r.type));

module.exports = { osm, W, H, P, MAIN, MID, KEEP, all, roads };
