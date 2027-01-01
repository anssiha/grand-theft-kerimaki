'use strict';

// Screen-space "being drunk / hungover" post-processing.
// Takes the rendered scene canvas and composites it onto the visible canvas.
//
//   promille  -> row wobble, screen sway/zoom, double vision, blur, hue drift,
//                eyelid blinks at high levels
//   hangover  -> dark pulsing vignette, sickly green tint, blur
//   wake      -> white-out when the game starts
GTK.effects = (function () {
  const C = GTK.config;

  const canFilter = (function () {
    try { return 'filter' in document.createElement('canvas').getContext('2d'); }
    catch (e) { return false; }
  })();

  // Fallback blur for browsers without ctx.filter: shrink then stretch with smoothing.
  let small = null;
  function softened(scene, amount) {
    if (!small) { small = document.createElement('canvas'); }
    const k = amount > 1.2 ? 4 : 2;
    const w = Math.round(scene.width / k), h = Math.round(scene.height / k);
    if (small.width !== w) { small.width = w; small.height = h; }
    const sc = small.getContext('2d');
    sc.imageSmoothingEnabled = true;
    sc.drawImage(scene, 0, 0, w, h);
    return small;
  }

  function apply(sctx, scene, g) {
    const W = C.viewW, H = C.viewH, t = g.time;
    const haze = g.haze || 0;                       // the lost night: nothing but blur and sway
    const p = Math.min(Math.max(g.promille, haze * 3), C.maxPromille);
    const hang = g.evening ? 0 : g.hangover / 100;  // the hangover starts in the morning
    const wake = g.wake / 3;

    sctx.save();
    sctx.imageSmoothingEnabled = false;
    sctx.fillStyle = '#000';
    sctx.fillRect(0, 0, W, H);

    // Sway: slow rotation + zoom (zoom hides the rotated corners).
    if (p > 0.15) {
      sctx.translate(W / 2, H / 2);
      sctx.rotate(Math.sin(t * 0.7) * 0.022 * p);
      const z = 1 + 0.045 * p;
      sctx.scale(z, z);
      sctx.translate(-W / 2, -H / 2);
    }

    // Light drinking keeps the picture sharp: sway starts early, but blur, ghosting and
    // wobble fade in only above roughly 0.6 promille. Hangover blur needs a real hangover.
    const blur = Math.max(0, p - 0.6) * 0.55 + Math.max(0, hang - 0.35) * 1.1 + wake * 2.5 + haze * 5;
    let src = scene;
    if (!canFilter && blur > 0.35) {
      src = softened(scene, blur);
      sctx.imageSmoothingEnabled = true;
    }
    if (canFilter) {
      const f = [];
      if (blur > 0.05) f.push('blur(' + blur.toFixed(2) + 'px)');
      if (p > 0.9) f.push('hue-rotate(' + (Math.sin(t * 0.4) * p * 14).toFixed(1) + 'deg) saturate(' + (1 + p * 0.12).toFixed(2) + ')');
      if (f.length) sctx.filter = f.join(' ');
    }

    if (p > 0.3) {
      // Horizontal wobble: draw the scene in 2px slices, each shifted sideways.
      const amp = Math.min(p - 0.3, 2.7) * 3.2;
      for (let y = 0; y < H; y += 2) {
        const dx = Math.sin(y * 0.06 + t * 2.2) * amp;
        sctx.drawImage(src, 0, y * src.height / H, src.width, 2 * src.height / H, dx - amp, y, W + amp * 2, 2);
      }
    } else {
      sctx.drawImage(src, 0, 0, W, H);
    }

    // Double vision
    if (p > 0.7) {
      sctx.globalAlpha = Math.min(0.5, (p - 0.7) * 0.3);
      sctx.drawImage(src, 0, 0, src.width, src.height, Math.sin(t * 1.1) * p * 3.5, Math.cos(t * 0.8) * p * 2, W, H);
      sctx.globalAlpha = 1;
    }
    sctx.restore();

    // ---- Overlays (not wobbled, not blurred) ----
    if (hang > 0.02) {
      sctx.fillStyle = 'rgba(120,140,60,' + (hang * 0.12).toFixed(3) + ')';
      sctx.fillRect(0, 0, W, H);
    }
    const va = Math.min(0.85, 0.12 + hang * 0.5 + p * 0.05 + Math.sin(t * 5) * 0.04 * hang);
    const grad = sctx.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, W * 0.62);
    grad.addColorStop(0, 'rgba(20,0,0,0)');
    grad.addColorStop(1, 'rgba(20,0,0,' + va.toFixed(3) + ')');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, W, H);

    // Night: dark blue wash outdoors
    if (g.scene === 'out' && GTK.clock) {
      const d = GTK.clock.darkness(g);
      if (d > 0.01) {
        sctx.fillStyle = 'rgba(6,12,46,' + (d * 0.62).toFixed(3) + ')';
        sctx.fillRect(0, 0, W, H);
      }
    }

    // Dawn and dusk: a warm tint while it is getting dark or light
    if (g.scene === 'out' && GTK.clock) {
      const d = GTK.clock.darkness(g);
      if (d > 0.02 && d < 0.6) { sctx.fillStyle = 'rgba(255,140,60,' + (0.16 * Math.sin(Math.min(1, d / 0.6) * Math.PI)).toFixed(3) + ')'; sctx.fillRect(0, 0, W, H); }
    }

    if (GTK.blackout) GTK.blackout.draw(sctx, W, H, g);

    // Dream world: above two per mille the village slides into a dream (slow, never flashing).
    {
      const dream = Math.min(1, Math.max(0, (p - 1.8) / 1.2));
      if (dream > 0.02) {
        sctx.save();
        const h = (t * 14) % 360;
        sctx.globalCompositeOperation = 'soft-light';
        const gr = sctx.createLinearGradient(0, 0, W, H);
        gr.addColorStop(0, 'hsla(' + h + ',90%,60%,' + (0.38 * dream).toFixed(3) + ')');
        gr.addColorStop(0.5, 'hsla(' + ((h + 120) % 360) + ',90%,60%,' + (0.38 * dream).toFixed(3) + ')');
        gr.addColorStop(1, 'hsla(' + ((h + 240) % 360) + ',90%,60%,' + (0.38 * dream).toFixed(3) + ')');
        sctx.fillStyle = gr; sctx.fillRect(0, 0, W, H);
        sctx.globalCompositeOperation = 'source-over';
        // drifting bubbles and stars
        for (let i = 0, n = Math.floor(26 * dream); i < n; i++) {
          const x = (i * 83.7 + Math.sin(t * 0.4 + i) * 24) % W, y = H - ((t * (8 + (i % 5) * 4) + i * 41) % (H + 20));
          const r = 2 + (i % 4);
          sctx.fillStyle = 'hsla(' + ((i * 47 + h) % 360) + ',90%,80%,' + (0.35 * dream).toFixed(3) + ')';
          sctx.beginPath(); sctx.arc(x, y, r, 0, Math.PI * 2); sctx.fill();
        }
        // breathing vignette that pulls the edges inward
        const br = 0.5 + 0.5 * Math.sin(t * 0.9);
        const vg = sctx.createRadialGradient(W / 2, H / 2, H * (0.25 + 0.1 * br), W / 2, H / 2, W * 0.62);
        vg.addColorStop(0, 'rgba(120,60,200,0)'); vg.addColorStop(1, 'rgba(120,60,200,' + (0.4 * dream).toFixed(3) + ')');
        sctx.fillStyle = vg; sctx.fillRect(0, 0, W, H);
        sctx.restore();
      }
    }

    // Flashback after finding a clue: warm sepia fading out
    if (g.flashEnd && g.time < g.flashEnd) {
      const k = Math.min(1, (g.flashEnd - g.time) / 2);
      sctx.fillStyle = 'rgba(235,205,150,' + (0.34 * k).toFixed(3) + ')'; sctx.fillRect(0, 0, W, H);
      const vg = sctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, W * 0.6);
      vg.addColorStop(0, 'rgba(255,248,230,0)'); vg.addColorStop(1, 'rgba(255,248,230,' + (0.55 * k).toFixed(3) + ')');
      sctx.fillStyle = vg; sctx.fillRect(0, 0, W, H);
    }

    // Rain
    if (g.rainLevel > 0.02) {
      const lv = g.rainLevel;
      sctx.fillStyle = 'rgba(40,55,80,' + (0.2 * lv).toFixed(3) + ')'; sctx.fillRect(0, 0, W, H);
      sctx.strokeStyle = 'rgba(210,225,240,' + (0.4 * lv).toFixed(3) + ')'; sctx.lineWidth = 1;
      sctx.beginPath();
      for (let i = 0, n = Math.floor(150 * lv); i < n; i++) {
        const x = (i * 97.3 + t * 40) % (W + 20) - 10, y = (i * 61.7 + t * 280 + i * i) % H;
        sctx.moveTo(x, y); sctx.lineTo(x - 2, y + 7);
      }
      sctx.stroke();
    }

    // Police siren: red/blue flashing screen edges
    if (g.siren) {
      const ph = Math.floor(t * 5) % 2;
      const lg = sctx.createLinearGradient(0, 0, W, 0);
      lg.addColorStop(0, ph ? 'rgba(255,40,40,0.35)' : 'rgba(50,90,255,0.35)');
      lg.addColorStop(0.25, 'rgba(0,0,0,0)');
      lg.addColorStop(0.75, 'rgba(0,0,0,0)');
      lg.addColorStop(1, ph ? 'rgba(50,90,255,0.35)' : 'rgba(255,40,40,0.35)');
      sctx.fillStyle = lg; sctx.fillRect(0, 0, W, H);
    }

    // Eyelid: heavy blinks when very drunk
    if (p > 1.5) {
      const lid = Math.pow(Math.max(0, Math.sin(t * 0.6)), 20) * Math.min(1, (p - 1.5) * 1.2);
      if (lid > 0.01) {
        sctx.fillStyle = 'rgba(0,0,0,' + (lid * 0.95).toFixed(3) + ')';
        sctx.fillRect(0, 0, W, H);
      }
    }

    if (g.blackout > 0) {
      sctx.fillStyle = 'rgba(0,0,0,' + Math.min(1, g.blackout).toFixed(3) + ')';
      sctx.fillRect(0, 0, W, H);
    }

    if (g.fade > 0) {
      sctx.fillStyle = 'rgba(0,0,0,' + Math.min(1, g.fade / 0.4).toFixed(3) + ')';
      sctx.fillRect(0, 0, W, H);
    }

    if (wake > 0) {
      sctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, wake).toFixed(3) + ')';
      sctx.fillRect(0, 0, W, H);
    }
  }

  return { apply };
})();
