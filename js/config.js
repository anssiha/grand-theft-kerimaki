'use strict';

// Global namespace. Every module attaches itself to GTK so that the game
// works from file:// without a bundler (no ES modules needed).
window.GTK = window.GTK || {};

GTK.config = {
  viewW: 480,
  viewH: 270,

  walkSpeed: 58,
  runSpeed: 98,
  playerRadius: 4,
  interactRange: 26,

  pizzaPrice: 12,
  startMoney: 4,
  startHangover: 90, // 0..100
  startPromille: 0,
  maxPromille: 3.5,
  refuseAbovePromille: 2.5, // the bouncer will not let you in above this
  pizzaWaitSec: 12,         // time the kitchen needs after ordering

  promilleDecayPerSec: 0.007,
  hangoverDecayPerSec: 0.45,
};

// Vehicle definitions. Add a new entry here, then place it in world.js.
GTK.vehicleTypes = {
  mopo: {
    name: 'Mopo',
    max: 190, accel: 220, brake: 320, friction: 90, turn: 2.8,
    r: 6,
    color: '#c0392b',
  },
  traktori: {
    name: 'Traktori',
    max: 105, accel: 70, brake: 160, friction: 60, turn: 1.5,
    r: 12,
    color: '#2e8b3d',
  },
};
