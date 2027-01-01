'use strict';

// Global namespace. Every module attaches itself to GTK so that the game
// works from file:// without a bundler (no ES modules needed).
window.GTK = window.GTK || {};

// Money is gone from the game (payments are MobilePay jokes that never arrive). The switched-off side
// stories (config.sideQuests) still mention these rewards and need a rewrite when they return.
GTK.rewards = { kissa: 4, kalja: 3, rehtori: 4, kello: 3, velka: 3 };
GTK.R = GTK.rewards;

GTK.config = {
  // The side stories (cat, tooth, flowers, ...) are switched off for now; the three quests that give
  // the boat parts (package chain, pike bite, Opa's Saab) always run. Set to true to bring the rest back.
  sideQuests: false,

  viewW: 480,
  viewH: 270,

  walkSpeed: 58,
  runSpeed: 98,
  playerRadius: 4,
  interactRange: 26,

  startHangover: 90, // 0..100
  startPromille: 0,
  maxPromille: 3.5,
  refuseAbovePromille: 1.8, // the bouncer will not let you in above this
  crashSpeed: 125,          // hitting a solid at or above this speed sends you to the health centre
  crashMinutes: 90,         // game minutes lost to the stay
  startHour: 10,            // the game starts at 10:00
  minutesPerSec: 0.8,       // game minutes per real second (1 game hour = 75 s)
  pubCloseHour: 2,          // closing time, hours after midnight        // extra beer from Pesonen while waiting for the pizza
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
  pyora: {
    name: 'Håykän vuokrapyörä',
    max: 120, accel: 90, brake: 200, friction: 70, turn: 2.4,
    r: 5,
    color: '#3a6ac8',
    silent: true,
  },
  traktori: {
    name: 'Traktori',
    max: 105, accel: 70, brake: 160, friction: 60, turn: 1.5,
    r: 12,
    color: '#2e8b3d',
  },
};
