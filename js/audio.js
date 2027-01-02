'use strict';

// Procedural audio. No sound files: everything is synthesised with WebAudio,
// so the game stays tiny and works offline and on GitHub Pages.
//
// The module watches game state each frame (GTK.audio.update) and derives the
// sounds from changes, so game code needs no audio calls. Without WebAudio
// (tests, ancient browsers) every function is a safe no-op.
GTK.audio = (function () {
  const AC = typeof AudioContext !== 'undefined' ? AudioContext : (typeof webkitAudioContext !== 'undefined' ? webkitAudioContext : null);
  const U = GTK.util;
  // The synth voices are quiet, so the mix is boosted and then limited to keep loud moments from clipping.
  const BOOST = 5;
  // Music against the steady background noise (wind, water, pub murmur), which must stay well below it.
  const MUSIC = 1, BEDS = 0.2;
  let ctx = null, mix = null, master = null, lowpass = null, sfxBus = null, musicBus = null, bedBus = null, reverbSend = null;
  let vol = 0.7, muted = false;
  try {
    const sv = localStorage.getItem('gtk.vol'); if (sv !== null) vol = U.clamp(parseFloat(sv) || 0, 0, 1);
    muted = localStorage.getItem('gtk.muted') === '1';
  } catch (e) { /* storage may be blocked */ }

  const st = {                    // previous-frame snapshot for change detection
    scene: null, drinks: 0, hits: 0, vomits: 0, kello: 0, state: null, stepD: 0, px: 0, py: 0,
    chasers: 0, dlgShown: 0, dlgI: -1, pickups: -1, toast: '', fines: 0,
  };
  let engine = null, siren = null;
  let music = { kind: null, next: 0, beat: 0, bar: 0 };

  // ---- Setup -----------------------------------------------------------

  function ensure() {
    if (!AC) return false;
    if (ctx) return true;
    try {
      ctx = new AC();
      mix = ctx.createGain(); master = ctx.createGain();
      lowpass = ctx.createBiquadFilter(); lowpass.type = 'lowpass'; lowpass.frequency.value = 20000;
      sfxBus = ctx.createGain(); musicBus = ctx.createGain(); musicBus.gain.value = MUSIC;
      bedBus = ctx.createGain(); bedBus.gain.value = BEDS; bedBus.connect(lowpass);
      sfxBus.connect(lowpass); musicBus.connect(lowpass); lowpass.connect(mix); master.connect(ctx.destination);
      mix.gain.value = BOOST;
      if (ctx.createDynamicsCompressor) {
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -14; lim.knee.value = 8; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.2;
        mix.connect(lim); lim.connect(master);
      } else mix.connect(master);
      // Cheap reverb: feedback delay, only fed when very drunk.
      const dl = ctx.createDelay(1); dl.delayTime.value = 0.23;
      const fb = ctx.createGain(); fb.gain.value = 0.45;
      reverbSend = ctx.createGain(); reverbSend.gain.value = 0;
      lowpass.connect(reverbSend); reverbSend.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(mix);
      applyVolume();
      return true;
    } catch (e) { ctx = null; return false; }
  }

  function applyVolume() {
    if (master) master.gain.value = muted ? 0 : vol * vol;
    try { localStorage.setItem('gtk.vol', String(vol)); localStorage.setItem('gtk.muted', muted ? '1' : '0'); } catch (e) { /* ignore */ }
  }

  // Browsers only allow audio after a user gesture.
  function unlock() {
    if (!ensure()) return;
    if (ctx.state === 'suspended') ctx.resume();
  }

  // ---- Synthesis helpers -----------------------------------------------

  function now() { return ctx.currentTime; }

  // One enveloped oscillator. opts: type, f, f2 (glide target), t (start), d (duration), v (volume), hold (sustain), bus
  function tone(o) {
    const t0 = o.t === undefined ? now() : o.t;
    const osc = ctx.createOscillator(), gn = ctx.createGain();
    osc.type = o.type || 'square';
    osc.frequency.setValueAtTime(o.f, t0);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t0 + o.d);
    if (o.detune) osc.detune.value = o.detune;
    const v = o.v === undefined ? 0.2 : o.v, a = o.a === undefined ? 0.005 : o.a;
    gn.gain.setValueAtTime(0.0001, t0);
    gn.gain.linearRampToValueAtTime(v, t0 + a);
    if (o.hold) gn.gain.setValueAtTime(v, t0 + o.d * 0.75);     // sustained, like an accordion
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + o.d);
    osc.connect(gn); gn.connect(o.bus || sfxBus);
    osc.start(t0); osc.stop(t0 + o.d + 0.05);
    return osc;
  }

  let noiseBuf = null;
  function getNoise() {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    return noiseBuf;
  }
  function noise(o) {
    getNoise();
    const t0 = o.t === undefined ? now() : o.t;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = o.ftype || 'lowpass';
    f.frequency.setValueAtTime(o.f || 1000, t0);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t0 + o.d);
    const gn = ctx.createGain();
    gn.gain.setValueAtTime(0.0001, t0);
    gn.gain.linearRampToValueAtTime(o.v === undefined ? 0.2 : o.v, t0 + (o.a || 0.005));
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + o.d);
    src.connect(f); f.connect(gn); gn.connect(o.bus || sfxBus);
    src.start(t0); src.stop(t0 + o.d + 0.05);
  }

  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

  // ---- Sound effects ---------------------------------------------------

  const SFX = {
    step(g) {
      if (g && g.scene !== 'out') { tone({ type: 'sine', f: 140 + Math.random() * 40, f2: 90, d: 0.05, v: 0.07 }); noise({ f: 2200, d: 0.03, v: 0.025 }); }
      else if (g && g.swimming) noise({ f: 1400, f2: 500, d: 0.12, v: 0.07 });
      else noise({ f: 500 + Math.random() * 300, d: 0.06, v: 0.045 });
    },
    pickup() { tone({ type: 'square', f: 660, d: 0.07, v: 0.12 }); tone({ type: 'square', f: 990, t: now() + 0.07, d: 0.1, v: 0.12 }); },
    coin() { tone({ type: 'square', f: 988, d: 0.06, v: 0.12 }); tone({ type: 'square', f: 1319, t: now() + 0.06, d: 0.25, v: 0.12 }); },
    pay() { tone({ type: 'triangle', f: 300, f2: 150, d: 0.18, v: 0.2 }); },
    door() { noise({ f: 300, d: 0.18, v: 0.25 }); tone({ type: 'sine', f: 120, f2: 60, d: 0.2, v: 0.3 }); },
    gulp() { tone({ type: 'sine', f: 260, f2: 120, d: 0.12, v: 0.3 }); tone({ type: 'sine', f: 240, f2: 100, t: now() + 0.15, d: 0.12, v: 0.3 }); noise({ f: 2500, d: 0.05, v: 0.06, ftype: 'highpass', t: now() + 0.3 }); },
    hit() { noise({ f: 400, d: 0.14, v: 0.35 }); tone({ type: 'sine', f: 150, f2: 50, d: 0.15, v: 0.4 }); },
    bump() { tone({ type: 'sine', f: 110, f2: 70, d: 0.08, v: 0.2 }); },
    honk() { tone({ type: 'sawtooth', f: 420, d: 0.35, v: 0.12 }); tone({ type: 'sawtooth', f: 530, d: 0.35, v: 0.12 }); },
    puke() { noise({ f: 500, f2: 150, d: 0.9, v: 0.35, a: 0.1 }); tone({ type: 'sawtooth', f: 90, f2: 45, d: 0.8, v: 0.2, a: 0.1 }); },
    passout() { tone({ type: 'sine', f: 400, f2: 40, d: 1.8, v: 0.3, a: 0.05 }); },
    wake() { tone({ type: 'triangle', f: 220, f2: 440, d: 0.6, v: 0.15, a: 0.3 }); },
    bell() {
      for (let i = 0; i < 8; i++) {
        const t = now() + i * 0.85, f = i % 2 ? 392 : 330;
        tone({ type: 'sine', f, t, d: 2.2, v: 0.22, a: 0.005 });
        tone({ type: 'sine', f: f * 2.76, t, d: 1.2, v: 0.07, a: 0.005 });
        tone({ type: 'sine', f: f * 0.5, t, d: 2.5, v: 0.15, a: 0.005 });
      }
    },
    alert() { tone({ type: 'square', f: 880, d: 0.1, v: 0.12 }); tone({ type: 'square', f: 660, t: now() + 0.1, d: 0.15, v: 0.12 }); },
    fine() { tone({ type: 'sawtooth', f: 200, f2: 100, d: 0.4, v: 0.2 }); },
    win() { [523, 659, 784, 1047].forEach((f, i) => tone({ type: 'square', f, t: now() + i * 0.14, d: 0.3, v: 0.14 })); },
    // --- phase 28 ---
    clue() { [659, 784, 988].forEach((f, i) => { tone({ type: 'triangle', f, t: now() + i * 0.09, d: 0.35, v: 0.14 }); tone({ type: 'sine', f: f * 2, t: now() + i * 0.09, d: 0.5, v: 0.04 }); }); },
    quest() { [392, 494, 587, 784].forEach((f, i) => tone({ type: 'square', f, t: now() + i * 0.1, d: i === 3 ? 0.5 : 0.14, v: 0.1 })); },
    splat() { noise({ f: 900, f2: 200, d: 0.25, v: 0.3, a: 0.003 }); tone({ type: 'sine', f: 220, f2: 70, d: 0.18, v: 0.25 }); noise({ f: 3000, d: 0.04, v: 0.08, ftype: 'highpass' }); },
    cast() { noise({ f: 800, f2: 3500, d: 0.28, v: 0.1, ftype: 'bandpass', a: 0.05 }); },
    splash() { noise({ f: 1500, f2: 300, d: 0.4, v: 0.2, a: 0.01 }); tone({ type: 'sine', f: 500, f2: 200, d: 0.15, v: 0.12 }); },
    cluck() { const t = now(); [0, 0.07, 0.2].forEach((o, i) => tone({ type: 'square', f: 520 + i * 90, f2: 380 + i * 60, t: t + o, d: 0.06, v: 0.07 })); },
    quack() { tone({ type: 'sawtooth', f: 420, f2: 280, d: 0.14, v: 0.06 }); tone({ type: 'square', f: 440, f2: 300, t: now() + 0.17, d: 0.12, v: 0.05 }); },
    powerdown() { tone({ type: 'sawtooth', f: 180, f2: 30, d: 1.2, v: 0.22, a: 0.01 }); noise({ f: 300, d: 0.5, v: 0.12 }); tone({ type: 'sine', f: 1200, f2: 100, d: 0.5, v: 0.07 }); },
    powerup() { tone({ type: 'sawtooth', f: 40, f2: 200, d: 0.7, v: 0.16, a: 0.2 }); tone({ type: 'square', f: 1760, t: now() + 0.7, d: 0.08, v: 0.06 }); },
    rustle() { noise({ f: 5000, d: 0.22, v: 0.07, ftype: 'highpass', a: 0.04 }); noise({ f: 3500, d: 0.18, v: 0.06, ftype: 'highpass', t: now() + 0.12, a: 0.03 }); },
    rattle() { for (let i = 0; i < 14; i++) tone({ type: 'square', f: 1800 + Math.random() * 1200, t: now() + i * 0.07, d: 0.03, v: 0.05 }); noise({ f: 400, d: 1.0, v: 0.08 }); },
    hiss() { noise({ f: 6000, d: 1.6, v: 0.14, ftype: 'highpass', a: 0.1 }); },
    clink() { tone({ type: 'sine', f: 2900 + Math.random() * 600, d: 0.09, v: 0.05 }); tone({ type: 'sine', f: 4400, t: now() + 0.03, d: 0.06, v: 0.03 }); },
    laugh() { const t = now(), b = 280 + Math.random() * 160; for (let i = 0; i < 5; i++) tone({ type: 'sawtooth', f: b * (1 + (i % 2) * 0.12), f2: b * 0.85, t: t + i * 0.13, d: 0.09, v: 0.035 }); },
    bark() { const t = now(); [0, 0.32].forEach((o) => { noise({ f: 900, d: 0.09, v: 0.05, ftype: 'bandpass', t: t + o }); tone({ type: 'sawtooth', f: 330, f2: 190, t: t + o, d: 0.1, v: 0.05 }); }); },
    thump() { tone({ type: 'sine', f: 70, f2: 38, d: 0.14, v: 0.28 }); },
    tick() { tone({ type: 'square', f: 1400, d: 0.02, v: 0.03 }); },
    ghost() { const f = 200 + Math.random() * 400; tone({ type: 'sine', f, f2: f * 1.5, d: 1.6, v: 0.05, a: 0.5, detune: 30 }); tone({ type: 'sine', f: f * 1.01, f2: f * 1.52, d: 1.6, v: 0.05, a: 0.5, detune: -30 }); },
    owl() { tone({ type: 'sine', f: 400, f2: 340, d: 0.4, v: 0.05, a: 0.08 }); tone({ type: 'sine', f: 380, f2: 320, t: now() + 0.55, d: 0.6, v: 0.05, a: 0.08 }); },
    bellfar() { tone({ type: 'sine', f: 330, d: 2.4, v: 0.04, a: 0.01 }); tone({ type: 'sine', f: 330 * 2.76, d: 1.2, v: 0.012, a: 0.01 }); },
  };

  function sfx(name) {
    if (!ctx || muted || ctx.state !== 'running') return;
    const f = SFX[name]; if (f) f(GTK.game && GTK.game.state);
  }

  // ---- Dialogue voices ---------------------------------------------------
  // Each speaker gets a tone: base pitch, waveform and wobble.
  const VOICES = {
    'Sinä': { f: 220, w: 'square' }, Pokkari: { f: 90, w: 'sawtooth' }, Pesonen: { f: 130, w: 'triangle' },
    Sepi: { f: 300, w: 'square', wob: 0.25 }, Erkko: { f: 70, w: 'sawtooth' }, Ilpo: { f: 160, w: 'square' },
    Ijäs: { f: 85, w: 'triangle' }, 'Häykkä': { f: 420, w: 'sine', wob: 0.15 }, Jari: { f: 190, w: 'square' },
    Mauno: { f: 110, w: 'triangle' }, Pappi: { f: 150, w: 'sine' }, Raili: { f: 330, w: 'triangle', wob: 0.1 },
    Reijo: { f: 140, w: 'square' }, Matti: { f: 175, w: 'square' }, Rami: { f: 100, w: 'sine' },
  };
  function voiceFor(name) {
    if (VOICES[name]) return VOICES[name];
    let h = 0; for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
    return { f: 100 + (Math.abs(h) % 250), w: ['square', 'triangle', 'sawtooth'][Math.abs(h) % 3] };
  }
  function blip(who, drunk) {
    if (!who || !ctx || muted || ctx.state !== 'running') return;     // narration is silent
    const v = voiceFor(who);
    const f = v.f * (0.85 + Math.random() * 0.3) * (1 + (v.wob || 0) * (Math.random() - 0.5));
    tone({ type: v.w, f, f2: f * (drunk ? 0.8 : 1.05), d: 0.05, v: 0.045, detune: drunk ? (Math.random() - 0.5) * 300 : 0 });
  }

  // ---- Engines and siren ---------------------------------------------------

  function updateEngine(g) {
    const veh = g.player && g.player.vehicle;
    if (veh && !veh.type.silent && ctx && !muted) {
      if (!engine || engine.name !== veh.type.name) {
        stopEngine();
        const tractor = /traktori/i.test(veh.type.name);
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), gn = ctx.createGain();
        o.type = tractor ? 'sawtooth' : 'square'; o2.type = 'triangle';
        f.type = 'lowpass'; f.frequency.value = tractor ? 380 : 1400;
        gn.gain.value = 0.0001;
        o.connect(f); o2.connect(f); f.connect(gn); gn.connect(sfxBus); o.start(); o2.start();
        engine = { name: veh.type.name, o, o2, gn, tractor };
      }
      const sp = Math.min(1, Math.abs(veh.speed || 0) / 190);
      const base = engine.tractor ? 38 : 95;
      const fq = base * (1 + sp * (engine.tractor ? 1.2 : 2.2));
      engine.o.frequency.setTargetAtTime(fq, now(), 0.1);
      engine.o2.frequency.setTargetAtTime(fq * 0.5, now(), 0.1);
      engine.gn.gain.setTargetAtTime(0.05 + sp * 0.07, now(), 0.1);
    } else stopEngine();
  }
  function stopEngine() {
    if (!engine) return;
    try { engine.gn.gain.setTargetAtTime(0.0001, now(), 0.05); engine.o.stop(now() + 0.3); engine.o2.stop(now() + 0.3); } catch (e) { /* ignore */ }
    engine = null;
  }

  function updateSiren(g) {
    if (g.siren && ctx && !muted) {
      if (!siren) {
        const o = ctx.createOscillator(), gn = ctx.createGain();
        o.type = 'sine'; gn.gain.value = 0.05; o.connect(gn); gn.connect(sfxBus); o.start();
        siren = { o, gn };
      }
      const ph = (Math.floor(g.time * 1.8) % 2) ? 960 : 720;
      siren.o.frequency.setTargetAtTime(ph, now(), 0.04);
    } else if (siren) {
      try { siren.o.stop(now() + 0.05); } catch (e) { /* ignore */ }
      siren = null;
    }
  }

  // ---- Music -------------------------------------------------------------------
  // Tiny sequencer. Each track: bpm, beats per bar, chord progression (root midi,
  // minor?), and a pattern function that schedules the notes of one beat.
  const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10];
  const TRACKS = {
    humppa: {   // oom-pah in 2/4, outdoors
      bpm: 132, beats: 2, prog: [[55, 0], [60, 0], [55, 0], [62, 0], [55, 0], [60, 0], [62, 0], [55, 0]],
      beat(tr, t, beat, ch, bar, dur) {
        const root = ch[0], sc = ch[1] ? MIN : MAJ;
        if (beat === 0) tone({ type: 'triangle', f: midi(root - 12), t, d: dur * 0.8, v: 0.25, bus: musicBus });
        else { for (const iv of [0, 4, 7]) tone({ type: 'square', f: midi(root + 12 + iv), t, d: dur * 0.45, v: 0.07, bus: musicBus }); }
        // melody: random walk on the scale, every half beat
        for (let k = 0; k < 2; k++) {
          if (Math.random() < 0.7) {
            tr.mel = U.clamp((tr.mel || 7) + (Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.3 ? 2 : 1), 2, 13);
            const n = root + 12 + sc[tr.mel % 7] + 12 * Math.floor(tr.mel / 7) - 12;
            tone({ type: 'square', f: midi(n), t: t + k * dur / 2, d: dur * 0.4, v: 0.07, bus: musicBus });
          }
        }
      },
    },
    otsikko: {  // title screen: a lonely arpeggio over a drifting pad
      bpm: 76, beats: 4, prog: [[57, 1], [53, 0], [48, 0], [55, 0]],
      beat(tr, t, beat, ch, bar, dur) {
        const root = ch[0], sc = ch[1] ? MIN : MAJ;
        if (beat === 0) for (const iv of [0, 7]) tone({ type: 'sine', f: midi(root - 12 + iv), t, d: dur * 3.8, v: 0.18, a: 0.3, bus: musicBus });
        const ar = [0, 4, 7, 12][beat % 4], third = ch[1] ? 3 : 4;
        tone({ type: 'triangle', f: midi(root + 12 + (ar === 4 ? third : ar)), t, d: dur * 0.9, v: 0.09, bus: musicBus });
        if (beat === 2 && Math.random() < 0.6) tone({ type: 'sine', f: midi(root + 24 + sc[Math.floor(Math.random() * 5)]), t: t + dur / 2, d: dur * 1.2, v: 0.05, bus: musicBus });
      },
    },
    urut: {     // church organ, slow chords
      bpm: 52, beats: 4, prog: [[48, 0], [53, 0], [55, 0], [48, 0]],
      beat(tr, t, beat, ch, bar, dur) {
        if (beat !== 0) return;
        for (const iv of [0, 7, 12, 16]) {
          tone({ type: 'sawtooth', f: midi(ch[0] + iv), t, d: dur * 3.9, v: 0.05, a: 0.15, bus: musicBus });
          tone({ type: 'sine', f: midi(ch[0] + iv + 12), t, d: dur * 3.9, v: 0.05, a: 0.15, bus: musicBus });
        }
      },
    },
  };

  // ---- Songs ---------------------------------------------------------------------
  // Written-out tunes for the pubs and the lost night. `chords` is one chord per bar; `mel` is a list
  // of note/length pairs, lengths in beats, r = rest. `comp` is the accompaniment pattern.
  const NOTE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  function pitch(n) {          // 'f#5' -> midi number
    const m = /^([a-g])([#b]?)(\d)$/.exec(n);
    return 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  }
  function chord(c) {          // 'Bbm' -> [root in the octave below middle C, minor?]
    const m = /^([A-G])([#b]?)(m?)$/.exec(c);
    return [pitch(m[1].toLowerCase() + m[2] + '3'), m[3] ? 1 : 0];
  }
  const LEADS = {
    accordion(f, t, d) { tone({ type: 'sawtooth', f, t, d, v: 0.026, a: 0.03, hold: true, detune: -6, bus: musicBus }); tone({ type: 'square', f, t, d, v: 0.02, a: 0.03, hold: true, detune: 7, bus: musicBus }); },
    guitar(f, t, d) { tone({ type: 'triangle', f, t, d: d + 0.25, v: 0.26, bus: musicBus }); tone({ type: 'sawtooth', f, t, d: d * 0.6, v: 0.03, bus: musicBus }); },
    marimba(f, t, d) { tone({ type: 'sine', f, t, d: Math.min(d, 0.5), v: 0.3, bus: musicBus }); tone({ type: 'sine', f: f * 4, t, d: 0.07, v: 0.06, bus: musicBus }); },
    box(f, t, d) { tone({ type: 'sine', f: f * 2, t, d: d + 1, v: 0.06, detune: (Math.random() - 0.5) * 40, bus: musicBus }); tone({ type: 'sine', f: f * 4.02, t, d: 0.5, v: 0.03, bus: musicBus }); },
  };
  const bassNote = (n, t, d) => tone({ type: 'triangle', f: midi(n), t, d, v: 0.25, bus: musicBus });
  const stab = (root, min, t, d) => { for (const iv of [12, min ? 15 : 16, 19]) tone({ type: 'square', f: midi(root + iv), t, d, v: 0.035, bus: musicBus }); };
  const COMPS = {
    humppa(r, m, b, t, d) { if (b === 0) bassNote(r, t, d * 0.8); else stab(r, m, t, d * 0.4); },
    waltz(r, m, b, t, d) { if (b === 0) bassNote(r, t, d * 1.2); else stab(r, m, t, d * 0.45); },
    tango(r, m, b, t, d) { if (b === 0 || b === 2) bassNote(b ? r + 7 - 12 : r, t, d * 0.7); stab(r, m, t, d * 0.3); if (b === 3) stab(r, m, t + d / 2, d * 0.3); },
    twang(r, m, b, t, d) { bassNote(b === 2 ? r + 7 : r, t, d * 0.6); if (b % 2) { stab(r, m, t, d * 0.25); noise({ f: 2500, d: 0.08, v: 0.05, ftype: 'highpass', t, bus: musicBus }); } },
    island(r, m, b, t, d) { if (b === 0 || b === 2) bassNote(b ? r + 7 : r, t, d * 0.6); stab(r, m, t + d / 2, d * 0.25); },
    sneak(r, m, b, t, d) { if (b === 0 || b === 2) bassNote(b ? r + 7 : r, t, d * 0.3); },
    none() {},
  };
  function song(o) {
    const at = [];                                   // at[beat] = [[offset, midi, length], ...]
    let pos = 0;
    for (const tok of o.mel.trim().split(/\s+/)) {
      const [n, len] = tok.split('/');
      if (n !== 'r') (at[Math.floor(pos)] = at[Math.floor(pos)] || []).push([pos % 1, pitch(n), +len]);
      pos += +len;
    }
    const lead = LEADS[o.lead], comp = COMPS[o.comp];
    return {
      name: o.name, bpm: o.bpm, beats: o.beats, rounds: o.rounds || 2, length: pos, prog: o.chords.split(' ').map(chord),
      beat(tr, t, beat, ch, bar, dur) {
        comp(ch[0], ch[1], beat, t, dur);
        for (const [off, n, len] of at[(bar % tr.prog.length) * tr.beats + beat] || []) lead(midi(n), t + off * dur, len * dur * 0.92);
      },
    };
  }
  const SUMU = { chords: 'Am Am Dm Am Dm Am E Am Dm G C C Dm Am E Am', mel: `
    e5/1.5 d5/.5 c5/1 b4/1  a4/3 r/1  f5/1.5 e5/.5 d5/1 c5/1  e5/3 r/1
    d5/1 f5/1 a5/1.5 g5/.5  e5/1 c5/1 a4/2  b4/1 d5/1 g#4/1 b4/1  a4/3 r/1
    a5/2 f5/1 d5/1  g5/1.5 f5/.5 d5/1 b4/1  e5/2 g5/2  e5/3 r/1
    f5/1 e5/1 d5/1 f5/1  e5/1.5 c5/.5 a4/2  g#4/1 b4/1 e5/1 d5/1  a4/3 r/1` };
  Object.assign(TRACKS, {
    sumu: song({ name: 'Savonlinnan sumussa', bpm: 116, beats: 4, lead: 'accordion', comp: 'tango', ...SUMU }),
    kaiho: song({ name: 'Kerimäen Kaiho', bpm: 156, beats: 2, lead: 'accordion', comp: 'humppa',
      chords: 'Dm Dm A A A A Dm Dm Gm Gm Dm Dm A A Dm Dm', mel: `
      d5/.5 e5/.5 f5/.5 a5/.5  a5/1 f5/1  g5/.5 f5/.5 e5/.5 c#5/.5  e5/1.5 r/.5
      a4/.5 c#5/.5 e5/.5 g5/.5  g5/1 e5/1  f5/.5 e5/.5 d5/.5 e5/.5  d5/1.5 r/.5
      bb5/1 a5/.5 g5/.5  g5/1 d5/1  a5/1 g5/.5 f5/.5  f5/1 d5/1
      e5/.5 f5/.5 g5/.5 e5/.5  c#5/1 a4/1  d5/.5 a4/.5 f5/.5 e5/.5  d5/1 r/1` }),
    muta: song({ name: 'Puruveden pohjamutaa', bpm: 144, beats: 4, lead: 'guitar', comp: 'twang', rounds: 6,
      chords: 'Em Em Am Am C D Em Em', mel: `
      e4/1 g4/1 b4/1 e5/1  d5/.5 b4/.5 g4/1 b4/2  a4/1 c5/1 e5/1 a5/1  g5/.5 e5/.5 c5/1 e5/2
      g5/1.5 f#5/.5 e5/1 c5/1  f#5/1.5 e5/.5 d5/1 a4/1  b4/1 d5/1 g4/1 f#4/1  e4/3 r/1` }),
    ananas: song({ name: 'Ananaspitsa', bpm: 120, beats: 4, lead: 'marimba', comp: 'island', rounds: 3,
      chords: 'C F G C C F G C', mel: `
      g4/.5 c5/1 e5/.5 g5/1 e5/1  a5/1.5 g5/.5 f5/1 a4/1  b4/.5 d5/1 f5/.5 g5/1 d5/1  e5/3 r/1
      g5/.5 e5/1 c5/.5 e5/1 g4/1  a4/.5 c5/1 f5/.5 a5/1 f5/1  g5/.5 f5/1 d5/.5 b4/1 d5/1  c5/3 r/1` }),
    koira: song({ name: 'Wanhan Koiran valssi', bpm: 126, beats: 3, lead: 'accordion', comp: 'waltz',
      chords: 'Gm Gm Cm Gm Cm Gm D Gm Bb Bb F F Cm Gm D Gm', mel: `
      d5/2 g5/1  f#5/1 g5/1 bb5/1  a5/1 g5/1 eb5/1  d5/3  c5/2 eb5/1  d5/1 bb4/1 g4/1  a4/1 c5/1 f#4/1  g4/3
      f5/2 d5/1  bb5/3  a5/1 g5/1 f5/1  c5/3  eb5/1 g5/1 c5/1  bb4/1 d5/1 g5/1  f#5/1 eb5/1 c5/1  bb4/1 g4/2` }),
    polkka: song({ name: 'Rymyn polkka', bpm: 196, beats: 2, lead: 'accordion', comp: 'humppa', rounds: 3,
      chords: 'Em Em B Em Am Em B Em G G D D Am Em B Em', mel: `
      e5/.5 b4/.5 e5/.5 g5/.5  f#5/.5 g5/.5 b5/1  a5/.5 f#5/.5 d#5/.5 f#5/.5  g5/.5 e5/.5 b4/1
      c6/.5 b5/.5 a5/.5 c6/.5  b5/.5 g5/.5 e5/1  f#5/.5 a5/.5 f#5/.5 d#5/.5  e5/1 e5/.5 r/.5
      g5/.5 g5/.5 b5/.5 d6/.5  b5/1 g5/1  f#5/.5 f#5/.5 a5/.5 c6/.5  a5/1 f#5/1
      e5/.5 a5/.5 c6/.5 b5/.5  g5/.5 b5/.5 e5/1  d#5/.5 f#5/.5 b5/.5 a5/.5  g5/.5 f#5/.5 e5/1` }),
    // Only in the lost night: tiptoeing in the museum, the tango as a broken music box on the lake, the tap.
    hiipi: song({ bpm: 120, beats: 4, lead: 'marimba', comp: 'sneak', chords: 'Cm Cm Fm G', mel: `
      c5/.5 r/.5 eb5/.5 r/.5 g5/.5 r/.5 f#5/.5 r/.5  c6/.5 r/1.5 f#5/.5 r/.5 g5/.5 r/.5
      f5/.5 r/.5 ab5/.5 r/.5 c6/.5 r/.5 b5/.5 r/.5  d6/.5 r/1.5 g5/1 r/1` }),
    jarvi: song({ bpm: 76, beats: 4, lead: 'box', comp: 'none', ...SUMU }),
    hana: { bpm: 46, beats: 1, prog: [[0, 0]], beat(tr, t) { tone({ type: 'sine', f: 1900, f2: 900, t, d: 0.07, v: 0.16, bus: musicBus }); } },
  });
  // What the Kerihovi jukebox has; it moves on by itself after `rounds` times through a song.
  const JUKEBOX = ['sumu', 'kaiho', 'muta', 'ananas', 'polkka'];
  let juke = 0;
  function play(id) { juke = Math.max(0, JUKEBOX.indexOf(id)); music.kind = null; }

  function trackFor(g) {
    if (g.state === 'ending') return null;
    if (g.state === 'title') return 'otsikko';
    if (g.state === 'night') return GTK.night.song();
    if (g.scene === 'out' && GTK.blackout && GTK.blackout.active(g)) return null;       // the village is silent in a power cut
    if (g.scene === 'out') return 'humppa';
    if (g.scene === 'kirkko') return 'urut';
    if (g.scene === 'koira' || g.scene === 'marino') return 'koira';
    if (g.scene === 'europub') { if (g.evening) juke = 0; return JUKEBOX[juke]; }   // the prologue has the tango
    return null;
  }

  function updateMusic(g, dt) {
    const want = muted ? null : trackFor(g);
    if (musicBus) {                      // the music sinks at night and under dialogue
      const night = g.scene === 'out' && GTK.clock && GTK.clock.darkness(g) > 0.6;
      musicBus.gain.setTargetAtTime(MUSIC * (night ? 0.5 : 1) * (g.state === 'dialog' ? 0.55 : 1) * (g.rainLevel > 0.3 ? 0.8 : 1), now(), 0.4);
    }
    if (want !== music.kind) { music.kind = want; music.next = 0; music.beat = 0; music.bar = 0; }
    if (!want || !ctx || ctx.state !== 'running') return;
    const tr = TRACKS[want];
    const spb = 60 / tr.bpm;
    // Drunk: tempo drags and pitch gets seasick via global detune below.
    if (music.next === 0) music.next = now() + 0.05;
    while (music.next < now() + 0.3) {
      const ch = tr.prog[music.bar % tr.prog.length];
      tr.beat(tr, music.next, music.beat, ch, music.bar, spb);
      music.next += spb * (1 + Math.min(0.25, g.promille * 0.06));
      if (++music.beat >= tr.beats) { music.beat = 0; music.bar++; }
      if (want === JUKEBOX[juke] && g.state !== 'night' && !g.evening && music.bar >= tr.rounds * tr.prog.length) {
        juke = (juke + 1) % JUKEBOX.length; return;      // the next song starts on the next frame
      }
    }
  }

  // ---- Ambience -----------------------------------------------------------------
  // Continuous beds (wind, water, pub crowd, mains hum, dream drone) fade in and out with
  // where you are; random one-shots (birds, crickets, an owl, a distant dog, church bells,
  // clinking glasses, laughter, a dripping tap, a hen) are scheduled with per-type timers.
  const amb = { ready: false, t: {}, hour: -1 };
  const rnd = (a, b) => a + Math.random() * (b - a);

  function loopNoise(type, f, q) {
    const src = ctx.createBufferSource(); src.buffer = getNoise(); src.loop = true;
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; if (q && fl.Q) fl.Q.value = q;
    const gn = ctx.createGain(); gn.gain.value = 0.0001;
    src.connect(fl); fl.connect(gn); gn.connect(bedBus); src.start();
    return { src, fl, gn };
  }
  function lfo(target, rate, depth) {
    const o = ctx.createOscillator(), gn = ctx.createGain();
    o.frequency.value = rate; gn.gain.value = depth; o.connect(gn); gn.connect(target); o.start();
  }
  function ensureAmbient() {
    if (amb.ready || !ctx) return;
    amb.wind = loopNoise('lowpass', 500, 0.7); lfo(amb.wind.gn.gain, 0.13, 0.006);
    amb.water = loopNoise('bandpass', 900, 0.8); lfo(amb.water.fl.frequency, 0.35, 250);
    amb.crowd = loopNoise('bandpass', 420, 0.6); lfo(amb.crowd.gn.gain, 0.4, 0.012);
    amb.hum = { o: ctx.createOscillator(), o2: ctx.createOscillator(), gn: ctx.createGain() };
    amb.hum.o.type = 'sine'; amb.hum.o.frequency.value = 50; amb.hum.o2.type = 'sine'; amb.hum.o2.frequency.value = 100;
    amb.hum.gn.gain.value = 0.0001; amb.hum.o.connect(amb.hum.gn); amb.hum.o2.connect(amb.hum.gn); amb.hum.gn.connect(sfxBus); amb.hum.o.start(); amb.hum.o2.start();
    amb.dream = { o: ctx.createOscillator(), o2: ctx.createOscillator(), gn: ctx.createGain() };
    amb.dream.o.type = 'sawtooth'; amb.dream.o.frequency.value = 55; amb.dream.o2.type = 'sawtooth'; amb.dream.o2.frequency.value = 55.7;
    amb.dream.gn.gain.value = 0.0001; amb.dream.o.connect(amb.dream.gn); amb.dream.o2.connect(amb.dream.gn); amb.dream.gn.connect(sfxBus); amb.dream.o.start(); amb.dream.o2.start();
    amb.ready = true;
  }
  const rectDist = (r, x, y) => Math.hypot(Math.max(r.x - x, 0, x - (r.x + r.w)), Math.max(r.y - y, 0, y - (r.y + r.h)));

  // fire `name` when its timer runs out, then wait rnd(lo, hi) seconds
  function every(key, dt, lo, hi, fn) {
    amb.t[key] = (amb.t[key] === undefined ? rnd(0.5, hi) : amb.t[key]) - dt;
    if (amb.t[key] <= 0) { amb.t[key] = rnd(lo, hi); fn(); }
  }
  function chirp() {
    const t = now(), f = rnd(2300, 4300), n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) tone({ type: 'sine', f: f * (1 + i * 0.05), f2: f * (1.25 - i * 0.04), t: t + i * 0.07, d: 0.05, v: 0.022 });
  }

  function updateAmbient(g, dt) {
    ensureAmbient();
    if (!amb.ready) return;
    const out = g.scene === 'out' && g.state !== 'title';
    const p = g.promille || 0;
    const hour = GTK.clock ? (g.min / 60) % 24 : 12;
    const dark = GTK.clock ? GTK.clock.darkness(g) : 0;
    const dead = !!(GTK.blackout && GTK.blackout.active(g));
    const k = now();
    // beds
    const rain = g.rainLevel || 0;
    amb.wind.gn.gain.setTargetAtTime(out ? 0.018 + rain * 0.03 : 0.0001, k, 0.8);
    amb.wind.fl.frequency.setTargetAtTime(350 + rain * 900, k, 1);
    let wv = 0;
    if (out && GTK.world) {
      const pl = g.player; let best = 999;
      for (const s of GTK.world.swim) best = Math.min(best, rectDist(s, pl.x, pl.y));
      for (const w of GTK.world.water) best = Math.min(best, rectDist(w, pl.x, pl.y));
      wv = best < 140 ? (1 - best / 140) * 0.05 : 0;
    }
    amb.water.gn.gain.setTargetAtTime(Math.max(0.0001, wv), k, 0.4);
    const inPub = g.scene === 'europub' || g.scene === 'koira' || g.scene === 'marino';
    amb.crowd.gn.gain.setTargetAtTime(inPub ? 0.04 : 0.0001, k, 0.6);
    amb.hum.gn.gain.setTargetAtTime((g.scene === 'asunto' || g.scene === 'kmarket') && !dead ? 0.014 : 0.0001, k, 0.5);
    amb.dream.gn.gain.setTargetAtTime(p > 2 ? Math.min(0.07, (p - 2) * 0.07) : (dead && out ? 0.025 : 0.0001), k, 1.2);
    amb.dream.o2.frequency.setTargetAtTime(55 + 0.7 + Math.sin(g.time * 0.3) * 3 * Math.max(0, p - 1.5), k, 0.5);
    // one-shots (only while actually playing)
    if (g.state !== 'play') return;
    if (out) {
      if (dark < 0.3 && rain < 0.3 && hour >= 5 && hour < 21) every('bird', dt, 1.5, 5.5, chirp);
      if (dark > 0.6 && rain < 0.3) {
        every('cricket', dt, 0.22, 0.34, () => { const f = 4300 + Math.random() * 200; tone({ type: 'sine', f, d: 0.025, v: 0.012 }); tone({ type: 'sine', f, t: now() + 0.05, d: 0.025, v: 0.012 }); });
        every('owl', dt, 25, 50, () => sfx('owl'));
      }
      every('dog', dt, 35, 80, () => { if (Math.random() < 0.5) sfx('bark'); });
      // church bell once per game hour, far away
      const hr = Math.floor(g.min / 60);
      if (amb.hour >= 0 && hr !== amb.hour) { const n = (hr % 12) || 12; for (let i = 0; i < Math.min(n, 4); i++) setTimeout(() => sfx('bellfar'), i * 1400); }
      amb.hour = hr;
      // animals nearby
      const pl = g.player;
      for (const c of (g.critters || [])) {
        const d = Math.hypot(c.x - pl.x, c.y - pl.y);
        if (c.kind === 'kana' && g.q.kana === 1 && d < 200) every('cluck', dt, 2.5, 5, () => sfx('cluck'));
        if (c.kind === 'duck' && d < 160) every('quack', dt, 4, 9, () => sfx('quack'));
      }
    } else amb.hour = Math.floor(g.min / 60);
    if (inPub) {
      every('clink', dt, 3, 8, () => sfx('clink'));
      every('laugh', dt, 12, 28, () => sfx('laugh'));
    }
    if (g.scene === 'asunto') every('hiss', dt, 18, 40, () => sfx('hiss'));
    if (g.scene === 'asunto') every('drip', dt, 4, 9, () => { tone({ type: 'sine', f: 1900, f2: 900, d: 0.06, v: 0.035 }); });
    if (g.scene === 'asunto') every('crackle', dt, 0.3, 1.1, () => noise({ f: 3000 + Math.random() * 3000, d: 0.015, v: 0.05, ftype: 'highpass' }));
    // far gone: faint heartbeat while hungover, ghosts when hallucinating
    if (g.hangover > 70) every('heart', dt, 0.9, 0.9, () => { sfx('thump'); setTimeout(() => sfx('thump'), 190); });
  }

  // Sounds that come from changes in game state (not from the places themselves).
  function detectEvents(g, dt) {
    const clues = GTK.clues ? GTK.clues.count(g) : 0;
    if (st.clues !== undefined && clues > st.clues) sfx('clue');
    st.clues = clues;
    const qk = ['paketti', 'kissa', 'kalja', 'rehtori', 'velka', 'kello', 'hammas', 'murha', 'kukat', 'uimahousut', 'opa', 'pokkari', 'kana', 'tynnyri', 'sormus'];
    const qs = qk.reduce((a, k) => a + (g.q[k] || 0), 0);
    if (st.qsum !== undefined && qs > st.qsum && g.state === 'play') sfx('quest');
    st.qsum = qs;
    if (st.opaHits !== undefined && (g.q.opaHits || 0) > st.opaHits) sfx('splat');
    st.opaHits = g.q.opaHits || 0;
    if (st.kana !== undefined && g.q.kana > st.kana) sfx('cluck');
    st.kana = g.q.kana;
    const fishing = !!g.fishing;
    if (fishing && !st.fishing) sfx('cast');
    st.fishing = fishing;
    if (st.fishN !== undefined && (g.stats.fish || 0) > st.fishN) sfx('splash');
    st.fishN = g.stats.fish || 0;
    if (st.boOn !== undefined && !!g.boOn !== st.boOn) sfx(g.boOn ? 'powerdown' : 'powerup');
    st.boOn = !!g.boOn;
    if (g.state === 'journal' && st.gstate !== 'journal') sfx('rustle');
    if (g.state === 'menu' && st.gstate !== 'menu') sfx('tick');
    st.gstate = g.state;
    if (g.dlg && g.dlg.i !== st.dlgTick) { if (st.dlgTick !== undefined) sfx('tick'); st.dlgTick = g.dlg.i; } else if (!g.dlg) st.dlgTick = undefined;
    if (g.visions && g.visions.length > (st.vis || 0)) sfx('ghost');
    st.vis = g.visions ? g.visions.length : 0;
    // oars dipping while rowing
    if (g.flags.rowing && g.player.moving && g.state === 'play') every('oar', dt, 0.55, 0.55, () => noise({ f: 1100, f2: 400, d: 0.18, v: 0.07, a: 0.01 }));
    // radio crackle while a bulletin is up
    if (g.radioMsg) every('static', dt, 0.18, 0.5, () => noise({ f: 2500 + Math.random() * 2500, d: 0.05, v: 0.025, ftype: 'bandpass' }));
  }

  // ---- Drunk effect ------------------------------------------------------------

  function updateDrunk(g) {
    if (!ctx) return;
    const p = g.promille || 0;
    const cutoff = 20000 / (1 + p * p * 5);
    lowpass.frequency.setTargetAtTime(Math.max(500, cutoff), now(), 0.3);
    reverbSend.gain.setTargetAtTime(p > 1.6 ? Math.min(0.6, (p - 1.6) * 0.5) : 0, now(), 0.5);
    if (g.state === 'passout') lowpass.frequency.setTargetAtTime(300, now(), 0.2);
    // The lost night: the pub sinks away, then the songs come as if from the next room.
    if (g.state === 'night') {
      lowpass.frequency.setTargetAtTime(g.blackout >= 1 ? 2400 : 8000 - 7000 * (g.haze || 0), now(), 0.2);
      reverbSend.gain.setTargetAtTime(0.4, now(), 0.5);
    }
  }

  // ---- Per-frame: detect changes, play sounds ---------------------------------

  function update(g, dt) {
    if (!ctx) return;
    if (muted || ctx.state !== 'running') { stopEngine(); updateSiren({ siren: false }); }
    else {
      const drunk = g.promille > 1.2;
      // Rain patter outdoors, a splash when wading starts or a fish bites
      if (g.rainLevel > 0.2 && g.state === 'play') { st.rainT = (st.rainT || 0) - dt; if (st.rainT <= 0) { noise({ f: 3500 + Math.random() * 2000, d: 0.07, v: 0.011 * g.rainLevel, ftype: 'highpass' }); st.rainT = 0.04 + Math.random() * 0.06; } }
      const sw = !!g.swimming, bite = !!(g.fishing && g.fishing.state === 'bite');
      if ((sw && !st.swim) || (bite && !st.bite)) noise({ f: 1200, f2: 500, d: 0.25, v: 0.12 });
      st.swim = sw; st.bite = bite;
      if ((g.radioN || 0) > (st.radioN || 0)) { tone({ type: 'square', f: 880, d: 0.09, v: 0.06 }); tone({ type: 'square', f: 660, t: now() + 0.11, d: 0.09, v: 0.06 }); tone({ type: 'square', f: 880, t: now() + 0.22, d: 0.14, v: 0.06 }); }
      st.radioN = g.radioN || 0;
      if (st.scene !== null && g.scene !== st.scene) sfx('door');
      st.scene = g.scene;
      if (g.stats.drinks > st.drinks) sfx('gulp'); st.drinks = g.stats.drinks;
      if (g.stats.hits > st.hits) sfx('hit'); st.hits = g.stats.hits;
      if (g.vomits.length > st.vomits) sfx('puke'); st.vomits = g.vomits.length;
      if (g.q.kello > st.kello && g.q.kello >= 2) sfx('bell'); st.kello = g.q.kello;
      if (g.state !== st.state) {
        if (g.state === 'passout') sfx('passout');
        else if (st.state === 'passout' || st.state === 'night') sfx('wake');
        else if (g.state === 'ending') sfx('win');
      }
      st.state = g.state;
      const alive = g.pickups.filter(p => !p.alive).length;
      if (st.pickups >= 0 && alive > st.pickups) sfx('pickup'); st.pickups = alive;
      if (g.chasers.length > st.chasers) sfx('alert'); st.chasers = g.chasers.length;
      if ((g.stats.fines || 0) > st.fines) sfx('fine'); st.fines = g.stats.fines || 0;
      // Footsteps
      if (g.state === 'play' && !g.player.vehicle) {
        st.stepD += Math.hypot(g.player.x - st.px, g.player.y - st.py);
        if (st.stepD > (GTK.input.held('run') ? 13 : 9)) { st.stepD = 0; sfx('step'); }
      }
      st.px = g.player.x; st.py = g.player.y;
      // Dialogue blips follow the typewriter
      if (g.dlg) {
        if (g.dlg.i !== st.dlgI) { st.dlgI = g.dlg.i; st.dlgShown = 0; }
        const sh = Math.floor(g.dlg.shown || 0);
        if (sh > st.dlgShown) {
          if (sh % 2 === 0) blip(g.dlg.lines[g.dlg.i].who, drunk && g.dlg.lines[g.dlg.i].who === 'Sinä');
          st.dlgShown = sh;
        }
      } else { st.dlgI = -1; st.dlgShown = 0; }
      updateEngine(g);
      updateSiren(g);
      updateMusic(g, dt);
      detectEvents(g, dt);
      updateAmbient(g, dt);
    }
    updateDrunk(g);
  }

  // ---- Controls ---------------------------------------------------------------------

  function setMuted(m) { muted = m; applyVolume(); if (muted) { stopEngine(); } }
  function setVolume(v) { vol = U.clamp(v, 0, 1); applyVolume(); }

  window.addEventListener('keydown', (e) => {
    unlock();
    if (e.code === 'KeyM') setMuted(!muted);
  });
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('touchstart', unlock);

  applyVolume();

  return { update, sfx, unlock, setMuted, setVolume, isMuted: () => muted, volume: () => vol, SFX, TRACKS, JUKEBOX, play, playing: () => music.kind };
})();
