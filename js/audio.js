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
  let ctx = null, master = null, lowpass = null, sfxBus = null, musicBus = null, reverbSend = null;
  let vol = 0.7, muted = false;
  try {
    const sv = localStorage.getItem('gtk.vol'); if (sv !== null) vol = U.clamp(parseFloat(sv) || 0, 0, 1);
    muted = localStorage.getItem('gtk.muted') === '1';
  } catch (e) { /* storage may be blocked */ }

  const st = {                    // previous-frame snapshot for change detection
    money: null, scene: null, drinks: 0, hits: 0, vomits: 0, kello: 0, state: null, stepD: 0, px: 0, py: 0,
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
      master = ctx.createGain();
      lowpass = ctx.createBiquadFilter(); lowpass.type = 'lowpass'; lowpass.frequency.value = 20000;
      sfxBus = ctx.createGain(); musicBus = ctx.createGain(); musicBus.gain.value = 0.45;
      sfxBus.connect(lowpass); musicBus.connect(lowpass); lowpass.connect(master); master.connect(ctx.destination);
      // Cheap reverb: feedback delay, only fed when very drunk.
      const dl = ctx.createDelay(1); dl.delayTime.value = 0.23;
      const fb = ctx.createGain(); fb.gain.value = 0.45;
      reverbSend = ctx.createGain(); reverbSend.gain.value = 0;
      lowpass.connect(reverbSend); reverbSend.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(master);
      applyVolume();
      return true;
    } catch (e) { ctx = null; return false; }
  }

  function applyVolume() {
    if (master) master.gain.value = muted ? 0 : vol * vol;
    try { localStorage.setItem('gtk.vol', String(vol)); localStorage.setItem('gtk.muted', muted ? '1' : '0'); } catch (e) { /* ignore */ }
    const b = document.getElementById('muteBtn');
    if (b) b.textContent = muted || vol === 0 ? '🔇' : '🔊';
  }

  // Browsers only allow audio after a user gesture.
  function unlock() {
    if (!ensure()) return;
    if (ctx.state === 'suspended') ctx.resume();
  }

  // ---- Synthesis helpers -----------------------------------------------

  function now() { return ctx.currentTime; }

  // One enveloped oscillator. opts: type, f, f2 (glide target), t (start), d (duration), v (volume), bus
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
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + o.d);
    osc.connect(gn); gn.connect(o.bus || sfxBus);
    osc.start(t0); osc.stop(t0 + o.d + 0.05);
    return osc;
  }

  let noiseBuf = null;
  function noise(o) {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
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
    step(g) { noise({ f: 700 + Math.random() * 400, d: 0.05, v: 0.05 }); },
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
  };

  function sfx(name) {
    if (!ctx || muted || ctx.state !== 'running') return;
    const f = SFX[name]; if (f) f();
  }

  // ---- Dialogue voices ---------------------------------------------------
  // Each speaker gets a tone: base pitch, waveform and wobble.
  const VOICES = {
    'Sinä': { f: 220, w: 'square' }, Pokkari: { f: 90, w: 'sawtooth' }, Pesonen: { f: 130, w: 'triangle' },
    Sepi: { f: 300, w: 'square', wob: 0.25 }, Erkko: { f: 70, w: 'sawtooth' }, Ilpo: { f: 160, w: 'square' },
    Ijäs: { f: 85, w: 'triangle' }, 'Håykkä': { f: 420, w: 'sine', wob: 0.15 }, Jari: { f: 190, w: 'square' },
    Mauno: { f: 110, w: 'triangle' }, Pappi: { f: 150, w: 'sine' }, Raili: { f: 330, w: 'triangle', wob: 0.1 },
    Reijo: { f: 140, w: 'square' }, Matti: { f: 175, w: 'square' }, Kauko: { f: 100, w: 'sine' },
  };
  function voiceFor(name) {
    if (VOICES[name]) return VOICES[name];
    let h = 0; for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
    return { f: 100 + (Math.abs(h) % 250), w: ['square', 'triangle', 'sawtooth'][Math.abs(h) % 3] };
  }
  function blip(who, drunk) {
    if (!ctx || muted || ctx.state !== 'running') return;
    const v = voiceFor(who);
    const f = v.f * (0.85 + Math.random() * 0.3) * (1 + (v.wob || 0) * (Math.random() - 0.5));
    tone({ type: v.w, f, f2: f * (drunk ? 0.8 : 1.05), d: 0.05, v: 0.07, detune: drunk ? (Math.random() - 0.5) * 300 : 0 });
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
        if (beat === 0) tone({ type: 'triangle', f: midi(root - 12), t, d: dur * 0.8, v: 0.5, bus: musicBus });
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
    jukebox: {  // slow schlager waltz, in the pubs
      bpm: 96, beats: 3, prog: [[57, 1], [62, 1], [64, 0], [57, 1], [60, 0], [62, 1], [64, 0], [57, 1]],
      beat(tr, t, beat, ch, bar, dur) {
        const root = ch[0], sc = ch[1] ? MIN : MAJ;
        if (beat === 0) tone({ type: 'triangle', f: midi(root - 12), t, d: dur * 1.4, v: 0.5, bus: musicBus });
        else for (const iv of [0, ch[1] ? 3 : 4, 7]) tone({ type: 'sawtooth', f: midi(root + iv), t, d: dur * 0.5, v: 0.04, bus: musicBus });
        if (beat === 0 || Math.random() < 0.4) {
          tr.mel = U.clamp((tr.mel || 7) + (Math.random() < 0.5 ? -1 : 1), 3, 11);
          tone({ type: 'sine', f: midi(root + 12 + sc[tr.mel % 7] + 12 * Math.floor(tr.mel / 7) - 12), t, d: dur * 0.9, v: 0.14, bus: musicBus });
        }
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

  function trackFor(g) {
    if (g.state === 'title' || g.state === 'ending') return null;
    if (g.scene === 'out') return 'humppa';
    if (g.scene === 'kirkko') return 'urut';
    if (g.scene === 'europub' || g.scene === 'koira') return 'jukebox';
    return null;
  }

  function updateMusic(g, dt) {
    const want = muted ? null : trackFor(g);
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
    }
  }

  // ---- Drunk effect ------------------------------------------------------------

  function updateDrunk(g) {
    if (!ctx) return;
    const p = g.promille || 0;
    const cutoff = 20000 / (1 + p * p * 5);
    lowpass.frequency.setTargetAtTime(Math.max(500, cutoff), now(), 0.3);
    reverbSend.gain.setTargetAtTime(p > 1.6 ? Math.min(0.6, (p - 1.6) * 0.5) : 0, now(), 0.5);
    if (g.state === 'passout') lowpass.frequency.setTargetAtTime(300, now(), 0.2);
  }

  // ---- Per-frame: detect changes, play sounds ---------------------------------

  function update(g, dt) {
    if (!ctx) return;
    if (muted || ctx.state !== 'running') { stopEngine(); updateSiren({ siren: false }); }
    else {
      const drunk = g.promille > 1.2;
      if (st.money !== null) {
        if (g.money > st.money) sfx('coin'); else if (g.money < st.money) sfx('pay');
      }
      st.money = g.money;
      // Rain patter outdoors, a splash when wading starts or a fish bites
      if (g.rainLevel > 0.2 && g.state === 'play') { st.rainT = (st.rainT || 0) - dt; if (st.rainT <= 0) { noise({ f: 3500 + Math.random() * 2000, d: 0.07, v: 0.02 * g.rainLevel, ftype: 'highpass' }); st.rainT = 0.04 + Math.random() * 0.06; } }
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
        else if (st.state === 'passout') sfx('wake');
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

  function bindUi() {
    const b = document.getElementById('muteBtn'), r = document.getElementById('volRange');
    if (b) b.addEventListener('click', (e) => { unlock(); setMuted(!muted); e.target.blur(); });
    if (r) {
      r.value = String(Math.round(vol * 100));
      r.addEventListener('input', (e) => { unlock(); setVolume(parseInt(e.target.value, 10) / 100); if (muted && vol > 0) setMuted(false); });
      r.addEventListener('change', (e) => e.target.blur());
    }
    applyVolume();
  }
  bindUi();

  return { update, sfx, unlock, setMuted, setVolume, isMuted: () => muted, volume: () => vol, SFX, TRACKS };
})();
