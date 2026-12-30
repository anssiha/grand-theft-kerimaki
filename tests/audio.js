'use strict';
// Audio runs against a recording fake AudioContext. Run: node tests/audio.js
const fs = require('fs'), path = require('path');
const stats = { osc: 0, noise: 0, nodes: 0 };
function fakeNode() {
  const n = new Proxy(function () {}, {
    get(t, k) {
      if (k === 'connect') return (x) => x;
      if (k === 'start' || k === 'stop') return () => {};
      if (k in t) return t[k];
      if (['frequency', 'gain', 'detune', 'delayTime', 'Q'].includes(k)) return (t[k] = { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {} });
      return undefined;
    },
    set(t, k, v) { t[k] = v; return true; },
  });
  stats.nodes++; return n;
}
class FakeAC {
  constructor() { this.currentTime = 0; this.state = 'running'; this.sampleRate = 8000; this.destination = fakeNode(); FakeAC.last = this; }
  createOscillator() { stats.osc++; return fakeNode(); }
  createGain() { return fakeNode(); } createBiquadFilter() { return fakeNode(); } createDelay() { return fakeNode(); }
  createBufferSource() { stats.noise++; return fakeNode(); }
  createBuffer(c, n) { return { getChannelData: () => new Float32Array(n) }; }
  resume() { this.state = 'running'; }
}
// Patch the harness sandbox before scripts load.
const Module = require('module');
const src = fs.readFileSync(path.join(__dirname, 'harness.js'), 'utf8').replace('AudioContext: undefined,', 'AudioContext: global.__FakeAC,');
global.__FakeAC = FakeAC;
const m = new Module(path.join(__dirname, 'harness_patched.js')); m.filename = path.join(__dirname, 'harness_patched.js'); m.paths = Module._nodeModulePaths(__dirname);
m._compile(src, m.filename);
const h = m.exports();
const { g, GTK, step, press, key, talkAll, check } = h;
step(3); key('KeyM', true); key('KeyM', false);   // first gesture unlocks and toggles mute
check('M mutes', GTK.audio.isMuted()); key('KeyM', true); key('KeyM', false);
check('M unmutes', !GTK.audio.isMuted());
press('KeyE'); step(2);
const before = stats.osc;
step(120); check('outdoor music schedules notes', stats.osc > before + 10, stats.osc - before);
g.state = 'play'; g.scene = 'kirkko'; step(120);
check('organ track in church', GTK.audio.TRACKS.urut && stats.osc > before + 20);
for (const name of Object.keys(GTK.audio.SFX)) { let ok = true; try { GTK.audio.sfx(name); } catch (e) { ok = false; console.log(e); } check('sfx ' + name + ' runs', ok); }
// Dialogue blips + driving + siren + drunk must not throw
g.scene = 'out'; g.promille = 2.2; g.siren = true; g.chasers = []; step(30);
const mopo = g.vehicles[0]; mopo.speed = 120; g.player.vehicle = mopo; step(30);
check('engine/siren/drunk update without errors', true);
g.player.vehicle = null; g.siren = false;
g.state = 'play'; h.visit('reijo'); check('dialogue with blips completes', g.state === 'play');
GTK.audio.setVolume(0.3); check('volume stored', Math.abs(GTK.audio.volume() - 0.3) < 1e-9);
h.done();
