'use strict';

GTK.util = {
  clamp(v, a, b) { return Math.max(a, Math.min(b, v)); },

  dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); },

  // Seeded RNG (mulberry32) so the world looks the same on every load.
  rng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  },

  // Square of half-size r centred on (x, y) overlaps rect?
  hitRect(x, y, r, rect) {
    return x + r > rect.x && x - r < rect.x + rect.w &&
           y + r > rect.y && y - r < rect.y + rect.h;
  },

  pointInRect(x, y, rect) {
    return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
  },

  pick(arr) { return arr[(Math.random() * arr.length) | 0]; },
};
