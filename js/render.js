'use strict';

// All art is drawn procedurally (no image assets). The static world is baked
// once into an offscreen canvas; dynamic things are drawn on top, y-sorted.
GTK.render = (function () {
  const U = GTK.util;
  let baked = null;

  // ---- Baking the static world -------------------------------------------

  function speckle(g, rng, r, colors, n, sw, sh) {
    for (let i = 0; i < n; i++) {
      g.fillStyle = colors[(rng() * colors.length) | 0];
      g.fillRect((r.x + rng() * r.w) | 0, (r.y + rng() * r.h) | 0, sw, sh);
    }
  }

  function drawGround(g, z, rng) {
    if (z.kind === 'sand') {
      g.fillStyle = '#dcc58c';
      g.fillRect(z.x, z.y, z.w, z.h);
      speckle(g, rng, z, ['#c9b277', '#e8d6a3', '#d2bb80'], (z.w * z.h) / 25, 2, 1);
    } else if (z.kind === 'asphalt') {
      g.fillStyle = '#5f636c';
      g.fillRect(z.x, z.y, z.w, z.h);
      speckle(g, rng, z, ['#555961', '#6c7079'], (z.w * z.h) / 30, 2, 1);
      g.strokeStyle = 'rgba(255,255,255,0.55)';
      g.lineWidth = 1;
      g.strokeRect(z.x + 10.5, z.y + 30.5, z.w - 21, z.h - 41);
      g.beginPath();
      g.moveTo(z.x + z.w / 2, z.y + 30); g.lineTo(z.x + z.w / 2, z.y + z.h - 10);
      g.stroke();
    } else if (z.kind === 'track') {
      g.fillStyle = '#b5532e';
      g.fillRect(z.x, z.y, z.w, z.h);
      speckle(g, rng, z, ['#a64a28', '#c25d36'], (z.w * z.h) / 25, 2, 1);
      g.strokeStyle = 'rgba(255,255,255,0.45)';
      g.lineWidth = 1;
      g.strokeRect(z.x + 6.5, z.y + 6.5, z.w - 13, z.h - 13);
      g.strokeRect(z.x + 13.5, z.y + 13.5, z.w - 27, z.h - 27);
    } else if (z.kind === 'rink') {                 // summer: no ice, only the lines on the asphalt
      g.fillStyle = '#b9c4c8'; g.fillRect(z.x, z.y, z.w, z.h);
      speckle(g, rng, z, ['#aab6bb', '#c8d2d6'], (z.w * z.h) / 30, 2, 1);
      const cx = z.x + z.w / 2, cy = z.y + z.h / 2;
      g.fillStyle = '#c0392b'; g.fillRect(cx - 1, z.y, 2, z.h); g.fillRect(z.x + 10, z.y, 1, z.h); g.fillRect(z.x + z.w - 11, z.y, 1, z.h);
      g.fillStyle = '#2f6db0'; g.fillRect(z.x + 42, z.y, 2, z.h); g.fillRect(z.x + z.w - 44, z.y, 2, z.h);
      g.strokeStyle = '#2f6db0'; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, 12, 0, Math.PI * 2); g.stroke();
      [z.x + 7, z.x + z.w - 11].forEach(x => {       // goals
        g.fillStyle = '#e8e8e8'; g.fillRect(x, cy - 7, 4, 14);
        g.strokeStyle = '#c0392b'; g.strokeRect(x + 0.5, cy - 6.5, 3, 13);
      });
      GTK.world.boards.forEach(b => {
        g.fillStyle = '#f2f2ee'; g.fillRect(b.x, b.y - 4, b.w, b.h + 4);
        g.fillStyle = '#e0b020'; g.fillRect(b.x, b.y + b.h - 1, b.w, 1);
      });
    } else if (z.kind === 'volley') {
      g.fillStyle = '#dcc58c'; g.fillRect(z.x, z.y, z.w, z.h);
      speckle(g, rng, z, ['#c9b277', '#e8d6a3', '#d2bb80'], (z.w * z.h) / 25, 2, 1);
      const half = z.w / 2;
      [z.x, z.x + half].forEach(x => {               // two courts side by side, each with a net
        g.strokeStyle = '#2f6db0'; g.lineWidth = 1; g.strokeRect(x + 6.5, z.y + 8.5, half - 13, z.h - 17);
        const nx = Math.round(x + half / 2);
        g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(nx + 2, z.y + 8, 2, z.h - 14);
        g.fillStyle = 'rgba(255,255,255,0.75)'; for (let y = z.y + 6; y < z.y + z.h - 6; y += 3) g.fillRect(nx, y, 2, 2);
        g.fillStyle = '#4a3420'; g.fillRect(nx - 1, z.y + 2, 4, 5); g.fillRect(nx - 1, z.y + z.h - 8, 4, 5);
      });
    } else if (z.kind === 'field') {
      for (let i = 0; i < z.w; i += 20) {
        g.fillStyle = (i / 20) % 2 ? '#3f8a3a' : '#459340';
        g.fillRect(z.x + i, z.y, Math.min(20, z.w - i), z.h);
      }
      g.strokeStyle = 'rgba(255,255,255,0.8)';
      g.lineWidth = 1;
      g.strokeRect(z.x + 6.5, z.y + 6.5, z.w - 13, z.h - 13);
      g.beginPath();                                 // the goals are in the north and the south
      g.moveTo(z.x + 6, z.y + z.h / 2 + 0.5); g.lineTo(z.x + z.w - 6, z.y + z.h / 2 + 0.5);
      g.stroke();
      g.beginPath();
      g.arc(z.x + z.w / 2, z.y + z.h / 2, 18, 0, Math.PI * 2);
      g.stroke();
      g.strokeRect(z.x + z.w / 2 - 20.5, z.y + 6.5, 41, 20);
      g.strokeRect(z.x + z.w / 2 - 20.5, z.y + z.h - 26.5, 41, 20);
    }
  }

  // Bent roads, one layer at a time so that crossings join cleanly: border, gravel, wheel tracks, stones.
  function drawBentRoads(g, roads, rng) {
    const layer = (color, rad) => {
      g.fillStyle = color;
      roads.forEach(r => { for (let i = 1; i < r.pts.length; i++) GTK.geo.thickLine(r.pts[i - 1], r.pts[i], rad(r), (x, y, w) => g.fillRect(x, y, w, 1)); });
    };
    layer('#7f7765', r => r.w / 2 + 1);
    layer('#a39a86', r => r.w / 2);
    layer('#988f7c', r => r.w / 6 + 2);
    layer('#a39a86', r => r.w / 6);
    roads.forEach(r => {
      const len = GTK.geo.length(r);
      for (let i = 0; i < (len * r.w) / 22; i++) {
        const p = GTK.geo.along(r, rng() * len, (rng() - 0.5) * (r.w - 4));
        g.fillStyle = ['#928a77', '#b3aa95', '#8a8270'][(rng() * 3) | 0];
        g.fillRect(p.x | 0, p.y | 0, 2, 1);
      }
    });
  }

  function shingles(g, x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(0,0,0,0.18)';
    for (let yy = y + 4; yy < y + h; yy += 4) g.fillRect(x, yy, w, 1);
    g.fillStyle = 'rgba(255,255,255,0.12)';
    g.fillRect(x, y, w, 1);
  }

  function windows(g, b, y, hgt, color) {
    const n = Math.max(1, Math.floor(b.w / 30));
    const step = b.w / n;
    for (let i = 0; i < n; i++) {
      const cx = Math.round(b.x + step * (i + 0.5));
      if (b.door && Math.abs(cx - b.door.x) < 14) continue;
      g.fillStyle = '#2b2b2b';
      g.fillRect(cx - 6, y, 12, hgt);
      g.fillStyle = color || '#bfe0f5';
      g.fillRect(cx - 5, y + 1, 10, hgt - 2);
      g.fillStyle = 'rgba(255,255,255,0.4)';
      g.fillRect(cx - 5, y + 1, 4, hgt - 2);
    }
  }

  function door(g, b) {
    if (!b.door) return;
    const dx = b.door.x, dy = b.y + b.h;
    g.fillStyle = '#2a170a';
    g.fillRect(dx - 6, dy - 15, 12, 15);
    g.fillStyle = '#5a3820';
    g.fillRect(dx - 5, dy - 14, 10, 14);
    g.fillStyle = '#e0c040';
    g.fillRect(dx + 2, dy - 7, 1, 2);
  }

  function drawHouse(g, b) {
    const wallH = Math.round(b.h * (b.wallRatio || 0.4));
    const roofH = b.h - wallH;
    shingles(g, b.x, b.y, b.w, roofH, b.roof);
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.fillRect(b.x, b.y + roofH, b.w, 2);
    g.fillStyle = b.wall;
    g.fillRect(b.x, b.y + roofH + 2, b.w, wallH - 2);
    if (b.logs || b.style === 'lodge') {
      g.fillStyle = 'rgba(0,0,0,0.22)';
      for (let yy = b.y + roofH + 5; yy < b.y + b.h; yy += 4) g.fillRect(b.x, yy, b.w, 1);
    }
    if (wallH >= 20) windows(g, b, b.y + roofH + 6, Math.min(12, wallH - 14));
    door(g, b);
    return { roofH, wallH };
  }

  function drawChurch(g, b) {
    const cx = Math.round(b.x + b.w / 2);
    const wallH = 64;
    const roofBottom = b.y + b.h - wallH;
    // Walls
    g.fillStyle = b.wall;
    g.fillRect(b.x, roofBottom, b.w, wallH);
    g.fillStyle = 'rgba(0,0,0,0.12)';
    for (let yy = roofBottom + 4; yy < b.y + b.h; yy += 4) g.fillRect(b.x, yy, b.w, 1);
    // Nave roof (wide) + transept roof (tall), forming a cross
    shingles(g, b.x + 14, b.y + 70, b.w - 28, roofBottom - (b.y + 70), b.roof);
    shingles(g, cx - 52, b.y + 14, 104, roofBottom - (b.y + 14), b.roof);
    g.fillStyle = 'rgba(0,0,0,0.3)';
    g.fillRect(b.x + 14, roofBottom - 2, b.w - 28, 2);
    // Domes: one big in the centre, four small at the corners
    const dome = (x, y, r) => {
      g.fillStyle = '#2a4a34';
      g.beginPath(); g.ellipse(x, y, r, r * 0.8, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#4f8560';
      g.beginPath(); g.ellipse(x - r * 0.25, y - r * 0.2, r * 0.5, r * 0.4, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#d9c25a';
      g.fillRect(x, y - r - 6, 1, 7);
      g.fillRect(x - 2, y - r - 4, 5, 1);
    };
    dome(cx, b.y + 108, 26);
    dome(b.x + 44, b.y + 86, 12);
    dome(b.x + b.w - 44, b.y + 86, 12);
    dome(b.x + 44, roofBottom - 14, 12);
    dome(b.x + b.w - 44, roofBottom - 14, 12);
    // Arched windows
    for (let i = 0; i < 9; i++) {
      const wx = Math.round(b.x + 22 + i * ((b.w - 44) / 8));
      if (Math.abs(wx - b.door.x) < 16) continue;
      g.fillStyle = '#2b2b2b';
      g.fillRect(wx - 5, roofBottom + 14, 10, 24);
      g.fillStyle = '#bfe0f5';
      g.fillRect(wx - 4, roofBottom + 15, 8, 22);
      g.fillStyle = 'rgba(255,255,255,0.4)';
      g.fillRect(wx - 4, roofBottom + 15, 3, 22);
    }
    // Big door
    const dx = b.door.x, dy = b.y + b.h;
    g.fillStyle = '#2a170a'; g.fillRect(dx - 12, dy - 28, 24, 28);
    g.fillStyle = '#6a4226'; g.fillRect(dx - 10, dy - 26, 20, 26);
    g.fillStyle = '#2a170a'; g.fillRect(dx, dy - 26, 1, 26);
  }

  function drawStands(g, b) {
    g.fillStyle = b.wall;
    g.fillRect(b.x, b.y, b.w, b.h);
    for (let i = 0; i < 4; i++) {
      g.fillStyle = i % 2 ? '#2f6db0' : '#e8e8e8';
      g.fillRect(b.x + 2, b.y + 8 + i * 6, b.w - 4, 4);
    }
    g.fillStyle = b.roof;
    g.fillRect(b.x - 2, b.y, b.w + 4, 6);
    g.fillStyle = 'rgba(0,0,0,0.3)';
    g.fillRect(b.x - 2, b.y + 6, b.w + 4, 1);
  }

  function drawPub(g, b) {
    const info = drawHouse(g, Object.assign({}, b, { wallRatio: 0.5 }));
    // Striped awning over the door
    const dx = b.door.x, ay = b.y + b.h - 24;
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? '#f0f0f0' : '#c0392b';
      g.fillRect(dx - 20 + i * 5, ay, 5, 8);
    }
    // Neon pizza sign on the roof
    g.fillStyle = '#1a1a22';
    g.fillRect(b.x + 14, b.y + 12, 70, 20);
    g.strokeStyle = '#ffd84a';
    g.strokeRect(b.x + 14.5, b.y + 12.5, 69, 19);
    g.fillStyle = '#ffd84a';
    g.font = 'bold 9px monospace';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('PITSA', b.x + 49, b.y + 22);
    // Pizza slice
    g.fillStyle = '#e8b04a';
    g.beginPath(); g.moveTo(b.x + b.w - 40, b.y + 10); g.lineTo(b.x + b.w - 20, b.y + 10); g.lineTo(b.x + b.w - 30, b.y + 34); g.fill();
    g.fillStyle = '#c0392b';
    g.fillRect(b.x + b.w - 33, b.y + 15, 3, 3); g.fillRect(b.x + b.w - 27, b.y + 18, 3, 3); g.fillRect(b.x + b.w - 31, b.y + 24, 3, 3);
    return info;
  }

  function drawMuseum(g, b) {
    const info = drawHouse(g, b);
    // Big fish on the roof
    const fx = b.x + b.w / 2, fy = b.y + info.roofH / 2;
    g.fillStyle = '#e8e8d0';
    g.beginPath(); g.ellipse(fx, fy, 30, 11, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(fx + 26, fy); g.lineTo(fx + 44, fy - 11); g.lineTo(fx + 44, fy + 11); g.fill();
    g.fillStyle = '#2b2b2b';
    g.fillRect(fx - 20, fy - 4, 3, 3);
    g.fillStyle = '#456b8a';
    g.fillRect(fx - 8, fy - 6, 2, 12); g.fillRect(fx, fy - 6, 2, 12); g.fillRect(fx + 8, fy - 6, 2, 12);
  }

  function drawSchool(g, b) {
    drawHouse(g, Object.assign({}, b, { wallRatio: 0.45 }));
    // Flag pole
    g.fillStyle = '#ddd'; g.fillRect(b.x + b.w - 14, b.y - 18, 1, 22);
    g.fillStyle = '#2f6db0'; g.fillRect(b.x + b.w - 13, b.y - 18, 10, 7);
    g.fillStyle = '#fff'; g.fillRect(b.x + b.w - 11, b.y - 18, 2, 7);
  }

  function label(g, b) {
    g.font = 'bold 9px monospace';
    g.textAlign = 'center'; g.textBaseline = 'bottom';
    g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = '#000';
    const x = b.x + b.w / 2, y = b.y - 3;
    g.strokeText(b.name, x, y);
    g.fillStyle = b.labelColor || '#fff';
    g.fillText(b.name, x, y);
  }


  // ---- Interiors ---------------------------------------------------------

  function bottles(g, x, y, n, rng) {
    const cols = ['#3a8f3a', '#c8a02a', '#8a3a2a', '#dfeef5', '#2f6db0'];
    for (let i = 0; i < n; i++) {
      g.fillStyle = cols[(rng() * cols.length) | 0];
      g.fillRect(x + i * 6, y, 3, 8);
      g.fillRect(x + i * 6 + 1, y - 3, 1, 3);
    }
  }

  // Generic wooden-ish box: shadow, front face, top face.
  function box(g, f, top, front, frontH, hi) {
    g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 4);
    g.fillStyle = front; g.fillRect(f.x, f.y + f.h - frontH, f.w, frontH);
    g.fillStyle = top; g.fillRect(f.x, f.y, f.w, f.h - frontH);
    g.fillStyle = hi || 'rgba(255,255,255,0.18)'; g.fillRect(f.x, f.y, f.w, 1);
  }

  function drawFurniture(g, f, rng) {
    switch (f.kind) {
      case 'counter':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x, f.y + f.h, f.w, 4);
        g.fillStyle = '#2a190c'; g.fillRect(f.x, f.y + 6, f.w, f.h - 6);        // front
        g.fillStyle = '#3a2414'; g.fillRect(f.x, f.y + 6, f.w, 1);
        g.fillStyle = '#a06a3c'; g.fillRect(f.x, f.y, f.w, 6);                  // top
        g.fillStyle = '#c08a58'; g.fillRect(f.x, f.y, f.w, 1);
        g.fillStyle = '#6a6a6a';                                                // beer taps
        for (let i = 0; i < (f.w > 200 ? 4 : 0); i++) { g.fillRect(f.x + 120 + i * 8, f.y - 4, 2, 6); g.fillRect(f.x + 118 + i * 8, f.y - 5, 6, 2); }
        g.fillStyle = 'rgba(255,255,255,0.08)';
        for (let x = f.x + 6; x < f.x + f.w; x += 14) g.fillRect(x, f.y + 8, 1, f.h - 10);
        break;
      case 'toilet':
        g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(f.x + 1, f.y + f.h, f.w, 3);
        g.fillStyle = '#e8eef0'; g.fillRect(f.x, f.y, f.w, 7);
        g.fillStyle = '#f6fafb'; g.beginPath(); g.ellipse(f.x + f.w / 2, f.y + 13, f.w / 2, 7, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#b8c8cc'; g.beginPath(); g.ellipse(f.x + f.w / 2, f.y + 13, f.w / 2 - 3, 4, 0, 0, Math.PI * 2); g.fill();
        break;
      case 'sink':
        g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(f.x, f.y + f.h, f.w, 3);
        g.fillStyle = '#e8eef0'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = '#9ab0b8'; g.fillRect(f.x + 4, f.y + 3, f.w - 8, f.h - 6);
        g.fillStyle = '#888'; g.fillRect(f.x + f.w / 2 - 1, f.y, 2, 3);
        break;
      case 'sofa':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 3);
        g.fillStyle = '#6a3a3a'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = '#8a4a4a'; g.fillRect(f.x + 3, f.y + 8, f.w - 6, f.h - 11);
        g.fillStyle = '#5a2a2a'; g.fillRect(f.x, f.y, f.w, 7); g.fillRect(f.x, f.y, 5, f.h); g.fillRect(f.x + f.w - 5, f.y, 5, f.h);
        g.fillStyle = '#d8c070'; g.fillRect(f.x + 12, f.y + 10, 12, 8);
        break;
      case 'fridge':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x, f.y + f.h, f.w, 4);
        g.fillStyle = '#9aa7ae'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = '#c5d0d6'; g.fillRect(f.x + 2, f.y + 2, f.w - 4, f.h - 4);
        g.fillStyle = '#4a6a7a'; g.fillRect(f.x + 4, f.y + 6, f.w - 8, f.h - 14);
        bottles(g, f.x + 6, f.y + 12, Math.max(1, Math.floor((f.w - 12) / 6)), rng);
        if (f.h > 40) bottles(g, f.x + 6, f.y + 28, Math.max(1, Math.floor((f.w - 12) / 6)), rng);
        g.fillStyle = '#e8f0f4'; g.fillRect(f.x + f.w - 6, f.y + 20, 2, 10);
        break;
      case 'jukebox': {
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x, f.y + f.h, f.w, 4);
        g.fillStyle = '#6a2a8a'; g.fillRect(f.x, f.y + 4, f.w, f.h - 4);
        g.fillStyle = '#8a3aaa'; g.beginPath(); g.ellipse(f.x + f.w / 2, f.y + 6, f.w / 2, 8, 0, Math.PI, 0); g.fill();
        g.fillStyle = '#ffd84a'; g.fillRect(f.x + 4, f.y + 8, f.w - 8, 6);
        g.fillStyle = '#ff5a8a'; g.fillRect(f.x + 4, f.y + 16, 6, 8);
        g.fillStyle = '#5ae0ff'; g.fillRect(f.x + 12, f.y + 16, 6, 8);
        g.fillStyle = '#111'; g.fillRect(f.x + 4, f.y + 26, f.w - 8, 3);
        break;
      }
      case 'table':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 5);
        g.fillStyle = '#4a2f18'; g.fillRect(f.x + 3, f.y + f.h - 2, 3, 6); g.fillRect(f.x + f.w - 6, f.y + f.h - 2, 3, 6);
        g.fillStyle = '#8a5a30'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = '#a87440'; g.fillRect(f.x, f.y, f.w, 2);
        g.fillStyle = '#e8e0c0'; g.fillRect(f.x + f.w / 2 - 2, f.y + 6, 4, 5);          // candle jar
        g.fillStyle = '#ffb040'; g.fillRect(f.x + f.w / 2 - 1, f.y + 4, 2, 2);
        break;
      case 'pool':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 3, f.y + f.h, f.w, 6);
        g.fillStyle = '#4a2a14'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = '#1f7a4a'; g.fillRect(f.x + 5, f.y + 5, f.w - 10, f.h - 14);
        g.fillStyle = 'rgba(0,0,0,0.12)';
        for (let x = f.x + 5; x < f.x + f.w - 5; x += 8) g.fillRect(x, f.y + 5, 1, f.h - 14);
        g.fillStyle = '#111';
        [[f.x + 6, f.y + 6], [f.x + f.w - 8, f.y + 6], [f.x + 6, f.y + f.h - 12], [f.x + f.w - 8, f.y + f.h - 12], [f.x + f.w / 2 - 1, f.y + 5], [f.x + f.w / 2 - 1, f.y + f.h - 12]]
          .forEach(([x, y]) => g.fillRect(x, y, 3, 3));
        ['#ff4040', '#ffd84a', '#4080ff', '#ffffff', '#222222'].forEach((c, i) => {
          g.fillStyle = c; g.fillRect(f.x + 62 + (i % 3) * 4, f.y + 18 + ((i * 7) % 12), 3, 3);
        });
        g.fillStyle = '#8a5a30'; g.fillRect(f.x + 4, f.y + f.h - 8, f.w - 8, 3);       // front rail
        break;
      case 'stool':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.beginPath(); g.ellipse(f.x, f.y + 2, 6, 3, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#3a2a1a'; g.fillRect(f.x - 4, f.y - 2, 1, 5); g.fillRect(f.x + 3, f.y - 2, 1, 5);
        g.fillStyle = '#c0392b'; g.fillRect(f.x - 5, f.y - 4, 10, 4);
        g.fillStyle = '#e0584a'; g.fillRect(f.x - 5, f.y - 4, 10, 1);
        break;

      // ---- Koira / general ----
      case 'jug':
        g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(f.x, f.y + 4, 10, 3, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#f4f0e0'; g.beginPath(); g.ellipse(f.x, f.y - 6, 9, 10, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#d8d2bc'; g.fillRect(f.x - 4, f.y - 20, 8, 6);
        g.fillStyle = '#8a8a8a'; g.fillRect(f.x - 5, f.y - 21, 10, 2);
        g.strokeStyle = '#f4f0e0'; g.lineWidth = 2; g.beginPath(); g.arc(f.x + 10, f.y - 7, 5, -1.2, 1.2); g.stroke();
        g.fillStyle = '#5a7ab0'; g.fillRect(f.x - 3, f.y - 9, 6, 6);
        break;
      case 'fireplace':
        box(g, f, '#6a6258', '#4a443c', 30, 'rgba(255,255,255,0.1)');
        g.fillStyle = '#111'; g.fillRect(f.x + 12, f.y + 12, f.w - 24, f.h - 14);
        g.fillStyle = '#e8601a'; g.fillRect(f.x + 18, f.y + 26, f.w - 36, 8);
        g.fillStyle = '#ffc040'; g.fillRect(f.x + 26, f.y + 22, f.w - 52, 10);
        g.fillStyle = 'rgba(255,160,40,0.18)'; g.fillRect(f.x - 20, f.y + f.h, f.w + 40, 26);
        break;
      case 'dog':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 3);
        g.fillStyle = '#5a3a22'; g.fillRect(f.x, f.y + f.h - 5, f.w, 5);
        g.fillStyle = '#9a7a4a'; g.beginPath(); g.ellipse(f.x + 11, f.y + 8, 10, 6, 0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.ellipse(f.x + 21, f.y + 4, 5, 4, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#6a4a28'; g.fillRect(f.x + 18, f.y, 2, 4); g.fillRect(f.x + 23, f.y, 2, 4);
        g.fillStyle = '#111'; g.fillRect(f.x + 23, f.y + 3, 2, 2); g.fillRect(f.x + 26, f.y + 5, 1, 1);
        break;

      // ---- Church ----
      case 'carpet':
        g.fillStyle = f.color || '#8a1f2a'; g.fillRect(f.x, f.y, f.w, f.h);
        g.strokeStyle = '#d4af37'; g.lineWidth = 1; g.strokeRect(f.x + 2.5, f.y + 2.5, f.w - 5, f.h - 5);
        break;
      case 'altar':
        box(g, f, '#f0ecd8', '#d8d2b8', 14);
        g.fillStyle = '#d4af37'; g.fillRect(f.x + f.w / 2 - 1, f.y - 8, 2, 12); g.fillRect(f.x + f.w / 2 - 4, f.y - 5, 8, 2);
        g.fillStyle = '#fff6c0'; g.fillRect(f.x + 8, f.y - 3, 3, 6); g.fillRect(f.x + f.w - 11, f.y - 3, 3, 6);
        g.fillStyle = '#ffb040'; g.fillRect(f.x + 9, f.y - 5, 1, 2); g.fillRect(f.x + f.w - 10, f.y - 5, 1, 2);
        break;
      case 'pulpit':
        box(g, f, '#8a5a30', '#5a3a1c', 18);
        g.fillStyle = '#d4af37'; g.fillRect(f.x + 4, f.y + 3, f.w - 8, 2);
        break;
      case 'organ':
        box(g, f, '#3a2414', '#241408', 14);
        g.fillStyle = '#b8b8c0';
        for (let i = 0; i < 9; i++) g.fillRect(f.x + 4 + i * 5, f.y - 8 + Math.abs(4 - i), 3, 12 - Math.abs(4 - i));
        break;
      case 'pew':
        g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 3);
        g.fillStyle = '#5a3418'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = '#7a4a28'; g.fillRect(f.x, f.y, f.w, 4);
        g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(f.x, f.y, f.w, 1);
        break;
      case 'rope':
        g.fillStyle = '#e8e0c0'; g.fillRect(f.x, f.y - 6, 2, 26);
        g.fillStyle = '#c0392b'; for (let y = f.y - 6; y < f.y + 20; y += 4) g.fillRect(f.x, y, 2, 2);
        g.fillStyle = '#c0392b'; g.fillRect(f.x - 2, f.y + 20, 6, 6);
        break;

      // ---- School ----
      case 'desk':
        box(g, f, '#c8a060', '#8a6a3a', 6, 'rgba(255,255,255,0.3)');
        g.fillStyle = '#4a4a4a'; g.fillRect(f.x + 3, f.y + f.h - 2, 2, 5); g.fillRect(f.x + f.w - 5, f.y + f.h - 2, 2, 5);
        if (f.w < 50) { g.fillStyle = '#e8e8e0'; g.fillRect(f.x + 6, f.y + 3, 10, 6); }
        break;
      case 'lockers':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 4);
        g.fillStyle = '#4a6a8a'; g.fillRect(f.x, f.y, f.w, f.h);
        for (let x = f.x; x < f.x + f.w; x += 12) {
          g.fillStyle = '#3a5a7a'; g.fillRect(x, f.y, 1, f.h);
          g.fillStyle = '#2a3a4a'; g.fillRect(x + 3, f.y + 5, 6, 1); g.fillRect(x + 3, f.y + 8, 6, 1);
          g.fillStyle = '#d0d0d0'; g.fillRect(x + 8, f.y + 18, 2, 3);
        }
        break;
      case 'plant':
        g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(f.x + 9, f.y + 17, 9, 3, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#8a4a2a'; g.fillRect(f.x + 4, f.y + 10, 10, 8);
        g.fillStyle = '#2f7a3a';
        [[9, 4, 7], [4, 7, 5], [14, 7, 5], [9, 0, 4]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(f.x + dx, f.y + dy + 4, r, 0, Math.PI * 2); g.fill(); });
        break;

      // ---- Museum ----
      case 'tank':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 5);
        g.fillStyle = '#2a2a30'; g.fillRect(f.x, f.y, f.w, f.h + 2);
        g.fillStyle = '#2a7ab0'; g.fillRect(f.x + 3, f.y + 3, f.w - 6, f.h - 6);
        g.fillStyle = '#4aa0d8'; g.fillRect(f.x + 3, f.y + 3, f.w - 6, 5);
        g.fillStyle = '#e8a040';
        [[0.2, 0.5], [0.55, 0.3], [0.75, 0.65]].forEach(([a, b], i) => {
          const fx = f.x + f.w * a, fy = f.y + f.h * b;
          g.beginPath(); g.ellipse(fx, fy, 6, 3, 0, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.moveTo(fx + 5, fy); g.lineTo(fx + 10, fy - 3 + i); g.lineTo(fx + 10, fy + 3 - i); g.fill();
        });
        g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(f.x + 10, f.y + 8, 2, 2); g.fillRect(f.x + 14, f.y + 14, 2, 2);
        g.fillStyle = '#3a8a4a'; g.fillRect(f.x + f.w - 12, f.y + f.h - 14, 3, 10); g.fillRect(f.x + f.w - 8, f.y + f.h - 10, 3, 6);
        break;
      case 'pike':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 3, f.y + f.h, f.w, 5);
        g.fillStyle = '#5a4630'; g.fillRect(f.x, f.y + f.h - 14, f.w, 14);
        g.fillStyle = '#7a6040'; g.fillRect(f.x, f.y + f.h - 14, f.w, 3);
        g.fillStyle = '#6a8a58'; g.beginPath(); g.ellipse(f.x + f.w / 2, f.y + 14, f.w / 2 - 8, 11, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#8aa86e'; g.beginPath(); g.ellipse(f.x + f.w / 2 - 4, f.y + 10, f.w / 2 - 20, 5, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#6a8a58'; g.beginPath(); g.moveTo(f.x + f.w - 10, f.y + 14); g.lineTo(f.x + f.w, f.y + 2); g.lineTo(f.x + f.w, f.y + 26); g.fill();
        g.fillStyle = '#f0f0e0'; for (let i = 0; i < 5; i++) g.fillRect(f.x + 6 + i * 3, f.y + 16, 2, 3);
        g.fillStyle = '#111'; g.fillRect(f.x + 18, f.y + 8, 3, 3);
        g.fillStyle = '#e8e8c0'; g.fillRect(f.x + 19, f.y + 9, 1, 1);
        break;
      case 'case':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 4);
        g.fillStyle = '#4a4a52'; g.fillRect(f.x, f.y + f.h - 10, f.w, 10);
        g.fillStyle = '#a8d0e0'; g.fillRect(f.x + 1, f.y, f.w - 2, f.h - 10);
        g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(f.x + 3, f.y + 2, 6, f.h - 14);
        g.fillStyle = '#b8a888'; g.beginPath(); g.ellipse(f.x + f.w / 2, f.y + 10, 14, 4, 0, 0, Math.PI * 2); g.fill();
        g.fillRect(f.x + f.w / 2 + 12, f.y + 7, 5, 6);
        break;

      // ---- Lodge ----
      case 'bed':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 4);
        g.fillStyle = '#5a3a1c'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = '#a8a8b8'; g.fillRect(f.x + 3, f.y + 4, f.w - 6, f.h - 10);
        g.fillStyle = '#3a6aa0'; g.fillRect(f.x + 20, f.y + 4, f.w - 23, f.h - 10);
        g.fillStyle = '#f0f0f0'; g.fillRect(f.x + 5, f.y + 6, 12, 10);
        g.fillStyle = '#3a2412'; g.fillRect(f.x, f.y + f.h - 5, f.w, 5);
        break;
      case 'stove':
        box(g, f, '#2a2a2e', '#1a1a1e', 16);
        g.fillStyle = '#6a6a72'; for (let i = 0; i < 4; i++) g.fillRect(f.x + 5 + i * 8, f.y + 3, 6, 5);
        g.fillStyle = '#e8601a'; g.fillRect(f.x + 12, f.y + f.h - 10, f.w - 24, 4);
        break;
      case 'press':                                                              // bench press with its bar
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 4);
        g.fillStyle = '#8a2a2a'; g.fillRect(f.x + 10, f.y + 6, f.w - 20, f.h - 6);
        g.fillStyle = '#6a1e1e'; g.fillRect(f.x + 10, f.y + f.h - 5, f.w - 20, 5);
        g.fillStyle = '#b8b8c0'; g.fillRect(f.x - 4, f.y + 10, f.w + 8, 2);
        g.fillStyle = '#1a1a1e'; [0, 4, f.w - 7, f.w - 3].forEach((dx) => g.fillRect(f.x + dx, f.y + 3, 3, 16));
        break;
      case 'shelf':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 4);
        g.fillStyle = '#b8b8c0'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = '#8a8a94'; g.fillRect(f.x, f.y + f.h - 4, f.w, 4);
        for (let x = f.x + 4, i = 0; x < f.x + f.w - 8; x += 9, i++) {
          g.fillStyle = f.goods[i % f.goods.length]; g.fillRect(x, f.y + 3, 6, f.h - 9);
          g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 1, f.y + 3, 1, f.h - 9);
        }
        break;
      case 'machine':
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(f.x + 2, f.y + f.h, f.w, 4);
        g.fillStyle = '#3a6a4a'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = '#1a1a1a'; g.fillRect(f.x + 8, f.y + 8, 22, 18);
        g.fillStyle = '#6aff8a'; g.fillRect(f.x + 36, f.y + 8, 10, 6);
        g.fillStyle = '#d0d0d0'; g.fillRect(f.x + 36, f.y + 20, 10, 12);
        break;
      case 'cell':
        g.fillStyle = '#4a4f58'; g.fillRect(f.x, f.y, f.w, f.h);
        g.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = f.y; y < f.y + f.h; y += 8) g.fillRect(f.x, y, f.w, 1);
        break;
      case 'bars':
        g.fillStyle = '#8a8f98';
        if (f.w > f.h) { for (let x = f.x; x < f.x + f.w; x += 6) g.fillRect(x, f.y - 6, 2, f.h + 10); g.fillRect(f.x, f.y - 6, f.w, 2); }
        else { for (let y = f.y; y < f.y + f.h; y += 6) g.fillRect(f.x - 2, y, f.w + 4, 2); g.fillRect(f.x, f.y, 2, f.h); }
        break;
      case 'skis':
        g.fillStyle = '#3a2414'; g.fillRect(f.x, f.y + 6, f.w, 3); g.fillRect(f.x, f.y + 16, f.w, 3);
        ['#c0392b', '#2f6db0', '#e0b02a', '#2e7d32'].forEach((c, i) => {
          g.fillStyle = c; g.fillRect(f.x + 8 + i * 20, f.y - 4, 5, f.h + 4);
          g.fillStyle = '#222'; g.fillRect(f.x + 8 + i * 20, f.y - 4, 5, 3);
        });
        break;
    }
  }

  function bakeFloor(g, I, rng) {
    const top = 40;
    if (I.floor === 'stone') {
      g.fillStyle = '#8a8478'; g.fillRect(0, 0, I.w, I.h);
      g.fillStyle = 'rgba(0,0,0,0.2)';
      for (let y = top; y < I.h; y += 24) g.fillRect(0, y, I.w, 1);
      for (let y = top; y < I.h; y += 24) for (let x = ((y / 24) % 2) * 20; x < I.w; x += 40) g.fillRect(x, y, 1, 24);
      speckle(g, rng, { x: 0, y: top, w: I.w, h: I.h - top }, ['#7a7468', '#9a9488'], 700, 2, 1);
    } else if (I.floor === 'lino') {
      g.fillStyle = '#b9b394'; g.fillRect(0, 0, I.w, I.h);
      for (let y = top; y < I.h; y += 16) for (let x = ((y / 16) % 2) * 16; x < I.w; x += 32) { g.fillStyle = '#aaa486'; g.fillRect(x, y, 16, 16); }
    } else if (I.floor === 'tile') {
      g.fillStyle = '#8fa3aa'; g.fillRect(0, 0, I.w, I.h);
      g.fillStyle = 'rgba(0,0,0,0.12)';
      for (let y = top; y < I.h; y += 16) g.fillRect(0, y, I.w, 1);
      for (let x = 0; x < I.w; x += 16) g.fillRect(x, top, 1, I.h - top);
      speckle(g, rng, { x: 0, y: top, w: I.w, h: I.h - top }, ['#9ab0b8', '#80969e'], 400, 2, 1);
    } else {
      g.fillStyle = '#7a5230'; g.fillRect(0, 0, I.w, I.h);
      for (let y = top; y < I.h; y += 8) {
        g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, y, I.w, 1);
        for (let x = ((y / 8) % 2) * 30; x < I.w; x += 60) g.fillRect(x, y, 1, 8);
      }
      speckle(g, rng, { x: 0, y: top, w: I.w, h: I.h - top }, ['#6a4526', '#8a5e38'], 900, 2, 1);
    }
  }

  function wallBase(g, I, color, lines) {
    g.fillStyle = color; g.fillRect(0, 0, I.w, 40);
    if (lines) { g.fillStyle = 'rgba(0,0,0,0.2)'; for (let y = 4; y < 38; y += 6) g.fillRect(0, y, I.w, 1); }
    g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 36, I.w, 4);
  }

  function windowPane(g, x, y, w, h, sky) {
    g.fillStyle = '#2a190c'; g.fillRect(x - 2, y - 2, w + 4, h + 4);
    g.fillStyle = sky || '#bfe0f5'; g.fillRect(x, y, w, h);
    g.fillStyle = '#2a190c'; g.fillRect(x + w / 2 - 1, y, 2, h); g.fillRect(x, y + h / 2 - 1, w, 2);
    g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x + 1, y + 1, 4, h - 2);
  }

  // Back-wall decoration per interior id.
  const decor = {
    europub(g, I, rng) {
      g.fillStyle = '#4a2f1c'; g.fillRect(0, 0, I.w, 40);
      g.fillStyle = '#5a3a26';
      for (let x = 0; x < I.w; x += 12) g.fillRect(x, 0, 10, 40);
      g.fillStyle = '#2a190c'; g.fillRect(0, 36, I.w, 4);
      g.fillStyle = '#a8c8d8'; g.fillRect(30, 6, 70, 22);                     // mirror
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(34, 8, 14, 18);
      g.strokeStyle = '#2a190c'; g.strokeRect(29.5, 5.5, 71, 23);
      g.fillStyle = '#3a2414'; g.fillRect(120, 14, 150, 3); g.fillRect(120, 28, 150, 3);  // shelves
      bottles(g, 124, 6, 24, rng);
      bottles(g, 124, 20, 24, rng);
      g.fillStyle = '#111'; g.fillRect(290, 6, 84, 24);                       // neon
      g.strokeStyle = '#ffd84a'; g.strokeRect(290.5, 6.5, 83, 23);
      g.fillStyle = '#ffd84a'; g.font = 'bold 12px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('KERIHOVI', 332, 19);
      g.fillStyle = '#2a2a2a'; g.fillRect(386, 6, 46, 26);                    // menu board
      g.strokeStyle = '#8a5a30'; g.strokeRect(386.5, 6.5, 45, 25);
      g.fillStyle = '#e8e8e8'; g.font = 'bold 7px monospace';
      g.fillText('PITSA', 409, 14); g.fillText('+ OLUT', 409, 24);
      g.fillStyle = '#111'; g.beginPath(); g.arc(452, 20, 11, 0, Math.PI * 2); g.fill();   // dartboard
      g.fillStyle = '#c0392b'; g.beginPath(); g.arc(452, 20, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#e8e0c0'; g.beginPath(); g.arc(452, 20, 5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2e7d32'; g.beginPath(); g.arc(452, 20, 2, 0, Math.PI * 2); g.fill();
    },
    koira(g, I, rng) {
      wallBase(g, I, '#5a3a22', true);
      windowPane(g, 40, 6, 36, 24, '#7aa0c0');
      g.fillStyle = '#8a2a2a'; g.fillRect(36, 4, 8, 28); g.fillRect(72, 4, 8, 28);   // curtains
      g.fillStyle = '#e8dcc0'; g.fillRect(110, 8, 110, 20);                         // sign
      g.strokeStyle = '#2a190c'; g.strokeRect(110.5, 8.5, 109, 19);
      g.fillStyle = '#2a190c'; g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('KERMAKANNU', 165, 18);
      // antlers
      g.strokeStyle = '#d8c8a0'; g.lineWidth = 2;
      [[300, 26], [440, 26]].forEach(([x, y]) => {
        g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8, y - 14); g.moveTo(x - 4, y - 6); g.lineTo(x - 12, y - 8);
        g.moveTo(x, y); g.lineTo(x + 8, y - 14); g.moveTo(x + 4, y - 6); g.lineTo(x + 12, y - 8); g.stroke();
      });
      g.lineWidth = 1;
    },
    kirkko(g, I, rng) {
      wallBase(g, I, '#e0d8bc', false);
      [[60, '#c0392b'], [130, '#2f6db0'], [330, '#2e7d32'], [400, '#e0b02a']].forEach(([x, c]) => {
        g.fillStyle = '#6a6254'; g.fillRect(x - 2, 4, 24, 32);
        g.fillStyle = c; g.fillRect(x, 8, 20, 26);
        g.beginPath(); g.arc(x + 10, 9, 10, Math.PI, 0); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 3, 10, 4, 22);
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x + 9, 6, 2, 28);
      });
      g.fillStyle = '#d4af37';                                                      // cross
      g.fillRect(239, 4, 3, 22); g.fillRect(232, 10, 17, 3);
    },
    koulu(g, I, rng) {
      wallBase(g, I, '#d8d2b0', false);
      g.fillStyle = '#6a4a2a'; g.fillRect(145, 4, 190, 30);                         // board frame
      g.fillStyle = '#2f4f3f'; g.fillRect(148, 7, 184, 24);
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 1;
      g.font = 'bold 7px monospace'; g.fillStyle = 'rgba(255,255,255,0.85)'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('MATIKKA: 2+2 = ???', 195, 13);
      // chalk caricature of the principal (cleared later via q.rehtori)
      g.beginPath(); g.arc(285, 19, 9, 0, Math.PI * 2); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(281, 17, 2, 2); g.fillRect(287, 17, 2, 2);
      g.beginPath(); g.arc(285, 22, 4, 0.2, Math.PI - 0.2); g.stroke();
      g.fillText('IJAS', 310, 14);
      g.fillStyle = '#e8e0a0'; g.beginPath(); g.arc(360, 18, 10, 0, Math.PI * 2); g.fill();   // clock
      g.strokeStyle = '#222'; g.beginPath(); g.moveTo(360, 18); g.lineTo(360, 11); g.moveTo(360, 18); g.lineTo(365, 20); g.stroke();
      g.fillStyle = '#2f6db0'; g.fillRect(410, 6, 40, 24); g.fillStyle = '#fff'; g.fillRect(424, 6, 6, 24); g.fillRect(410, 15, 40, 6); // flag
    },
    kalamuseo(g, I, rng) {
      wallBase(g, I, '#4f6f80', false);
      g.fillStyle = '#2a7ab0'; g.fillRect(150, 6, 180, 26);
      g.strokeStyle = '#e8e8d0'; g.strokeRect(150.5, 6.5, 179, 25);
      g.fillStyle = '#e8e8d0'; g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('JÄRVIKALASTUSMUSEO', 240, 19);
      [[16], [455]].forEach(([x]) => { g.fillStyle = '#e8e8d0'; g.beginPath(); g.ellipse(x + 4, 20, 10, 5, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.moveTo(x + 12, 20); g.lineTo(x + 18, 14); g.lineTo(x + 18, 26); g.fill(); });
    },
    kmarket(g, I, rng) {
      wallBase(g, I, '#d8d4c8', false);
      g.fillStyle = '#c8262a'; g.fillRect(0, 0, I.w, 7);
      g.fillStyle = '#fff'; g.font = 'bold 10px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('K-MARKET', 240, 22);
      g.font = '7px monospace'; g.fillStyle = '#c8262a'; g.fillText('Päivän tarjous: olut. Aina.', 300, 33);
    },
    liikuntahalli(g, I, rng) {
      wallBase(g, I, '#c9c4b4', false);
      for (let x = 196; x < 280; x += 30) { g.fillStyle = '#8a6030'; g.fillRect(x, 4, 2, 34); g.fillRect(x + 26, 4, 2, 34); for (let y = 7; y < 38; y += 5) g.fillRect(x, y, 28, 2); }   // wall bars
      g.fillStyle = '#fff'; g.fillRect(138, 5, 40, 24); g.strokeStyle = '#c0392b'; g.strokeRect(150.5, 14.5, 15, 10);      // basketball board
      g.fillStyle = '#e8601a'; g.fillRect(151, 29, 14, 2); g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 4; i++) g.fillRect(152 + i * 4, 31, 1, 7);
      g.strokeStyle = 'rgba(255,255,255,0.7)'; g.strokeRect(108.5, 41.5, 100, 70); g.beginPath(); g.arc(158, 112, 24, 0, Math.PI); g.stroke();   // court lines
      g.strokeStyle = 'rgba(47,109,176,0.7)'; g.strokeRect(24.5, 50.5, 246, 170);
      g.fillStyle = '#e8601a'; g.beginPath(); g.arc(184, 124, 5, 0, Math.PI * 2); g.fill(); g.fillStyle = '#7a300c'; g.fillRect(179, 124, 10, 1); g.fillRect(184, 119, 1, 10);
      g.fillStyle = '#2f4f9a'; g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('EI ULKOKENKIÄ', 350, 18);
    },
    marino(g, I, rng) {
      wallBase(g, I, '#dcc9a0', false);
      g.fillStyle = '#2e6a4a'; g.fillRect(0, 0, I.w, 6);
      g.fillStyle = '#fff'; g.fillRect(190, 10, 84, 22); g.fillStyle = '#2e6a4a'; g.fillRect(190, 10, 6, 22); g.fillStyle = '#c0392b'; g.fillRect(268, 10, 6, 22);
      g.fillStyle = '#2a2a2a'; g.font = 'bold 12px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('MARINO', 232, 22);
      g.fillStyle = '#6a4a2a'; g.fillRect(310, 16, 130, 3); g.fillRect(310, 30, 130, 3); bottles(g, 314, 8, 20, rng); bottles(g, 314, 22, 20, rng);
      windowPane(g, 30, 7, 40, 24, '#9ac4dc'); windowPane(g, 130, 7, 40, 24, '#9ac4dc');
    },
    poliisiasema(g, I, rng) {
      wallBase(g, I, '#aab4be', false);
      g.fillStyle = '#2f4f9a'; g.fillRect(0, 0, I.w, 6);
      g.fillStyle = '#e8e0c0'; g.fillRect(190, 6, 100, 26);                         // notice board
      g.strokeStyle = '#6a4a2a'; g.strokeRect(190.5, 6.5, 99, 25);
      g.fillStyle = '#2a2a2a'; g.font = 'bold 7px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('ETSINTÄKUULUTETTU', 240, 12);
      g.fillStyle = '#e8b78a'; g.fillRect(203, 18, 10, 11); g.fillStyle = '#3a2a1a'; g.fillRect(202, 16, 12, 4);   // Rami's face
      g.fillStyle = '#1a1a1a'; g.fillRect(205, 22, 2, 2); g.fillRect(210, 22, 2, 2); g.fillRect(206, 26, 5, 1);
      g.fillStyle = '#2a2a2a'; g.fillText('SUNTIO RAMI', 253, 23);
      g.fillStyle = '#e8e0a0'; g.beginPath(); g.arc(120, 18, 10, 0, Math.PI * 2); g.fill();   // clock
      g.strokeStyle = '#222'; g.beginPath(); g.moveTo(120, 18); g.lineTo(120, 11); g.moveTo(120, 18); g.lineTo(125, 19); g.stroke();
      g.fillStyle = '#2f6db0'; g.fillRect(360, 6, 40, 24); g.fillStyle = '#fff'; g.fillRect(374, 6, 6, 24); g.fillRect(360, 15, 40, 6);
    },
    terveyskeskus(g, I, rng) {
      wallBase(g, I, '#d9e4e2', false);
      g.fillStyle = '#2f8a7a'; g.fillRect(0, 0, I.w, 6);
      g.fillStyle = '#fff'; g.fillRect(222, 8, 36, 26);                             // green cross sign
      g.fillStyle = '#1f9a4a'; g.fillRect(236, 11, 8, 20); g.fillRect(228, 19, 24, 8);
      g.fillStyle = '#e8e0a0'; g.beginPath(); g.arc(120, 18, 10, 0, Math.PI * 2); g.fill();   // clock
      g.strokeStyle = '#222'; g.beginPath(); g.moveTo(120, 18); g.lineTo(120, 11); g.moveTo(120, 18); g.lineTo(125, 19); g.stroke();
      g.fillStyle = '#fff'; g.fillRect(310, 8, 70, 24);                             // eye chart
      g.fillStyle = '#222'; g.font = 'bold 8px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('E', 345, 14); g.font = '5px monospace'; g.fillText('PO HFRZ', 345, 22); g.font = '3px monospace'; g.fillText('KERIMAKI KERIMAKI', 345, 28);
    },
  };

  function bakeInterior(I) {
    if (I.id === 'asunto') return bakeFlat(I);
    const c = document.createElement('canvas');
    c.width = I.w; c.height = I.h;
    const g = c.getContext('2d');
    const rng = U.rng(4242);

    bakeFloor(g, I, rng);
    if (I.id === 'europub') {
      g.fillStyle = '#7a2a2a'; g.fillRect(200, 226, 80, 32);                        // rug by the door
      g.strokeStyle = '#c8a040'; g.strokeRect(203.5, 229.5, 73, 25);
    }
    (decor[I.id] || decor.europub)(g, I, rng);
    if (I.id === 'europub') {                                                       // dartboard on the north wall
      const bx = 448, by = 22;
      [[13, '#222'], [11, '#e8e0c0'], [8, '#c22'], [6, '#222'], [3, '#1a8a3a'], [1.5, '#d12']].forEach(([r, c]) => { g.fillStyle = c; g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2); g.fill(); });
    }

    // Side walls and bottom wall with door gap
    g.fillStyle = I.id === 'kirkko' ? '#cfc6a8' : (I.id === 'kalamuseo' ? '#3f5f70' : (I.id === 'koulu' ? '#c4bd9a' : (I.id === 'poliisiasema' ? '#8a96a2' : (I.id === 'terveyskeskus' ? '#aebfbc' : (I.id === 'liikuntahalli' ? '#a8a492' : (I.id === 'marino' ? '#b8a478' : '#4a2f1c'))))));
    I.walls.forEach(w => { if (w.y > 0 || w.w < I.w) g.fillRect(w.x, w.y, w.w, w.h); });
    g.fillStyle = 'rgba(0,0,0,0.3)';
    g.fillRect(10, 40, 4, I.h - 82); g.fillRect(I.w - 14, 40, 4, I.h - 82);
    g.fillStyle = 'rgba(255,240,180,0.25)'; g.fillRect(220, 244, 40, 14);            // door light
    g.fillStyle = '#ffe08a'; g.fillRect(220, 262, 40, 8);

    I.furniture.forEach(f => drawFurniture(g, f, rng));
    return c;
  }

  const bakedInt = {};

  // The changing room where the game starts: a black screen with one small lit room (see world.js `asunto`).
  function bakeFlat(I) {
    const c = document.createElement('canvas');
    c.width = I.w; c.height = I.h;
    const out = c.getContext('2d');
    const tmp = document.createElement('canvas');
    tmp.width = I.w; tmp.height = I.h;
    const g = tmp.getContext('2d');
    const rng = U.rng(777), R = I.room;
    g.fillStyle = '#0a0806'; g.fillRect(0, 0, I.w, I.h);
    // Rubber matting, worn by skates
    g.fillStyle = '#5c6468'; g.fillRect(R.x, R.y, R.w, R.h);
    for (let y = 78; y < R.y + R.h; y += 7) { g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(R.x, y, R.w, 1); for (let x = R.x + ((y / 7) % 2) * 26; x < R.x + R.w; x += 52) g.fillRect(x, y, 1, 7); }
    speckle(g, rng, { x: R.x, y: 78, w: R.w, h: R.h - 18 }, ['#4e565a', '#6c757a'], 260, 3, 1);
    // Shower tiles
    g.fillStyle = '#b8cdd2'; g.fillRect(R.x + 4, 78, 76, 46);
    g.fillStyle = 'rgba(0,0,0,0.1)';
    for (let x = R.x + 4; x < R.x + 80; x += 8) g.fillRect(x, 78, 1, 46);
    for (let y = 78; y < 124; y += 8) g.fillRect(R.x + 4, y, 76, 1);
    g.fillStyle = '#9ab4ba'; g.fillRect(134, 92, 28, 24);                        // shower tray with its drain
    g.fillStyle = '#4a5a60'; g.fillRect(146, 103, 5, 4);
    g.fillStyle = '#8a9498'; g.fillRect(147, 78, 2, 9); g.fillRect(144, 86, 8, 3);  // shower head
    g.fillStyle = 'rgba(120,180,220,0.6)'; for (let i = 0; i < 5; i++) g.fillRect(145 + i * 2, 91 + (i * 5) % 9, 1, 3);
    // The sauna corner: wooden floor and a low wall
    g.fillStyle = '#9a7048'; g.fillRect(R.x + 4, 160, 92, R.y + R.h - 160);
    g.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = 166; y < R.y + R.h; y += 6) g.fillRect(R.x + 4, y, 92, 1);
    g.fillStyle = '#6a4a2c'; g.fillRect(R.x + 4, 158, 92, 3);
    // Team logo on the mat and the door mat
    g.strokeStyle = '#c8b070'; g.lineWidth = 2; g.beginPath(); g.arc(224, 150, 13, 0, Math.PI * 2); g.stroke(); g.lineWidth = 1;
    g.fillStyle = '#c8b070'; g.font = 'bold 10px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(448, 0); g.scale(-1, 1); g.fillText('KeP', 224, 151); g.restore();
    g.fillStyle = '#5a4630'; g.fillRect(226, 196, 28, 12);
    // North wall face
    g.fillStyle = '#c9bfa3'; g.fillRect(R.x, R.y, R.w, 18);
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(R.x, R.y + 14, R.w, 4);
    g.fillStyle = '#a9c9dd'; g.fillRect(236, 64, 36, 10);                        // window over the bench
    g.fillStyle = '#e8f4fa'; g.fillRect(238, 66, 14, 6);
    g.fillStyle = '#6a5a40'; g.fillRect(253, 64, 2, 10);
    g.fillStyle = '#8a1a1a'; g.fillRect(212, 62, 28, 12);                        // faded team photo
    g.fillStyle = '#f0e0b0'; g.fillRect(214, 64, 24, 8);
    // Walls and bathroom partition
    g.fillStyle = '#b0a688';
    g.fillRect(188, 78, 6, 46); g.fillRect(112, 118, 34, 6); g.fillRect(170, 118, 24, 6);   // shower partition
    for (let x = 236; x < 296; x += 12) { g.fillStyle = '#4a3a28'; g.fillRect(x, 76, 2, 4); }          // coat hooks
    g.fillStyle = '#b8884c'; g.fillRect(282, 62, 2, 30); g.fillRect(287, 62, 2, 30); g.fillRect(278, 90, 6, 2); g.fillRect(289, 90, 6, 2);   // hockey sticks
    g.fillStyle = '#7a6a50';                                                      // room outline
    g.fillRect(R.x - 4, R.y, 4, R.h); g.fillRect(R.x + R.w, R.y, 4, R.h);
    g.fillRect(R.x, R.y + R.h, 112, 4); g.fillRect(260, R.y + R.h, 112, 4);
    // Door gap: a door in a frame, with a hole where the handle should be
    g.fillStyle = '#4a3220'; g.fillRect(220, 204, 40, 6);
    g.fillStyle = '#7a5230'; g.fillRect(222, 205, 36, 5);
    g.fillStyle = '#2a190c'; g.fillRect(250, 207, 3, 3);
    // The art above is drawn with the shower on the left; the room itself is mirrored.
    out.translate(I.w, 0); out.scale(-1, 1); out.drawImage(tmp, 0, 0); out.setTransform(1, 0, 0, 1, 0, 0);
    I.furniture.forEach(f => drawFurniture(out, f, rng));
    const rk = I.props.find(p => p.id === 'kaappi');                              // Rami's own locker, with a code lock
    out.fillStyle = '#b08a3a'; out.fillRect(rk.x - 6, 78, 12, 30);
    out.fillStyle = '#2a2a2a'; out.fillRect(rk.x - 3, 92, 6, 7); out.fillStyle = '#7adf7a'; out.fillRect(rk.x - 2, 93, 4, 2);
    out.fillStyle = '#f4ecc8'; out.fillRect(rk.x - 4, 82, 8, 5); out.fillStyle = '#222'; out.fillRect(rk.x - 3, 84, 6, 1);
    return c;
  }

  function bake(W) {
    const c = document.createElement('canvas');
    c.width = W.w; c.height = W.h;
    const g = c.getContext('2d');
    const rng = U.rng(777);

    // Grass
    g.fillStyle = '#5b9140';
    g.fillRect(0, 0, W.w, W.h);
    const all = { x: 0, y: 0, w: W.w, h: W.h };
    speckle(g, rng, all, ['#528636', '#68a04a', '#4f8233'], 16000, 2, 2);
    speckle(g, rng, all, ['#f0e060', '#ffffff', '#e08080'], 500, 1, 1);
    // Flower meadows: little clusters of stems and heads (roads, ground and buildings are painted over them later)
    const heads = ['#f2e050', '#ffffff', '#e8648a', '#9a6ae0', '#f08a30', '#6ab0f0'];
    for (let p = 0; p < 150; p++) {
      const cx = rng() * W.w, cy = rng() * W.h, col = heads[(rng() * heads.length) | 0], rad = 14 + rng() * 34, n = 8 + ((rng() * 16) | 0);
      for (let i = 0; i < n; i++) {
        const a = rng() * Math.PI * 2, d = rng() * rad, x = Math.round(cx + Math.cos(a) * d), y = Math.round(cy + Math.sin(a) * d * 0.7);
        g.fillStyle = '#3f7a2c'; g.fillRect(x, y + 1, 1, 3);
        g.fillStyle = rng() < 0.75 ? col : heads[(rng() * heads.length) | 0]; g.fillRect(x - 1, y - 1, 3, 2); g.fillRect(x, y - 2, 1, 4);
        g.fillStyle = '#f6d44a'; g.fillRect(x, y - 1, 1, 1);
      }
    }

    W.ground.forEach(z => drawGround(g, z, rng));

    // The anthill (you may wake up in it)
    const ah = W.anthill;
    // Tall mound: dark shadow, layered dome, needles, entrance holes and ants.
    g.fillStyle = 'rgba(0,0,0,0.28)'; g.beginPath(); g.ellipse(ah.x + 4, ah.y + 8, 36, 10, 0, 0, Math.PI * 2); g.fill();
    const dome = (rx, ry, oy, col) => {
      g.fillStyle = col; g.beginPath();
      g.ellipse(ah.x, ah.y + 6 - oy, rx, ry, 0, Math.PI, Math.PI * 2);
      g.ellipse(ah.x, ah.y + 6 - oy, rx, 9, 0, 0, Math.PI);
      g.fill();
    };
    dome(32, 30, 0, '#4e3320');
    dome(28, 26, 1, '#6a4a2a');
    dome(21, 19, 4, '#80603a');
    dome(12, 10, 9, '#957449');
    for (let i = 0; i < 160; i++) {
      const dx = rng() * 2 - 1, dy = rng();
      if (dx * dx + dy * dy > 0.95) continue;
      g.fillStyle = rng() < 0.5 ? '#2a1a0c' : (rng() < 0.5 ? '#b08a58' : '#5a3c20');
      g.fillRect((ah.x + dx * 29) | 0, (ah.y + 6 - dy * 27) | 0, rng() < 0.3 ? 3 : 1, 1);
    }
    g.fillStyle = '#1a0f06';
    g.fillRect(ah.x - 6, ah.y - 4, 5, 3); g.fillRect(ah.x + 8, ah.y, 4, 3); g.fillRect(ah.x - 16, ah.y + 3, 4, 2);
    g.fillStyle = '#000';
    for (let i = 0; i < 40; i++) {
      const dx = rng() * 2 - 1, dy = rng();
      g.fillRect((ah.x + dx * 36) | 0, (ah.y + 8 - dy * 6) | 0, 1, 1);
    }

    // Roads: dark border, gravel body, wheel tracks
    const bent = W.roads.filter(r => r.pts), straight = W.roads.filter(r => !r.pts);
    straight.forEach(r => { g.fillStyle = '#7f7765'; g.fillRect(r.x - 1, r.y - 1, r.w + 2, r.h + 2); });
    drawBentRoads(g, bent, rng);
    straight.forEach(r => {
      g.fillStyle = '#a39a86';
      g.fillRect(r.x, r.y, r.w, r.h);
      speckle(g, rng, r, ['#928a77', '#b3aa95', '#8a8270'], (r.w * r.h) / 22, 2, 1);
      g.fillStyle = 'rgba(0,0,0,0.07)';
      if (r.w > r.h) {
        g.fillRect(r.x, r.y + Math.floor(r.h / 3), r.w, 2);
        g.fillRect(r.x, r.y + Math.floor((2 * r.h) / 3), r.w, 2);
      } else {
        g.fillRect(r.x + Math.floor(r.w / 3), r.y, 2, r.h);
        g.fillRect(r.x + Math.floor((2 * r.w) / 3), r.y, 2, r.h);
      }
    });

    // Lake: sandy shore first, then water
    W.water.forEach(r => { g.fillStyle = '#d6c08a'; g.fillRect(r.x - 6, r.y - 6, r.w + 12, r.h + 12); });
    W.water.forEach(r => {
      g.fillStyle = '#2d6aa8';
      g.fillRect(r.x, r.y, r.w, r.h);
      speckle(g, rng, r, ['#4b8cc8', '#2a62a0'], (r.w * r.h) / 120, 6, 1);
    });

    drawIsland(g, rng);
    drawPier(g, rng);

    // Swimming spots
    W.swim.forEach(s => {
      if (s.dirty) {
        g.fillStyle = '#8a7a4c'; g.fillRect(s.x - 3, s.y - 3, s.w + 6, s.h + 6);       // muddy bank
        g.fillStyle = '#587a64'; g.fillRect(s.x, s.y, s.w, s.h);                        // murky water
        speckle(g, rng, s, ['#6a8f78', '#46685a', '#7a9a7a'], (s.w * s.h) / 30, 4, 1);
      } else if (s.lake) {
        // Shallow water that opens into the lake on its south side, with the beach north of it.
        g.fillStyle = '#e4d29a'; g.fillRect(s.x - 8, s.y - 10, s.w + 16, 30); g.fillRect(s.x - 20, s.y - 26, s.w + 30, 24);
        g.fillStyle = '#58a6dc'; g.fillRect(s.x, s.y, s.w, s.h);
        speckle(g, rng, s, ['#6ab8ec', '#4a96cc'], (s.w * s.h) / 90, 5, 1);
        g.fillStyle = '#d83a3a'; g.fillRect(s.x + 24, s.y + 10, 3, 3); g.fillRect(s.x + 56, s.y + 50, 3, 3);   // buoys
        g.fillStyle = '#fff'; g.fillRect(s.x + 25, s.y + 11, 1, 1); g.fillRect(s.x + 57, s.y + 51, 1, 1);
      } else {
        g.fillStyle = '#e4d29a'; g.beginPath(); g.ellipse(s.x + s.w / 2, s.y + s.h / 2, s.w / 2 + 12, s.h / 2 + 10, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#3a8ac4'; g.beginPath(); g.ellipse(s.x + s.w / 2, s.y + s.h / 2, s.w / 2, s.h / 2, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#58a6dc'; g.beginPath(); g.ellipse(s.x + s.w / 2 - 6, s.y + s.h / 2 - 6, s.w / 2 - 22, s.h / 2 - 20, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#d83a3a'; g.fillRect(s.x + 20, s.y + 10, 3, 3); g.fillRect(s.x + 40, s.y + 4, 3, 3);   // buoys
        g.fillStyle = '#fff'; g.fillRect(s.x + 21, s.y + 11, 1, 1); g.fillRect(s.x + 41, s.y + 5, 1, 1);
      }
    });
    g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    // Bridges over Jouhenjoki: planks with rails
    W.bridges.forEach(b => {
      g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(b.x + 2, b.y + 4, b.w, b.h);
      g.fillStyle = '#7a5a36'; g.fillRect(b.x, b.y, b.w, b.h);
      const along = b.w >= b.h;
      for (let i = 0; i < (along ? b.w : b.h); i += 5) {
        g.fillStyle = (i / 5) % 2 ? '#8a6a42' : '#6e5030';
        if (along) g.fillRect(b.x + i, b.y + 2, 4, b.h - 4); else g.fillRect(b.x + 2, b.y + i, b.w - 4, 4);
      }
      g.fillStyle = '#4a3420';
      if (along) { g.fillRect(b.x, b.y, b.w, 3); g.fillRect(b.x, b.y + b.h - 3, b.w, 3); } else { g.fillRect(b.x, b.y, 3, b.h); g.fillRect(b.x + b.w - 3, b.y, 3, b.h); }
    });
    g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    W.labels.forEach(({ text: t, x, y }) => {
      const tw = t.length * 5.4 + 8;
      g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(x - tw / 2, y - 6, tw, 12);
      g.fillStyle = '#f4ecc8'; g.fillText(t, x, y);
    });

    // Building shadows then buildings
    W.buildings.concat(W.houses).forEach(b => {
      g.fillStyle = 'rgba(0,0,0,0.25)';
      g.fillRect(b.x + 5, b.y + 6, b.w, b.h);
    });
    W.houses.forEach(b => drawHouse(g, Object.assign({ wallRatio: 0.5 }, b)));
    W.buildings.forEach(b => {
      switch (b.style) {
        case 'church': drawChurch(g, b); break;
        case 'stands': drawStands(g, b); break;
        case 'pub': drawPub(g, b); break;
        case 'museum': drawMuseum(g, b); break;
        case 'school': drawSchool(g, b); break;
        default: drawHouse(g, b);
      }
    });
    W.buildings.forEach(b => label(g, b));

    baked = c;
    Object.keys(W.interiors).forEach(id => { bakedInt[id] = bakeInterior(W.interiors[id]); });
  }

  // The pier behind the museum (the boat is drawn live, see drawBoats).
  function drawPier(g, rng) {
    const W = GTK.world, p = W.pier, b = W.boat;
    g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(p.x + 3, p.y + 6, p.w, p.h);
    g.fillStyle = '#7a5a36'; g.fillRect(p.x, p.y, p.w, p.h);
    for (let x = p.x; x < p.x + p.w; x += 5) {
      g.fillStyle = ((x - p.x) / 5) % 2 ? '#8a6a42' : '#6e5030';
      g.fillRect(x, p.y + 1, 4, p.h - 2);
    }
    g.fillStyle = '#4a3420'; g.fillRect(p.x, p.y, p.w, 2); g.fillRect(p.x, p.y + p.h - 2, p.w, 2);
    g.fillStyle = '#3a2814';
    for (let dx = 4; dx < p.w; dx += 30) { g.fillRect(p.x + dx, p.y - 3, 3, 5); g.fillRect(p.x + dx, p.y + p.h - 2, 3, 5); }
    // Hot dog wrappers floating by the boat (Tuula's twelve sausages)
    for (let i = 0; i < 7; i++) {
      g.fillStyle = i % 2 ? '#f0e8d8' : '#c0392b';
      g.fillRect(b.x - 30 + ((rng() * 62) | 0), b.y - 16 + ((rng() * 32) | 0), 3, 2);
    }
  }

  // Nuotiosaari: sand rim, grass, a ring of stones, log seats and a kettle (baked once).
  function drawIsland(g, rng) {
    const I = GTK.world.island, cf = GTK.world.campfire;
    g.fillStyle = '#d6c08a'; g.fillRect(I.x - 2, I.y - 2, I.w + 4, I.h + 4);
    g.fillStyle = '#5b9140'; g.fillRect(I.x + 4, I.y + 4, I.w - 8, I.h - 8);
    speckle(g, rng, { x: I.x + 4, y: I.y + 4, w: I.w - 8, h: I.h - 8 }, ['#528636', '#68a04a', '#4f8233', '#7ab556'], 260, 2, 2);
    // repaint the four chamfered corners as water with a sandy edge
    [[I.x, I.y, 1, 1], [I.x + I.w - 16, I.y, -1, 1], [I.x, I.y + I.h - 16, 1, -1], [I.x + I.w - 16, I.y + I.h - 16, -1, -1]].forEach(([x, y, sx, sy]) => {
      g.fillStyle = '#d6c08a'; g.fillRect(x - (sx < 0 ? 3 : 0), y - (sy < 0 ? 3 : 0), 19, 19);
      g.fillStyle = '#2d6aa8'; g.fillRect(x, y, 16, 16);
      speckle(g, rng, { x, y, w: 16, h: 16 }, ['#4b8cc8', '#2a62a0'], 3, 4, 1);
    });
    // bare earth around the fire
    g.fillStyle = '#7a6244'; g.beginPath(); g.ellipse(cf.x, cf.y + 3, 26, 16, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#6a5438'; g.beginPath(); g.ellipse(cf.x, cf.y + 3, 18, 11, 0, 0, Math.PI * 2); g.fill();
    // ring of stones
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2, sx = cf.x + Math.cos(a) * 11, sy = cf.y + 3 + Math.sin(a) * 6;
      g.fillStyle = '#4a4a4e'; g.fillRect(sx - 2, sy - 1, 5, 4);
      g.fillStyle = '#8a8a90'; g.fillRect(sx - 2, sy - 2, 5, 2);
    }
    g.fillStyle = '#2a2018'; g.beginPath(); g.ellipse(cf.x, cf.y + 3, 8, 4, 0, 0, Math.PI * 2); g.fill();   // old ashes
    // log seats
    const log = (x, y, w) => { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x + 1, y + 5, w, 2); g.fillStyle = '#6a4a28'; g.fillRect(x, y, w, 5); g.fillStyle = '#8a6a3c'; g.fillRect(x, y, w, 2); g.fillStyle = '#c8a070'; g.fillRect(x, y + 1, 2, 3); };
    log(cf.x - 40, cf.y + 4, 20); log(cf.x + 18, cf.y - 12, 22);
    // a tin kettle and a pile of sausage wrappers
    g.fillStyle = '#5a6068'; g.fillRect(cf.x + 14, cf.y + 10, 6, 5); g.fillStyle = '#8a9098'; g.fillRect(cf.x + 14, cf.y + 10, 6, 1); g.fillRect(cf.x + 20, cf.y + 11, 2, 1);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#f0e8d8' : '#c0392b'; g.fillRect(cf.x + 22 + ((rng() * 26) | 0), cf.y + 8 + ((rng() * 12) | 0), 3, 2); }
    // a rusty fishing rod stuck in the sand
    g.strokeStyle = '#6a4a28'; g.lineWidth = 1; g.beginPath(); g.moveTo(cf.x - 52, cf.y + 24); g.lineTo(cf.x - 40, cf.y + 4); g.stroke();
    g.strokeStyle = '#d8cfa0'; g.beginPath(); g.moveTo(cf.x - 40, cf.y + 4); g.lineTo(cf.x - 36, cf.y + 20); g.stroke();
  }

  // The boat: shadow on the water, hull, planks, oars. `sunk` shows only the bow above water.
  function drawBoatShape(ctx, x, y, o) {
    x = Math.round(x); y = Math.round(y);
    const t = o.t || 0;
    if (o.sunk) {
      ctx.fillStyle = 'rgba(10,40,70,0.55)'; ctx.beginPath(); ctx.ellipse(x, y + 1, 22, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3a2a18'; ctx.beginPath(); ctx.ellipse(x - 8, y - 1, 12, 4, 0, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6a4a28'; ctx.fillRect(x - 19, y - 5, 4, 5); ctx.fillStyle = '#8a6a3c'; ctx.fillRect(x - 19, y - 5, 4, 1);
      ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(x - 2, y + 1, 18 + Math.sin(t * 1.5) * 1.5, 6, 0, 0, Math.PI * 2); ctx.stroke();
      return;
    }
    const bob = Math.round(Math.sin(t * 2 + x * 0.1) * 0.6);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x + 2, y + 4, 21, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a3a1c'; ctx.beginPath(); ctx.ellipse(x, y + bob, 21, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#9a6a3a'; ctx.beginPath(); ctx.ellipse(x, y + bob, 17, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7a5028'; ctx.fillRect(x - 12, y - 6 + bob, 2, 12); ctx.fillRect(x + 10, y - 5 + bob, 2, 10);
    ctx.fillStyle = '#c8a070'; ctx.fillRect(x - 1, y - 5 + bob, 3, 10);
    if (o.oars !== false) {
      const sw = o.row ? Math.sin(o.row) * 5 : 0;
      ctx.strokeStyle = '#6a4a28'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x - 4, y - 7 + bob); ctx.lineTo(x - 12 + sw, y - 14); ctx.moveTo(x - 4, y + 7 + bob); ctx.lineTo(x - 12 - sw, y + 14); ctx.stroke();
      ctx.fillStyle = '#8a6a3c'; ctx.fillRect(x - 14 + sw, y - 15, 3, 2); ctx.fillRect(x - 14 - sw, y + 13, 3, 2);
    }
  }

  // Boats that are not being rowed (the wreck or the mended boat at its mooring), plus the campfire.
  function drawBoats(ctx, g, vis) {
    const W = GTK.world, q = g.q, row = !!g.flags.rowing, at = g.flags.boatAt || 'pier';
    if (vis(W.boat.x, W.boat.y, 40)) {
      if (!(q.vene >= 2)) drawBoatShape(ctx, W.boat.x, W.boat.y, { sunk: true, t: g.time });
      else if (!row && at === 'pier') {
        drawBoatShape(ctx, W.boat.x, W.boat.y, { t: g.time });
        ctx.strokeStyle = '#d8cfa0'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(W.pier.x + W.pier.w - 2, W.pier.y + 12); ctx.lineTo(W.boat.x - 20, W.boat.y); ctx.stroke();
      }
    }
    if (q.vene >= 2 && !row && at === 'isle' && vis(W.boatIsle.x, W.boatIsle.y, 40)) drawBoatShape(ctx, W.boatIsle.x, W.boatIsle.y, { t: g.time });
    const bs = W.busStop;
    if (vis(bs.x, bs.y, 40)) {
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(bs.x - 3, bs.y - 1, 8, 2);
      ctx.fillStyle = '#c8ccd0'; ctx.fillRect(bs.x, bs.y - 26, 2, 26);
      ctx.fillStyle = '#f0c020'; ctx.fillRect(bs.x - 6, bs.y - 36, 14, 12);
      ctx.fillStyle = '#1a1a1a'; ctx.fillRect(bs.x - 4, bs.y - 33, 10, 5); ctx.fillRect(bs.x - 3, bs.y - 28, 2, 2); ctx.fillRect(bs.x + 3, bs.y - 28, 2, 2);
      ctx.fillStyle = '#bfe4f4'; ctx.fillRect(bs.x - 3, bs.y - 32, 8, 2);
    }
    const cf = W.campfire;
    if (vis(cf.x, cf.y, 50)) {
      const t = g.time, f = Math.round(cf.x), y0 = Math.round(cf.y);
      // glow
      const gl = ctx.createRadialGradient(f, y0, 2, f, y0, 38 + Math.sin(t * 7) * 3);
      gl.addColorStop(0, 'rgba(255,170,60,0.32)'); gl.addColorStop(1, 'rgba(255,120,30,0)');
      ctx.fillStyle = gl; ctx.fillRect(f - 44, y0 - 44, 88, 88);
      // logs and flames
      ctx.fillStyle = '#3a2410'; ctx.fillRect(f - 7, y0 + 1, 14, 3); ctx.fillRect(f - 4, y0 - 1, 8, 2);
      const fl = (dx, h, col) => { ctx.fillStyle = col; ctx.fillRect(f + dx - 2, y0 - h, 4, h + 1); ctx.fillRect(f + dx - 1, y0 - h - 2, 2, 2); };
      fl(-3, 7 + Math.sin(t * 9) * 2, '#d8402a'); fl(3, 6 + Math.sin(t * 11 + 1) * 2, '#d8402a');
      fl(0, 10 + Math.sin(t * 8 + 2) * 2.5, '#f0902a'); fl(-1, 5 + Math.sin(t * 10) * 1.5, '#ffd84a');
      // sparks and smoke
      for (let i = 0; i < 3; i++) {
        const ph = (t * 0.6 + i / 3) % 1;
        ctx.fillStyle = 'rgba(200,200,205,' + (0.45 * (1 - ph)).toFixed(2) + ')';
        ctx.fillRect(f - 1 + Math.sin(ph * 7 + i) * 4, y0 - 14 - ph * 26, 3, 3);
        ctx.fillStyle = 'rgba(255,200,80,' + (0.8 * (1 - ph)).toFixed(2) + ')';
        ctx.fillRect(f + Math.sin(ph * 12 + i * 2) * 6, y0 - 8 - ph * 18, 1, 1);
      }
    }
  }

  // The museum's pike was taken last night: only the plinth and a note remain.
  function drawEmptyPlinth(ctx) {
    ctx.fillStyle = '#8fa3aa'; ctx.fillRect(166, 96, 148, 58);
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    for (let y = 104; y < 154; y += 16) ctx.fillRect(166, y, 148, 1);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(173, 146, 140, 5);
    ctx.fillStyle = '#5a4630'; ctx.fillRect(170, 132, 140, 14);
    ctx.fillStyle = '#7a6040'; ctx.fillRect(170, 132, 140, 3);
    ctx.fillStyle = '#f2ecd0'; ctx.fillRect(232, 134, 16, 9);
    ctx.fillStyle = '#222'; ctx.fillRect(234, 136, 12, 1); ctx.fillRect(234, 139, 8, 1);
  }

  // Rami's pike (it is his pillow too) and a floating "Zzz".
  // Seppo bounces his volleyball, Kauppinen lifts.
  function drawBall(ctx, n, t) {
    const x = Math.round(n.x + 8 * (n.face || 1)), y = Math.round(n.y - 1 - Math.abs(Math.sin(t * 4)) * 9);
    ctx.fillStyle = '#f4f0e0'; ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a5aa0'; ctx.fillRect(x - 3, y, 6, 1);
    ctx.fillStyle = '#e0b020'; ctx.fillRect(x, y - 3, 1, 6);
  }
  function drawDumbbell(ctx, n, t) {
    const x = Math.round(n.x), y = Math.round(n.y - 13 - (Math.sin(t * 2) + 1) * 5);
    ctx.fillStyle = '#b8bcc4'; ctx.fillRect(x - 11, y, 22, 1);
    ctx.fillStyle = '#2a2a30'; ctx.fillRect(x - 13, y - 3, 3, 7); ctx.fillRect(x + 10, y - 3, 3, 7);
  }

  function drawPikeInArms(ctx, x, y, t) {
    x = Math.round(x); y = Math.round(y);
    ctx.fillStyle = '#6a8a58'; ctx.beginPath(); ctx.ellipse(x + 1, y - 3, 10, 3, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8aa86e'; ctx.fillRect(x - 6, y - 5, 12, 1);
    ctx.fillStyle = '#6a8a58'; ctx.beginPath(); ctx.moveTo(x + 9, y - 3); ctx.lineTo(x + 14, y - 7); ctx.lineTo(x + 14, y + 1); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillRect(x - 8, y - 4, 2, 2);
    ctx.fillStyle = '#f0f0e0'; ctx.fillRect(x - 9, y - 2, 4, 1);
    const k = Math.floor(t * 1.2) % 3;
    ctx.fillStyle = '#fff'; ctx.font = 'bold 7px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('z', x + 5 + k * 3, y - 18 - k * 4);
    if (k > 0) ctx.fillText('Z', x + 9 + k * 3, y - 22 - k * 4);
  }

  // ---- Dynamic things ----------------------------------------------------

  function shadow(ctx, x, y, rx, ry) {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  }

  function drawPerson(ctx, x, y, o, seated) {
    if (o.scale && o.scale !== 1) {
      ctx.save();
      ctx.translate(Math.round(x), Math.round(y));
      ctx.scale(o.scale, o.scale);
      drawPerson(ctx, 0, 0, Object.assign({}, o, { scale: 1 }), seated);
      ctx.restore();
      return;
    }
    x = Math.round(x); y = Math.round(y);
    if (!seated) shadow(ctx, x, y, 5, 2.5);
    const bob = o.moving ? Math.abs(Math.sin(o.phase)) : 0;
    const leg = o.moving ? Math.sin(o.phase) * 2 : 0;
    const f = o.face || 1;
    if (!seated) {
      ctx.fillStyle = o.pants || '#34495e';
      ctx.fillRect(x - 3, y - 5 + Math.round(leg > 0 ? -leg : 0), 2, 5);
      ctx.fillRect(x + 1, y - 5 + Math.round(leg < 0 ? leg : 0), 2, 5);
    }
    if (!seated && o.shoes) {
      ctx.fillStyle = '#2a1a10';
      ctx.fillRect(x - 4, y - 1 + Math.round(leg > 0 ? -leg : 0), 3, 2);
      ctx.fillRect(x + 1, y - 1 + Math.round(leg < 0 ? leg : 0), 3, 2);
    }
    const by = y - (seated ? 7 : 11) - Math.round(bob);
    ctx.fillStyle = o.shirt || '#c0392b';
    ctx.fillRect(x - 4, by, 8, 7);
    ctx.fillRect(x - 5, by + 1, 1, 5);
    ctx.fillRect(x + 4, by + 1, 1, 5);
    if (o.censor) { ctx.fillStyle = '#000'; ctx.fillRect(x - 3, by + 4, 6, 3); }
    if (o.collar) { ctx.fillStyle = '#fff'; ctx.fillRect(x - 1, by, 2, 2); }
    ctx.fillStyle = o.skin || '#e8b78a';
    ctx.fillRect(x - 3, by - 5, 6, 5);
    ctx.fillStyle = o.hair || '#5a3a1a';
    ctx.fillRect(x - 3, by - 6, 6, 2);
    ctx.fillRect(f > 0 ? x - 3 : x + 2, by - 5, 1, 3);
    ctx.fillStyle = o.shades ? '#000' : '#222';
    if (o.shades) ctx.fillRect(x - 3, by - 3, 6, 1);
    else ctx.fillRect(x + (f > 0 ? 1 : -2), by - 3, 1, 1);
    if (o.goatee) { ctx.fillStyle = o.hair || '#222'; ctx.fillRect(x - 1, by - 1, 3, 3); }
    if (o.stache) { ctx.fillStyle = '#6a6a6a'; ctx.fillRect(x - 2, by - 2, 4, 1); }
    if (o.cap) {
      ctx.fillStyle = o.cap;
      ctx.fillRect(x - 3, by - 7, 6, 2);
      ctx.fillRect(f > 0 ? x : x - 5, by - 6, 5, 1);
    }
  }

  function drawTree(ctx, t) {
    const x = Math.round(t.x), y = Math.round(t.y), s = t.s;
    shadow(ctx, x + 2, y, 8 * s, 3 * s);
    if (t.kind === 'kuusi') {
      ctx.fillStyle = '#4a3220'; ctx.fillRect(x - 1, y - 5, 3, 5);
      const cols = ['#1f4d2a', '#276136', '#2f7440'];
      for (let i = 0; i < 3; i++) {
        const w = (11 - i * 3) * s, top = y - 6 - i * 9 * s, bot = y - 1 - i * 7 * s;
        ctx.fillStyle = cols[i];
        ctx.beginPath(); ctx.moveTo(x - w, bot); ctx.lineTo(x + w, bot); ctx.lineTo(x, top - 9 * s); ctx.fill();
      }
    } else if (t.kind === 'koivu') {
      ctx.fillStyle = '#e8e8e0'; ctx.fillRect(x - 1, y - 14 * s, 3, 14 * s);
      ctx.fillStyle = '#222';
      ctx.fillRect(x - 1, y - 9 * s, 2, 1); ctx.fillRect(x, y - 4 * s, 2, 1);
      ctx.fillStyle = '#6bb04a';
      ctx.beginPath(); ctx.ellipse(x, y - 17 * s, 8 * s, 9 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#86c860';
      ctx.beginPath(); ctx.ellipse(x - 2, y - 19 * s, 4 * s, 4 * s, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#7a4a26'; ctx.fillRect(x - 1, y - 18 * s, 3, 18 * s);
      ctx.fillStyle = '#2f6a3a';
      ctx.beginPath(); ctx.ellipse(x - 3 * s, y - 19 * s, 8 * s, 4 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x + 4 * s, y - 15 * s, 7 * s, 4 * s, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawPickup(ctx, p, time) {
    const it = GTK.items[p.type];
    const x = Math.round(p.x), y = Math.round(p.y);
    const oy = Math.round(Math.sin(time * 3 + p.x) * 1.5);
    shadow(ctx, x, y, 4, 1.5);
    switch (it.shape) {
      case 'bottle':
        ctx.fillStyle = it.color; ctx.fillRect(x - 1, y - 7 + oy, 3, 7);
        ctx.fillRect(x, y - 10 + oy, 1, 3);
        ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(x - 1, y - 6 + oy, 1, 4);
        break;
      case 'can':
        ctx.fillStyle = it.color; ctx.fillRect(x - 2, y - 7 + oy, 4, 7);
        ctx.fillStyle = '#fff'; ctx.fillRect(x - 2, y - 4 + oy, 4, 1);
        ctx.fillStyle = '#bbb'; ctx.fillRect(x - 2, y - 7 + oy, 4, 1);
        break;
      case 'thermos':
        ctx.fillStyle = it.color; ctx.fillRect(x - 2, y - 8 + oy, 4, 8);
        ctx.fillStyle = '#333'; ctx.fillRect(x - 2, y - 10 + oy, 4, 2);
        break;
      case 'shoes':
        ctx.fillStyle = it.color; ctx.fillRect(x - 5, y - 4 + oy, 5, 4); ctx.fillRect(x + 1, y - 4 + oy, 5, 4);
        ctx.fillStyle = '#222'; ctx.fillRect(x - 5, y - 1 + oy, 5, 1); ctx.fillRect(x + 1, y - 1 + oy, 5, 1);
        break;
      case 'pants':
        ctx.fillStyle = it.color; ctx.fillRect(x - 4, y - 8 + oy, 8, 4); ctx.fillRect(x - 4, y - 4 + oy, 3, 5); ctx.fillRect(x + 1, y - 4 + oy, 3, 5);
        break;
      case 'shirt':
        ctx.fillStyle = it.color; ctx.fillRect(x - 4, y - 8 + oy, 8, 7); ctx.fillRect(x - 6, y - 8 + oy, 2, 3); ctx.fillRect(x + 4, y - 8 + oy, 2, 3);
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 1, y - 8 + oy, 2, 1);
        break;
      case 'cat':
        ctx.fillStyle = it.color; ctx.fillRect(x - 4, y - 5 + oy, 8, 4);
        ctx.fillRect(x + 2, y - 8 + oy, 4, 4);
        ctx.fillRect(x + 2, y - 10 + oy, 1, 2); ctx.fillRect(x + 5, y - 10 + oy, 1, 2);
        ctx.fillRect(x - 6, y - 8 + oy, 2, 5);
        ctx.fillStyle = '#222'; ctx.fillRect(x + 3, y - 7 + oy, 1, 1); ctx.fillRect(x + 5, y - 7 + oy, 1, 1);
        break;
      case 'barrel':
        ctx.fillStyle = it.color; ctx.fillRect(x - 4, y - 9 + oy, 8, 9);
        ctx.fillStyle = '#4a3016'; ctx.fillRect(x - 4, y - 7 + oy, 8, 1); ctx.fillRect(x - 4, y - 3 + oy, 8, 1);
        ctx.fillStyle = '#b08040'; ctx.fillRect(x - 3, y - 9 + oy, 6, 1);
        break;
      case 'oars':
        ctx.fillStyle = it.color; ctx.fillRect(x - 5, y - 7 + oy, 2, 8); ctx.fillRect(x + 3, y - 7 + oy, 2, 8); ctx.fillRect(x - 6, y - 8 + oy, 4, 2); ctx.fillRect(x + 2, y - 8 + oy, 4, 2);
        ctx.fillStyle = '#c8a070'; ctx.fillRect(x - 5, y - 3 + oy, 10, 1);
        break;
      case 'tooth':
        ctx.fillStyle = it.color; ctx.fillRect(x - 2, y - 6 + oy, 5, 4); ctx.fillRect(x - 2, y - 2 + oy, 2, 3); ctx.fillRect(x + 1, y - 2 + oy, 2, 3);
        ctx.fillStyle = '#fff6b0'; ctx.fillRect(x - 1, y - 5 + oy, 1, 2);
        break;
      case 'flower':
        ctx.fillStyle = '#3a8a3a'; ctx.fillRect(x, y - 6 + oy, 1, 6); ctx.fillRect(x - 3, y - 4 + oy, 2, 1); ctx.fillRect(x + 2, y - 3 + oy, 2, 1);
        ctx.fillStyle = it.color; ctx.fillRect(x - 2, y - 9 + oy, 5, 3); ctx.fillRect(x - 1, y - 10 + oy, 3, 5);
        ctx.fillStyle = '#ffe060'; ctx.fillRect(x, y - 8 + oy, 1, 1);
        break;
      case 'spirits':
        ctx.fillStyle = it.color; ctx.fillRect(x - 2, y - 9 + oy, 5, 9);
        ctx.fillStyle = '#1b4fa0'; ctx.fillRect(x - 2, y - 6 + oy, 5, 4);
        ctx.fillStyle = '#ddd'; ctx.fillRect(x - 1, y - 12 + oy, 3, 3);
        break;
    }
    // sparkle
    if (Math.sin(time * 4 + p.y) > 0.8) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(x + 3, y - 10 + oy, 1, 1);
    }
  }

  function drawVehicle(ctx, v, driver) {
    const x = Math.round(v.x), y = Math.round(v.y);
    const T = v.type;
    shadow(ctx, x, y + 2, T.r + 4, T.r * 0.6);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(v.h);
    if (v.type === GTK.vehicleTypes.traktori) {
      ctx.fillStyle = '#111';
      ctx.fillRect(-14, -12, 11, 5); ctx.fillRect(-14, 7, 11, 5);   // rear wheels
      ctx.fillRect(7, -9, 6, 3); ctx.fillRect(7, 6, 6, 3);          // front wheels
      ctx.fillStyle = T.color; ctx.fillRect(-9, -6, 24, 12);
      ctx.fillStyle = '#3aa850'; ctx.fillRect(3, -4, 12, 8);
      ctx.fillStyle = '#244f2c'; ctx.fillRect(-10, -7, 11, 14);
      ctx.fillStyle = '#9fd0e8'; ctx.fillRect(-8, -5, 7, 10);
      ctx.fillStyle = '#222'; ctx.fillRect(11, -3, 2, 2);
      ctx.fillStyle = '#ffec8a'; ctx.fillRect(15, -4, 1, 2); ctx.fillRect(15, 2, 1, 2);
    } else if (T.silent) {
      ctx.fillStyle = '#111';
      ctx.fillRect(-8, -1, 4, 3); ctx.fillRect(5, -1, 4, 3);                         // wheels
      ctx.fillStyle = T.color; ctx.fillRect(-5, -1, 10, 2);                          // frame
      ctx.fillStyle = '#999'; ctx.fillRect(5, -4, 1, 8);                             // handlebar
    } else {
      ctx.fillStyle = '#111';
      ctx.fillRect(-9, -1, 5, 3); ctx.fillRect(5, -1, 5, 3);
      ctx.fillStyle = T.color; ctx.fillRect(-5, -2, 11, 5);
      ctx.fillStyle = '#222'; ctx.fillRect(-4, -2, 4, 5);
      ctx.fillStyle = '#999'; ctx.fillRect(4, -5, 1, 10);
      ctx.fillStyle = '#ffec8a'; ctx.fillRect(10, 0, 1, 2);
    }
    ctx.restore();
    if (driver) {
      drawPerson(ctx, x, y + 3, Object.assign({}, driver, { moving: false }), true);
    }
  }

  function drawMoose(ctx, n) {
    const x = Math.round(n.x), y = Math.round(n.y), f = n.face || 1;
    shadow(ctx, x, y + 2, 12, 4);
    ctx.fillStyle = '#4a3a22'; ctx.fillRect(x - 10, y - 10, 20, 11);               // body
    ctx.fillStyle = '#5a4a2e'; ctx.fillRect(x - 10, y - 10, 20, 3);
    ctx.fillStyle = '#3a2a16';
    [-8, -4, 3, 7].forEach(dx => ctx.fillRect(x + dx, y + 1, 2, 7));              // legs
    ctx.fillStyle = '#4a3a22'; ctx.fillRect(x + f * 9 - (f < 0 ? 5 : 0), y - 15, 6, 8);   // neck/head
    ctx.fillStyle = '#6a5a3a'; ctx.fillRect(x + f * 13 - (f < 0 ? 6 : 0), y - 11, 4, 4);   // snout
    ctx.fillStyle = '#d8c8a0';                                                              // antlers
    const ax = x + f * 10 - (f < 0 ? 3 : 0);
    ctx.fillRect(ax - 3, y - 20, 8, 2); ctx.fillRect(ax - 4, y - 23, 2, 4); ctx.fillRect(ax + 4, y - 23, 2, 4); ctx.fillRect(ax - 1, y - 24, 2, 4);
    ctx.fillStyle = '#000'; ctx.fillRect(x + f * 11 - (f < 0 ? 1 : 0), y - 13, 1, 1);
  }

  function drawBike(ctx, x, y, face) {
    x = Math.round(x); y = Math.round(y);
    shadow(ctx, x, y, 9, 3);
    ctx.strokeStyle = '#222'; ctx.lineWidth = 1;
    [-6, 6].forEach(dx => { ctx.beginPath(); ctx.arc(x + dx, y - 3, 4, 0, Math.PI * 2); ctx.stroke(); });
    ctx.fillStyle = '#7a2a2a';
    ctx.fillRect(x - 6, y - 7, 12, 1);
    ctx.fillRect(x - 1, y - 7, 1, 4);
    ctx.fillRect(x + (face > 0 ? 5 : -6), y - 9, 1, 3);
    ctx.fillStyle = '#c8a060';
    ctx.fillRect(x + (face > 0 ? 6 : -10), y - 9, 5, 3);   // basket
  }

  function drawVision(ctx, v, time) {
    const a = Math.min(1, v.t / 0.8, (v.life - v.t) / 0.8) * (0.5 + 0.15 * Math.sin(time * 6));
    ctx.save();
    ctx.globalAlpha = Math.max(0, a);
    const x = Math.round(v.x), y = Math.round(v.y + Math.sin(time * 3 + v.x) * 2);
    if (v.kind === 'norsu') {
      ctx.fillStyle = '#f0a0c8'; ctx.beginPath(); ctx.ellipse(x, y - 10, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(x + 8, y - 12, 8, 4); ctx.fillRect(x + 14, y - 10, 3, 8);
      ctx.fillRect(x - 8, y - 4, 3, 6); ctx.fillRect(x + 2, y - 4, 3, 6);
      ctx.fillStyle = '#fff'; ctx.fillRect(x + 6, y - 14, 2, 2);
    } else if (v.kind === 'kala') {
      ctx.fillStyle = '#6ad0e8'; ctx.beginPath(); ctx.ellipse(x, y - 14, 10, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + 8, y - 14); ctx.lineTo(x + 15, y - 19); ctx.lineTo(x + 15, y - 9); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(x - 6, y - 16, 2, 2);
      ctx.fillStyle = '#e8e8ff'; ctx.fillRect(x - 5, y - 22, 4, 2); ctx.fillRect(x + 2, y - 24, 3, 2);   // wings
    } else if (v.kind === 'nakki') {
      const dance = Math.sin(time * 9 + v.x) * 2;
      ctx.fillStyle = '#c8543a'; ctx.fillRect(x - 8 + dance, y - 14, 16, 5);
      ctx.fillStyle = '#e8c040'; ctx.fillRect(x - 6 + dance, y - 15, 12, 1);
      ctx.fillStyle = '#c8543a'; ctx.fillRect(x - 4, y - 9, 2, 6 + dance); ctx.fillRect(x + 2, y - 9, 2, 6 - dance);
      ctx.fillStyle = '#fff'; ctx.fillRect(x + 2 + dance, y - 13, 2, 2);
    } else if (v.kind === 'kirkko') {
      const step = Math.sin(time * 5) * 2;
      ctx.fillStyle = '#e8dfc0'; ctx.fillRect(x - 10, y - 18, 20, 12);
      ctx.fillStyle = '#3a6a4a'; ctx.beginPath(); ctx.moveTo(x - 12, y - 18); ctx.lineTo(x, y - 30); ctx.lineTo(x + 12, y - 18); ctx.fill();
      ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x - 2, y - 12, 4, 6);
      ctx.fillStyle = '#e8dfc0'; ctx.fillRect(x - 8, y - 6, 4, 5 + step); ctx.fillRect(x + 4, y - 6, 4, 5 - step);
    } else if (v.kind === 'hauki') {
      ctx.fillStyle = '#6a8a4a'; ctx.fillRect(x - 3, y - 26, 6, 20);
      ctx.fillStyle = '#4a6a2a'; ctx.fillRect(x - 3, y - 26, 6, 4); ctx.fillRect(x - 2, y - 7, 4, 3);
      ctx.fillStyle = '#fff'; ctx.fillRect(x - 2, y - 24, 2, 2); ctx.fillStyle = '#111'; ctx.fillRect(x - 1, y - 23, 1, 1);
      ctx.fillStyle = '#6a8a4a'; ctx.fillRect(x - 8, y - 18 + Math.sin(time * 8) * 2, 5, 2); ctx.fillRect(x + 3, y - 18 - Math.sin(time * 8) * 2, 5, 2);
    } else if (v.kind === 'rami') {
      ctx.fillStyle = '#e8b78a'; ctx.fillRect(x - 3, y - 22, 6, 6); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - 3, y - 23, 6, 2);
      ctx.fillStyle = '#e8eef6'; ctx.fillRect(x - 4, y - 16, 8, 10); ctx.fillStyle = '#e8b78a'; ctx.fillRect(x - 3, y - 6, 2, 5); ctx.fillRect(x + 1, y - 6, 2, 5);
      ctx.fillRect(x + 4, y - 20 + Math.sin(time * 7) * 3, 2, 7);   // waving
    } else if (v.kind === 'silmat') {
      for (let i = 0; i < 3; i++) {
        const ex = x - 14 + i * 14, ey = y - 24 + Math.sin(time * 2 + i) * 3;
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex, ey, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2a4a8a'; ctx.beginPath(); ctx.arc(ex + Math.sin(time * 3 + i) * 2, ey, 2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (v.kind === 'kana') {
      ctx.fillStyle = '#f4f0e0'; ctx.fillRect(x - 5, y - 10, 10, 8); ctx.fillRect(x + 3, y - 15, 4, 6);
      ctx.fillStyle = '#d84a3a'; ctx.fillRect(x + 4, y - 17, 2, 2); ctx.fillStyle = '#e0a020'; ctx.fillRect(x + 7, y - 13, 2, 1);
      ctx.fillStyle = '#8a5a2a'; ctx.fillRect(x - 9, y - 13 + Math.sin(time * 10) * 2, 8, 2); ctx.fillRect(x - 9, y - 16, 2, 6);   // fiddle
    } else if (v.kind === 'kuu') {
      ctx.fillStyle = '#f0d060'; ctx.beginPath(); ctx.arc(x, y - 22, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8f0ff'; ctx.fillRect(x - 6, y - 28, 12, 3);                       // foam
      ctx.fillStyle = 'rgba(120,90,20,0.5)'; ctx.fillRect(x - 3, y - 20, 2, 2); ctx.fillRect(x + 2, y - 24, 3, 3);
    } else {
      ctx.fillStyle = '#9a6a3a'; ctx.fillRect(x - 5, y - 10, 10, 9); ctx.fillRect(x - 4, y - 17, 8, 7);
      ctx.fillRect(x - 6, y - 19, 3, 3); ctx.fillRect(x + 3, y - 19, 3, 3);
      ctx.fillStyle = '#111'; ctx.fillRect(x - 2, y - 14, 1, 1); ctx.fillRect(x + 1, y - 14, 1, 1);
      ctx.fillStyle = '#e8c080'; ctx.fillRect(x - 1, y - 12, 2, 2);
    }
    ctx.restore();
  }

  function drawBubble(ctx, x, y, text) {
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = Math.ceil(ctx.measureText(text).width) + 6;
    // Keep the bubble inside the visible area (and clear of the HUD in the top-left corner).
    const g = GTK.game.state, vw = GTK.config.viewW, vh = GTK.config.viewH;
    const I = g.scene === 'out' ? null : GTK.world.interiors[g.scene];
    const z = I && I.zoom ? I.zoom : 1;
    const ox = g.scene === 'out' ? g.cam.x : (vw - vw / z) / 2, oy = g.scene === 'out' ? g.cam.y : (vh - vh / z) / 2;
    const rx = ox + vw / z, top = oy + 4;
    let bx = Math.round(x - w / 2), by = Math.round(y - 30), below = false;
    if (by < top) { by = Math.round(y + 8); below = true; }                       // no room above: put it under the speaker
    bx = Math.max(Math.round(ox + 3), Math.min(bx, Math.round(rx - 3 - w)));
    const hudR = ox + 136 / z, hudB = oy + 108 / z;
    if (bx < hudR && by < hudB && g.scene === 'out') bx = Math.min(Math.round(hudR + 2), Math.round(rx - 3 - w));
    const tx = Math.max(bx + 2, Math.min(Math.round(x), bx + w - 2));
    ctx.fillStyle = '#000'; ctx.fillRect(bx - 1, by - 1, w + 2, 13);
    ctx.fillStyle = '#fff'; ctx.fillRect(bx, by, w, 11);
    ctx.fillStyle = '#000'; ctx.fillText(text, bx + w / 2, by + 6);
    ctx.fillStyle = '#fff'; ctx.fillRect(tx - 1, below ? by - 2 : by + 11, 3, 2);
  }

  // ---- Ambient life (outdoors only) -----------------------------------------

  // Sunlight glints on the lake.
  function drawWaterGlints(ctx, g, vis) {
    const t = g.time;
    GTK.world.water.forEach((r) => {
      if (!vis(r.x + r.w / 2, r.y + r.h / 2, Math.max(r.w, r.h))) return;
      const n = Math.min(70, Math.floor(r.w * r.h / 900));
      for (let i = 1; i <= n; i++) {
        const gx = r.x + (i * 131 + (i * i * 17)) % r.w, gy = r.y + (i * 89 + i * i * 7) % r.h;
        if (!vis(gx, gy, 4)) continue;
        const a = Math.sin(t * 1.6 + i * 1.7);
        if (a < 0.55) continue;
        ctx.fillStyle = 'rgba(255,255,255,' + ((a - 0.55) * 1.2).toFixed(2) + ')';
        ctx.fillRect(Math.round(gx), Math.round(gy), 3, 1);
      }
    });
  }

  // Chimney smoke from the houses.
  function drawSmoke(ctx, g, vis) {
    const t = g.time;
    GTK.world.buildings.forEach((b) => {
      if (b.style && b.style !== 'house') return;
      if (b.w < 60 || !vis(b.x + b.w / 2, b.y, b.w)) return;
      const cx = Math.round(b.x + b.w * 0.78), cy = b.y + 2;
      ctx.fillStyle = '#4a3a34'; ctx.fillRect(cx - 2, cy - 4, 5, 7);
      for (let i = 0; i < 4; i++) {
        const ph = (t * 0.3 + i * 0.25 + b.x * 0.013) % 1;
        const x = cx + Math.sin(ph * 6 + b.x) * 2 + ph * 9, y = cy - 4 - ph * 28, rad = 1.5 + ph * 3.5;
        ctx.fillStyle = 'rgba(210,210,215,' + ((1 - ph) * 0.45).toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  // A few birds high over the village by day, fireflies near the player at night.
  function drawSky(ctx, g, vis) {
    const t = g.time, W = GTK.world, dark = GTK.clock ? GTK.clock.darkness(g) : 0;
    if (dark < 0.35) {
      for (let i = 0; i < 5; i++) {
        const x = (t * (14 + i * 3) + i * 560) % (W.w + 200) - 100, y = 260 + i * 240 + Math.sin(t * 0.5 + i) * 18;
        if (!vis(x, y, 12)) continue;
        const flap = Math.sin(t * 9 + i * 2) > 0 ? 2 : -1;
        ctx.fillStyle = 'rgba(20,20,30,0.18)'; ctx.fillRect(Math.round(x) + 3, Math.round(y) + 26, 3, 1);   // shadow on the ground
        ctx.fillStyle = '#20202a';
        ctx.fillRect(Math.round(x) - 3, Math.round(y) - flap, 3, 1); ctx.fillRect(Math.round(x), Math.round(y), 1, 1); ctx.fillRect(Math.round(x) + 1, Math.round(y) - flap, 3, 1);
      }
    } else {
      const pl = g.player;
      for (let i = 0; i < 16; i++) {
        const bx = pl.x + ((i * 97) % 300) - 150, by = pl.y + ((i * 53) % 190) - 95;
        const x = bx + Math.sin(t * 0.7 + i * 2.3) * 14, y = by + Math.cos(t * 0.9 + i * 1.3) * 9;
        const a = Math.max(0, Math.sin(t * 1.3 + i * 4.1)) * Math.min(1, (dark - 0.35) * 2);
        if (a < 0.05) continue;
        ctx.fillStyle = 'rgba(210,255,110,' + (a * 0.9).toFixed(2) + ')'; ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
        ctx.fillStyle = 'rgba(210,255,110,' + (a * 0.25).toFixed(2) + ')'; ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3);
      }
    }
  }

  function drawScene(ctx, g) {
    const W = GTK.world, cam = g.cam, vw = GTK.config.viewW, vh = GTK.config.viewH;
    const outside = g.scene === 'out';
    const zoom = !outside && W.interiors[g.scene].zoom;
    if (zoom) { ctx.fillStyle = '#0a0806'; ctx.fillRect(0, 0, vw, vh); ctx.save(); ctx.translate(vw / 2, vh / 2); ctx.scale(zoom, zoom); ctx.translate(-vw / 2, -vh / 2); }
    if (outside) ctx.drawImage(baked, cam.x, cam.y, vw, vh, 0, 0, vw, vh);
    else {
      ctx.drawImage(bakedInt[g.scene], 0, 0);
      if (g.scene === 'kalamuseo') drawEmptyPlinth(ctx);
      if (g.scene === 'asunto' && g.flags.handle) { ctx.fillStyle = '#d8d8d8'; ctx.fillRect(226, 207, 5, 2); ctx.fillRect(226, 206, 2, 4); }
      if (g.scene === 'koulu' && g.q.rehtori >= 2) {
        ctx.fillStyle = '#2f4f3f'; ctx.fillRect(148, 7, 184, 24);
        ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = 'bold 7px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('Pyyhitty. Ijas ei tiedä.', 240, 19);
      }
    }
    ctx.save();
    ctx.translate(-cam.x, -cam.y);

    const vis = (x, y, m) => x > cam.x - m && x < cam.x + vw + m && y > cam.y - m && y < cam.y + vh + m + 40;
    const npcs = g.npcs.filter(n => n.scene === g.scene);

    for (const v of g.vomits) {
      if (v.scene !== g.scene || !vis(v.x, v.y, 20)) continue;
      ctx.fillStyle = '#9fae3a'; ctx.beginPath(); ctx.ellipse(Math.round(v.x), Math.round(v.y), 8, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c8d460'; ctx.fillRect(Math.round(v.x) - 3, Math.round(v.y) - 2, 3, 2); ctx.fillRect(Math.round(v.x) + 2, Math.round(v.y), 2, 2);
      ctx.fillStyle = '#7a8a2a'; ctx.fillRect(Math.round(v.x) - 6, Math.round(v.y) + 1, 2, 1);
    }
    for (const p of g.pickups) if (p.alive && p.scene === g.scene && g.pickupVisible(p) && vis(p.x, p.y, 20)) drawPickup(ctx, p, g.time);

    if (outside && g.puddle > 0.1) {       // puddles on the roads, drying slowly after the rain
      const puddle = (px, py) => {
        if (!vis(px, py, 10)) return;
        ctx.fillStyle = 'rgba(90,120,160,' + (0.5 * Math.min(1, g.puddle)).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(px, py, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(220,235,250,' + (0.35 * Math.min(1, g.puddle)).toFixed(2) + ')'; ctx.fillRect(px - 3, py - 1, 3, 1);
      };
      W.roads.forEach((rd) => {
        if (rd.pts) {
          for (let d = 40, i = 0, len = GTK.geo.length(rd); d < len; d += 110, i++) { const p = GTK.geo.along(rd, d, ((i * 7) % 11 - 5) * (rd.w / 16)); puddle(Math.round(p.x), Math.round(p.y)); }
          return;
        }
        if (!vis(rd.x + rd.w / 2, rd.y + rd.h / 2, Math.max(rd.w, rd.h))) return;
        for (let i = 0, n = Math.min(40, Math.floor(rd.w * rd.h / 2500)); i < n; i++) {
          const px = rd.x + ((i * 193 + rd.x) % Math.max(10, rd.w - 16)) + 8, py = rd.y + ((i * 71 + rd.y * 3) % Math.max(6, rd.h - 8)) + 4;
          puddle(px, py);
        }
      });
    }
    if (outside) { drawWaterGlints(ctx, g, vis); drawBoats(ctx, g, vis); drawSmoke(ctx, g, vis); if (GTK.critters) GTK.critters.draw(ctx, g, vis); if (GTK.sidequests) GTK.sidequests.draw(ctx, g, vis); if (GTK.fishing) GTK.fishing.draw(ctx, g, vis); }

    const list = [];
    if (outside) {
      for (const t of W.trees) if (vis(t.x, t.y, 30) ) list.push({ y: t.y, k: 't', o: t });
      for (const v of g.vehicles) if (vis(v.x, v.y, 40)) list.push({ y: v.y, k: 'v', o: v });
    }
    for (const n of npcs) if (vis(n.x, n.y, 30)) list.push({ y: n.y, k: 'n', o: n });
    for (const c of g.chasers) if (c.scene === g.scene && vis(c.x, c.y, 30)) list.push({ y: c.y, k: 'c', o: c });
    if (!g.player.vehicle) list.push({ y: g.player.y, k: g.flags.rowing ? 'r' : 'p', o: g.player });
    list.sort((a, b) => a.y - b.y);

    const pl = g.player;
    const skin = '#e8b78a', cl = g.clothes;
    const playerLook = {
      shirt: cl.paita ? '#c0392b' : skin, pants: cl.housut ? '#34495e' : skin, hair: '#5a3a1a', skin,
      shoes: cl.kengat, censor: !cl.housut, face: pl.face, phase: pl.phase, moving: pl.moving,
    };

    for (const e of list) {
      if (e.k === 't') {
        // The wind: a slight shear around the trunk, different per tree.
        const k = Math.sin(g.time * 1.4 + e.o.x * 0.013 + e.o.y * 0.007) * 0.035 * (e.o.s || 1);
        ctx.save(); ctx.translate(e.o.x, e.o.y); ctx.transform(1, 0, k, 1, 0, 0); ctx.translate(-e.o.x, -e.o.y);
        drawTree(ctx, e.o);
        ctx.restore();
      }
      else if (e.k === 'n') {
        if (e.o.animal === 'hirvi') drawMoose(ctx, e.o);
        else if (e.o.bike) {
          drawBike(ctx, e.o.x, e.o.y, e.o.face);
          drawPerson(ctx, e.o.x, e.o.y - 3, Object.assign({ face: e.o.face, moving: false }, e.o), true);
        } else {
          drawPerson(ctx, e.o.x, e.o.y, Object.assign({ face: e.o.face, phase: g.time * 6, moving: Math.hypot(e.o.vx, e.o.vy) > 10 }, e.o), !!e.o.seated);
          if (e.o.hugPike) drawPikeInArms(ctx, e.o.x, e.o.y, g.time);
          if (e.o.ball) drawBall(ctx, e.o, g.time);
          if (e.o.dumbbell) drawDumbbell(ctx, e.o, g.time);
        }
      }
      else if (e.k === 'c') {
        const c = e.o, def = GTK.chaserTypes[c.kind];
        const look = Object.assign({ face: c.face, phase: g.time * 10, moving: c.state === 'chase' && !(c.stun > 0) }, def.look);
        if (c.ride) {
          drawVehicle(ctx, { x: c.x, y: c.y, h: c.h || 0, type: { r: 6, color: '#2f6db0' } }, Object.assign({}, look, { moving: false }));
        } else if (c.stun > 0) {
          drawPerson(ctx, c.x, c.y, Object.assign({}, look, { moving: false }), true);
        } else drawPerson(ctx, c.x, c.y, look);
        if (c.kind === 'poliisi') {            // flashing light on the cap
          ctx.fillStyle = Math.floor(g.time * 6) % 2 ? '#ff3030' : '#3060ff';
          ctx.fillRect(Math.round(c.x) - 1, Math.round(c.y) - (c.ride ? 20 : 19), 3, 2);
        }
      }
      else if (e.k === 'r') {
        drawBoatShape(ctx, pl.x, pl.y + 2, { t: g.time, row: pl.moving ? pl.phase : 0 });
        drawPerson(ctx, pl.x, pl.y - 1, Object.assign({}, playerLook, { moving: false }), true);
      }
      else if (e.k === 'v') drawVehicle(ctx, e.o, pl.vehicle === e.o ? playerLook : null);
      else drawPerson(ctx, e.o.x, e.o.y, playerLook);
    }

    if (outside && g.swimming) {        // water around the swimmer's legs
      const t = g.time, px = Math.round(pl.x), py = Math.round(pl.y);
      ctx.fillStyle = g.swimming.dirty ? 'rgba(90,106,58,0.7)' : 'rgba(58,138,196,0.6)';
      ctx.beginPath(); ctx.ellipse(px, py - 2, 8, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(px, py - 1, 9 + Math.sin(t * 4) * 1.5, 4.5, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (outside && g.smelly) {          // green stink lines over the player
      const t = g.time, px = Math.round(pl.x), py = Math.round(pl.y);
      ctx.fillStyle = 'rgba(150,190,60,0.75)';
      for (let i = 0; i < 3; i++) {
        const ph = (t * 0.8 + i / 3) % 1, x = px - 5 + i * 5 + Math.sin(ph * 9 + i) * 2;
        ctx.fillRect(x, Math.round(py - 14 - ph * 14), 1, 4); ctx.fillRect(x + 1, Math.round(py - 12 - ph * 14), 1, 2);
      }
    }
    for (const c of g.chasers) {
      if (c.scene === g.scene && c.bubble && vis(c.x, c.y, 30)) drawBubble(ctx, c.x, c.y, c.bubble.text);
    }
    if (outside) drawSky(ctx, g, vis);
    // Hallucinations: translucent things that are not really there.
    for (const v of g.visions) drawVision(ctx, v, g.time);
    for (const n of npcs) {
      if (n.bubble && vis(n.x, n.y, 30)) drawBubble(ctx, n.x, n.y, n.bubble.text);
    }
    ctx.restore();
    if (zoom) ctx.restore();
  }

  return { bake, drawScene, worldImage: () => baked };
})();
