'use strict';

// Chase engine: generic pursuers (police now, the janitor later) plus the
// "heat" meter that decides when the police show up.
//
// A chaser is a plain object in g.chasers:
//   { kind, name, x, y, scene, state, t, far, ride, stun, bias, h, face }
// states: alert (shouting, not moving yet) -> chase -> (caught | escaped)
//         waiting: the player went indoors; chaser waits outside for a while.
// Behaviour per kind lives in GTK.chaserTypes. Adding a pursuer = adding a type.

GTK.chaserTypes = {
  poliisi: {
    name: 'Jari',
    speed: 66,          // on foot (player walks 58, runs 98)
    rideSpeed: 135,     // on the police moped (player moped tops out at 190)
    catchDist: 9,
    giveUpDist: 420,    // px away for giveUpTime seconds = player escaped
    giveUpTime: 7,
    waitIndoors: 12,    // seconds he waits outside the door
    followDoors: false,
    look: { shirt: '#2f4f9a', pants: '#1f2a4a', hair: '#3a2a1a', cap: '#1b2a6a' },
    alertText: 'POLIISI! PYSÄHDY!',
  },
};

GTK.chaserTypes.ilpo = {
  name: 'Ilpo',
  speed: 64,            // just slower than a running player (98), faster than a hungover walk
  rideSpeed: 64,
  catchDist: 10,
  giveUpDist: 300,
  giveUpTime: 5,
  waitIndoors: 0,
  followDoors: true,    // follows you through doors
  look: { shirt: '#2d5d8a', pants: '#2d5d8a', hair: '#4a3a2a', cap: '#2a2a2a' },
  alertText: 'KUKA OKSENSI MUN LATTIALLE?!',
};

GTK.chase = (function () {
  const U = GTK.util, W = GTK.world;

  function init(g) {
    g.chasers = [];
    g.heat = 0;
    g.heatHits = 0;
    g.heatDrunkDriving = false;
    g.policeCd = 0;
    g.siren = false;
  }

  function addHeat(g, amount, reason) {
    g.heat = Math.min(100, g.heat + amount);
    if (reason === 'hit') g.heatHits++;
    if (reason === 'drunkdrive') g.heatDrunkDriving = true;
  }

  function chasing(g, kind) {
    return g.chasers.some(c => (!kind || c.kind === kind));
  }

  // Pick a spot on a road, out of sight but not too far from the player.
  function roadSpawnPoint(g) {
    const pl = g.player;
    for (let i = 0; i < 60; i++) {
      const r = W.roads[(Math.random() * W.roads.length) | 0];
      const x = r.x + 6 + Math.random() * Math.max(1, r.w - 12);
      const y = r.y + 6 + Math.random() * Math.max(1, r.h - 12);
      const d = U.dist(x, y, pl.x, pl.y);
      if (d > 240 && d < 420 && !g.collides(x, y, 5)) return { x, y };
    }
    return null;
  }

  function spawn(g, kind, at) {
    const def = GTK.chaserTypes[kind];
    const p = at || roadSpawnPoint(g);
    if (!p) return null;
    const c = {
      kind, name: def.name, x: p.x, y: p.y, scene: at && at.scene ? at.scene : 'out', state: 'alert', t: 0.9,
      far: 0, ride: false, stun: 0, bias: Math.random() < 0.5 ? 1 : -1, h: 0, face: 1, wait: 0, bubble: null,
    };
    g.chasers.push(c);
    c.bubble = { text: def.alertText || '!', t: 1.6 };
    return c;
  }

  function remove(g, c) { g.chasers = g.chasers.filter(x => x !== c); }

  // Move toward (tx, ty), sidestepping obstacles by trying rotated headings.
  function steer(g, c, tx, ty, speed, dt) {
    const r = c.ride ? 5 : 4;
    const base = Math.atan2(ty - c.y, tx - c.x);
    const offs = [0, 0.55 * c.bias, -0.55 * c.bias, 1.1 * c.bias, -1.1 * c.bias, 1.7 * c.bias, -1.7 * c.bias, 2.6 * c.bias];
    for (const off of offs) {
      const a = base + off;
      const nx = c.x + Math.cos(a) * 10, ny = c.y + Math.sin(a) * 10;
      if (!g.collides(nx, ny, r)) {
        g.moveCollide(c, Math.cos(a) * speed * dt, Math.sin(a) * speed * dt, r);
        c.h = a;
        if (Math.cos(a) > 0.2) c.face = 1; else if (Math.cos(a) < -0.2) c.face = -1;
        return;
      }
    }
  }

  function escape(g, c, msg) {
    remove(g, c);
    if (c.kind === 'poliisi') {
      g.heat = 0; g.heatHits = 0; g.heatDrunkDriving = false;
      g.policeCd = 25;
    }
    if (msg) g.toast(msg, 3);
  }

  function update(g, dt) {
    const pl = g.player;
    if (g.policeCd > 0) g.policeCd -= dt;

    // Heat sources and decay
    const policeOn = chasing(g, 'poliisi');
    if (pl.vehicle && g.promille > 0.4 && g.scene === 'out') {
      addHeat(g, Math.min(6, 4 * g.promille) * dt, 'drunkdrive');
    } else if (g.heat > 0) {
      g.heat = Math.max(0, g.heat - (policeOn ? 1 : 4) * dt);
      if (g.heat === 0 && !policeOn) { g.heatHits = 0; g.heatDrunkDriving = false; }
    }

    // Police dispatch
    const night = GTK.clock && GTK.clock.isNight(g);
    if (g.heat >= (night ? 15 : 30) && g.policeCd <= 0 && g.scene === 'out' && !policeOn && g.state === 'play') {
      if (spawn(g, 'poliisi')) g.toast('Poliisi huomasi sinut! Karkaa tai selvitä asia.', 3.5);
    }

    g.siren = false;
    for (const c of g.chasers.slice()) {
      const def = GTK.chaserTypes[c.kind];
      if (c.bubble) { c.bubble.t -= dt; if (c.bubble.t <= 0) c.bubble = null; }
      if (c.stun > 0) { c.stun -= dt; continue; }

      // The player went through a door.
      if (g.scene !== c.scene) {
        if (def.followDoors) {
          // Walks through the same door a moment later.
          if (!c.pending) { c.pending = true; c.wait = 0.9; c.from = c.scene; }
          c.wait -= dt;
          if (c.wait <= 0) {
            let pos;
            if (g.scene === 'out') {
              const b = W.buildings.find(bb => bb.enter === c.from);
              pos = { x: b.door.x, y: b.y + b.h + 10 };
            } else pos = W.interiors[g.scene].spawn;
            c.scene = g.scene; c.x = pos.x; c.y = pos.y; c.pending = false; c.state = 'chase';
          }
          continue;
        }
        if (c.state !== 'waiting') { c.state = 'waiting'; c.wait = def.waitIndoors; }
        c.wait -= dt;
        if (c.wait <= 0) { escape(g, c, c.kind === 'poliisi' ? 'Poliisi kyllästyi odottamaan.' : null); }
        continue;
      }
      if (c.state === 'waiting') { c.state = 'chase'; c.bubble = { text: 'TÄÄLLÄ SE ON!', t: 1.4 }; }

      const dx = pl.x - c.x, dy = pl.y - c.y, d = Math.hypot(dx, dy);
      if (c.kind === 'poliisi') g.siren = g.siren || c.state !== 'waiting';

      if (c.state === 'alert') {
        c.t -= dt;
        if (Math.abs(dx) > 1) c.face = dx > 0 ? 1 : -1;
        if (c.t <= 0) c.state = 'chase';
        continue;
      }

      // chase
      c.ride = c.kind === 'poliisi' && (!!pl.vehicle || g.heat >= 60);
      const speed = c.ride ? def.rideSpeed : def.speed;
      steer(g, c, pl.x, pl.y, speed, dt);

      const reach = def.catchDist + (pl.vehicle ? pl.vehicle.type.r : 0);
      if (d < reach) {
        // Ramming at speed knocks the officer over instead of getting caught.
        if (pl.vehicle && Math.abs(pl.vehicle.speed) > 90) {
          c.stun = 2.5;
          c.bubble = { text: U.pick(GTK.dialogue.hitLines), t: 1.8 };
          addHeat(g, 15, 'hit');
          g.shake = 4;
        } else if (def.onCatch) {
          def.onCatch(g, c);
          return;
        }
      }
      if (d > def.giveUpDist) c.far += dt; else c.far = 0;
      if (c.far > def.giveUpTime) escape(g, c, 'Poliisi menetti sinut. Hengitä.');
    }
  }

  // Overnight in the cell. Used when you cannot pay the fine.
  function jail(g) {
    const I = W.interiors.poliisiasema;
    g.changeScene('poliisiasema', I.jail.x, I.jail.y);
    g.promille = Math.min(g.promille, 0.3);
    g.hangover = Math.min(100, g.hangover + 10);
    g.flags.jailed = (g.flags.jailed || 0) + 1;
    if (g.flags.jailed >= 3) { g.state = 'play'; g.win('putka'); return; }
    g.openDialog('Sinä', GTK.dialogue.jailWake(g), () => { g.give('kahvi'); });
  }

  // Ilpo catches you: mop duty.
  GTK.chaserTypes.ilpo.onCatch = function (g, c) {
    g.openDialog('Ilpo', GTK.dialogue.ilpoCatch(g), () => {
      const cost = Math.min(g.money, 3);
      g.money -= cost;
      g.hangover = Math.min(100, g.hangover + 10);
      g.flags.mopped = (g.flags.mopped || 0) + 1;
      g.vomits = g.vomits.filter(v => v.scene !== 'koulu');   // you cleaned it
      remove(g, c);
      const b = W.buildings.find(bb => bb.id === 'koulu');
      g.changeScene('out', b.door.x, b.y + b.h + 12);
      g.toast('Lattia pesty. Ämpäri ja moppi maksoivat ' + cost + ' €.', 3);
    });
  };

  // Police behaviour on catching the player.
  GTK.chaserTypes.poliisi.onCatch = function (g, c) {
    const pl = g.player;
    const fine = 5 + (g.heatDrunkDriving ? 6 : 0) + 3 * Math.min(3, g.heatHits);
    const paid = Math.min(g.money, fine);
    const canPay = g.money >= fine;
    const info = { fine, paid, canPay, promille: g.promille, drunkDriving: g.heatDrunkDriving, hits: g.heatHits };
    // Impound the vehicle: it ends up outside the station.
    if (pl.vehicle) {
      const v = pl.vehicle;
      pl.vehicle = null; v.speed = 0;
      const b = W.buildings.find(bb => bb.id === 'poliisi');
      v.x = b.door.x + 34; v.y = b.y + b.h + 24;
    }
    g.state = 'play';
    g.openDialog('Jari', GTK.dialogue.arrest(g, info), () => {
      g.money -= paid;
      g.stats.fines = (g.stats.fines || 0) + paid;
      g.heat = 0; g.heatHits = 0; g.heatDrunkDriving = false;
      g.policeCd = 40;
      remove(g, c);
      if (!canPay) jail(g);
    });
  };

  return { init, update, spawn, remove, addHeat, chasing, jail };
})();
