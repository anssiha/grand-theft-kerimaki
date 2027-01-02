'use strict';

// Geometry for a map that is not all rectangles.
// A road is either a rectangle { x, y, w, h } or a bent road { pts: [[x, y], ...], w }, where w is its width.
// A winding shore is a polygon that `polyRects` cuts into thin rectangles, so that collisions, rowing and
// drawing can treat it like any other water.
GTK.geo = (function () {
  // Distance from a point to the line segment a-b.
  function segDist(x, y, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = dx * dx + dy * dy;
    const t = len ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / len)) : 0;
    return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy);
  }

  // Is the point on the road, or within `pad` of it?
  function onRoad(r, x, y, pad) {
    const p = pad || 0;
    if (!r.pts) return x > r.x - p && x < r.x + r.w + p && y > r.y - p && y < r.y + r.h + p;
    for (let i = 1; i < r.pts.length; i++) if (segDist(x, y, r.pts[i - 1], r.pts[i]) < r.w / 2 + p) return true;
    return false;
  }

  function length(r) {
    let n = 0;
    for (let i = 1; i < r.pts.length; i++) n += Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1]);
    return n;
  }

  // The point `d` pixels along a bent road, moved `side` pixels to its side.
  function along(r, d, side) {
    for (let i = 1; i < r.pts.length; i++) {
      const a = r.pts[i - 1], b = r.pts[i], n = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d <= n || i === r.pts.length - 1) {
        const t = n ? Math.min(1, d / n) : 0, s = n ? (side || 0) / n : 0;
        return { x: a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) * s, y: a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) * s };
      }
      d -= n;
    }
    return { x: r.pts[0][0], y: r.pts[0][1] };
  }

  // A random point on the road, at least 6 px from its edge.
  function randomOn(r, rnd) {
    if (r.pts) return along(r, rnd() * length(r), (rnd() - 0.5) * Math.max(0, r.w - 12));
    const x = r.x + 6 + rnd() * Math.max(1, r.w - 12);
    return { x, y: r.y + 6 + rnd() * Math.max(1, r.h - 12) };
  }

  // Pixel rows of a thick line from a to b with round ends: calls row(x, y, width) for each.
  function thickLine(a, b, rad, row) {
    const x0 = Math.floor(Math.min(a[0], b[0]) - rad), x1 = Math.ceil(Math.max(a[0], b[0]) + rad);
    const y0 = Math.floor(Math.min(a[1], b[1]) - rad), y1 = Math.ceil(Math.max(a[1], b[1]) + rad);
    for (let y = y0; y <= y1; y++) {
      let l = x0, r = x1;
      while (l <= r && segDist(l + 0.5, y + 0.5, a, b) > rad) l++;
      while (r >= l && segDist(r + 0.5, y + 0.5, a, b) > rad) r--;
      if (r >= l) row(l, y, r - l + 1);
    }
  }

  // The area inside `rings` (an outline and its islands), clipped to `box`, without `holes`, as rectangles.
  // Each row is `cell` px high; equal rows are joined.
  function polyRects(rings, box, cell, holes) {
    const out = [];
    let open = [];
    const snap = (v) => box.x + Math.round((v - box.x) / cell) * cell;
    for (let y = box.y; y < box.y + box.h; y += cell) {
      const cy = y + cell / 2, xs = [];
      rings.forEach((q) => {
        for (let i = 0, j = q.length - 1; i < q.length; j = i++) {
          const a = q[j], b = q[i];
          if ((a[1] > cy) !== (b[1] > cy)) xs.push(a[0] + ((cy - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
        }
      });
      xs.sort((a, b) => a - b);
      let runs = [];
      for (let i = 0; i + 1 < xs.length; i += 2) {
        const a = Math.max(box.x, snap(xs[i])), b = Math.min(box.x + box.w, snap(xs[i + 1]));
        if (b > a) runs.push([a, b]);
      }
      (holes || []).forEach((h) => {
        if (cy < h.y || cy > h.y + h.h) return;
        runs = runs.reduce((all, [a, b]) => {
          if (h.x >= b || h.x + h.w <= a) { all.push([a, b]); return all; }
          if (h.x > a) all.push([a, h.x]);
          if (h.x + h.w < b) all.push([h.x + h.w, b]);
          return all;
        }, []);
      });
      const next = runs.map(([a, b]) => {
        const same = open.find((r) => r.x === a && r.w === b - a);
        if (same) { same.h += cell; return same; }
        const r = { x: a, y, w: b - a, h: cell };
        out.push(r);
        return r;
      });
      open = next;
    }
    out.forEach((r) => { r.h = Math.min(r.h, box.y + box.h - r.y); });
    return out;
  }

  // The nearest point of the rectangles to (x, y): { x, y, d }, or null when none is within `max`.
  function nearest(rects, x, y, max) {
    let best = null;
    rects.forEach((r) => {
      const nx = Math.max(r.x, Math.min(r.x + r.w, x)), ny = Math.max(r.y, Math.min(r.y + r.h, y)), d = Math.hypot(nx - x, ny - y);
      if (d <= max && (!best || d < best.d)) best = { x: nx, y: ny, d };
    });
    return best;
  }

  return { onRoad, length, along, randomOn, thickLine, polyRects, nearest };
})();
