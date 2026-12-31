'use strict';

// World data. Everything here is plain data: add a building, NPC, pickup or
// vehicle by adding an entry. Coordinates are world pixels (2400 x 1600).
//
// Rough layout:
//   south-west: Harjumaja (start)      centre: church, school
//   centre-east: Wanha Koira, Europub  south: stadium    far east: lake + fish museum
GTK.world = (function () {
  const U = GTK.util;
  const w = 2400, h = 1600;

  const roads = [
    { x: 0,    y: 880,  w: 2280, h: 30 },   // main road (east-west)
    { x: 480,  y: 880,  w: 30,   h: 520 },  // down to Harjumaja
    { x: 1400, y: 230,  w: 30,   h: 1370 }, // village road (north-south)
    { x: 1900, y: 230,  w: 30,   h: 680 },  // to the museum
    { x: 1085, y: 710,  w: 30,   h: 170 },  // church
    { x: 665,  y: 700,  w: 30,   h: 180 },  // school
    { x: 1430, y: 782,  w: 150,  h: 20 },   // Wanha Koira
    { x: 1430, y: 1112, w: 150,  h: 20 },   // Europub
    { x: 1930, y: 672,  w: 240,  h: 20 },   // museum
    { x: 1760, y: 830,  w: 30,   h: 50 },   // police station
  ];

  // kind: sand | asphalt | track | field  (walkable, drawn under buildings)
  const ground = [
    { kind: 'sand',    x: 150,  y: 1130, w: 330, h: 260 }, // Harjumaja sand field (woods to the west)
    { kind: 'asphalt', x: 580,  y: 700,  w: 200, h: 140 }, // school yard
    { kind: 'track',   x: 1000, y: 1080, w: 340, h: 220 }, // stadium track
    { kind: 'field',   x: 1030, y: 1110, w: 280, h: 160 }, // stadium pitch
  ];

  // Solid water. The lake runs along the east edge and the north-east bay.
  // The pier behind the museum (y 604-628) is a gap in the water.
  // Nuotiosaari ("campfire island") sits in the north-east bay: the bay is built from four
  // rectangles around the island, so the island itself is walkable land that only a boat reaches.
  const island = { x: 1970, y: 62, w: 160, h: 88, name: 'Nuotiosaari' };
  const campfire = { x: 2030, y: 112 };
  const boatIsle = { x: 2148, y: 108 };      // where the boat waits east of the island
  const landIsle = { x: 2118, y: 108 };      // where you step ashore
  const water = [
    { x: 2280, y: 0,   w: 120, h: 604 },
    { x: 2280, y: 628, w: 120, h: 972 },
    { x: 2352, y: 604, w: 48,  h: 24 },     // open water at the end of the pier
    { x: 1700, y: 0,   w: 700, h: island.y },                                          // bay, north of the island
    { x: 1700, y: island.y + island.h, w: 700, h: 230 - island.y - island.h },         // bay, south of the island
    { x: 1700, y: island.y, w: island.x - 1700, h: island.h },                         // bay, west of the island
    { x: island.x + island.w, y: island.y, w: 2400 - island.x - island.w, h: island.h }, // bay, east of the island
  ];
  // Chamfered corners: little water notches make the island look less like a rectangle.
  [[island.x, island.y], [island.x + island.w - 16, island.y], [island.x, island.y + island.h - 16], [island.x + island.w - 16, island.y + island.h - 16]]
    .forEach(([x, y]) => water.push({ x, y, w: 16, h: 16 }));
  // Swimming spots: walkable shallow water (not solid). Jouhenjoki is dirty and makes you smell;
  // Kirkkolampi (the beach by the church) washes the smell off.
  const swim = [
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 520, y: 1352, w: 420, h: 22 },
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 920, y: 1362, w: 470, h: 22 },
    { id: 'kirkkolampi', name: 'Kirkkolampi', dirty: false, x: 790, y: 430,  w: 120, h: 76 },
  ];
  const pier = { x: 2256, y: 604, w: 96, h: 24 };
  const boat = { x: 2374, y: 616 };          // the old rowing boat that sank at the end of the pier (and floats again once repaired)

  // style: lodge | church | school | stands | house | pub | museum
  // door.x is on the south wall; the door's y is b.y + b.h.
  const buildings = [
    { id: 'harjumaja', name: 'Harjumaja',   style: 'lodge',  x: 130,  y: 1060, w: 130, h: 70,  wall: '#8a5a32', roof: '#4a3a32', door: { x: 195 }, enter: 'harjumaja' },
    { id: 'kirkko',    name: 'Kerimäen kirkko', style: 'church', x: 950, y: 450, w: 300, h: 260, wall: '#e8dfc0', roof: '#3f6b4a', door: { x: 1100 }, enter: 'kirkko' },
    { id: 'koulu',     name: 'Kerimäen koulu', style: 'school', x: 580, y: 600, w: 200, h: 100, wall: '#d8b24a', roof: '#a8442f', door: { x: 680 }, enter: 'koulu' },
    { id: 'stadion',   name: 'Stadion',     style: 'stands', x: 1000, y: 1040, w: 340, h: 36,  wall: '#555a62', roof: '#b03a2e', door: { x: 1170 }, enter: 'katsomo' },
    { id: 'koira',     name: 'Wanha Koira & Kermakannu', style: 'house', logs: true, x: 1470, y: 690, w: 160, h: 90, wall: '#7a5230', roof: '#3b2b22', door: { x: 1550 }, enter: 'koira' },
    { id: 'europub',   name: 'EUROPUB',     style: 'pub',    x: 1470, y: 1010, w: 170, h: 100, wall: '#8b3a2f', roof: '#2b2b33', door: { x: 1555 }, labelColor: '#ffd84a', enter: 'europub' },
    { id: 'kmarket',    name: 'Sairasen kauppa', style: 'house', x: 610, y: 940, w: 170, h: 84, wall: '#e8e4d8', roof: '#c8262a', door: { x: 695 }, enter: 'kmarket', labelColor: '#ffffff' },
    { id: 'nakkikioski', name: 'Nakkikioski', style: 'house', x: 850, y: 800, w: 70, h: 44, wall: '#e0d6a8', roof: '#b03a2e', door: { x: 885 }, labelColor: '#ffd84a' },
    { id: 'poliisi',    name: 'Poliisiasema', style: 'house', x: 1700, y: 740, w: 150, h: 90, wall: '#cfd6dc', roof: '#2f4f9a', door: { x: 1775 }, enter: 'poliisiasema', labelColor: '#9fc4ff' },
    { id: 'terveyskeskus', name: 'Terveyskeskus', style: 'house', x: 1160, y: 925, w: 150, h: 70, wall: '#eef0ec', roof: '#2f8a7a', door: { x: 1235 }, enter: 'terveyskeskus', labelColor: '#ffffff' },
    { id: 'kalamuseo', name: 'Järvikalamuseo', style: 'museum', x: 2060, y: 560, w: 190, h: 110, wall: '#9bb7c9', roof: '#456b8a', door: { x: 2150 }, enter: 'kalamuseo' },
  ];

  // Opa's car in the Europub yard (solid, drawn dynamically so it can show egg splats)
  const car = { x: 1668, y: 1040, w: 58, h: 28 };

  const start = { x: 104, y: 1268 };  // on the anthill, in the west woods of Harjumaja

  // Where the arrow points and where the game is won (talk to the bouncer).
  const goal = { x: 1555, y: 1124 };

  const npcs = [
    { id: 'reijo',    name: 'Reijo',   x: 330,  y: 1190, shirt: '#2e6f9e', pants: '#3a3a3a', hair: '#bbbbbb' },
    { id: 'ilpo',     name: 'Ilpo',    x: 740,  y: 765,  shirt: '#2d5d8a', pants: '#2d5d8a', hair: '#4a3a2a', cap: '#2a2a2a' },
    { id: 'pappi',    name: 'Pappi',   x: 1145, y: 742,  shirt: '#161616', pants: '#161616', hair: '#8a8a8a', collar: true },
    { id: 'raili',    name: 'Raili',   x: 1368, y: 1180, shirt: '#b0508c', pants: '#6a4a6a', hair: '#e6e6e6' },
    { id: 'matti',    name: 'Matti',   x: 1585, y: 800,  shirt: '#a0762a', pants: '#3a2f20', hair: '#2a1a0a' },
    { id: 'hayka',    name: 'Håykkä',  x: 520,  y: 895,  shirt: '#7a4a8a', pants: '#4a3a5a', hair: '#e0e0e0', bike: true, speed: 50,
      route: [{ x: 520, y: 895 }, { x: 1415, y: 895 }, { x: 1915, y: 895 }, { x: 1915, y: 350 }, { x: 1915, y: 895 }, { x: 1415, y: 895 }, { x: 1415, y: 1300 }, { x: 1415, y: 895 }] },
    { id: 'kalle',    name: 'Kalle',   x: 2100, y: 702,  shirt: '#2a7a8a', pants: '#2a2a3a', hair: '#7a4a1a' },
    { id: 'tuula',    name: 'Tuula',   x: 885,  y: 866,  reach: 40, shirt: '#c0562a', pants: '#3a3a3a', hair: '#8a5a2a' },
    { id: 'lasse',    name: 'Lasse',   x: 1385, y: 1062, shirt: '#2a5a9a', pants: '#2a2a3a', hair: '#cccccc', cap: '#b03a2e', stache: true },
    { id: 'seppo',    name: 'Seppo',   x: 700,  y: 900,  ambient: true, talk: 'ambient', speed: 28, shirt: '#6a7a3a', pants: '#3a3a2a', hair: '#7a5a2a', intro: ['Seppo. Kävelen tätä tietä päivittäin. Ei syytä. Se on vain tie.'],
      route: [{ x: 700, y: 900 }, { x: 1380, y: 900 }] },
    { id: 'aune',     name: 'Aune',    x: 1415, y: 320,  ambient: true, talk: 'ambient', speed: 24, shirt: '#8a4a6a', pants: '#4a4a5a', hair: '#e8e8e8', intro: ['Aune. Mie käyn kaupassa. Kauppa on kiinni. Mie käyn silti.'],
      route: [{ x: 1415, y: 320 }, { x: 1415, y: 860 }] },
    { id: 'tapio',    name: 'Tapio',   x: 1600, y: 900,  ambient: true, talk: 'ambient', speed: 32, shirt: '#3a6a5a', pants: '#2a3a4a', hair: '#4a3a2a', intro: ['Tapio. Mie etsin kalaa. Se on kyllä museossa. Mutta mie etsin silti.'],
      route: [{ x: 1600, y: 900 }, { x: 2200, y: 900 }] },
    // Kimmo sleeps by the campfire on the island. Hidden (scene 'hidden') until the player has the "vene" clue; see finale.js.
    // Opa (car owner) walks between his car and the Europub bar; Kosti is owed money for fish. See sidequests.js.
    { id: 'opa', name: 'Opa', x: 1660, y: 1078, face: -1, shirt: '#2a4a6a', pants: '#2a2a2a', hair: '#1a1a1a', shades: true },
    { id: 'kosti', name: 'Kosti', x: 1700, y: 1140, shirt: '#8a9a4a', pants: '#3a3a2a', hair: '#8a6a3a', stache: true },
    // Night life (schedule.js hides them by day) and the bride
    { id: 'tapani', name: 'Tapani', x: 2300, y: 612, talk: 'tapani', ambient: true, barks: ['Kuha puree yöllä.', 'Hss. Kalat kuulevat.', 'Yöllä vesi on ihan eri vesi.'], shirt: '#2a3a2a', pants: '#2a2a2a', hair: '#8a8a8a', cap: '#3a4a2a', stache: true },
    { id: 'raija', name: 'Raija', x: 1120, y: 770, talk: 'raija', ambient: true, barks: ['Yölenkki on terveellistä.', 'Kuu on tänään liian iso.', 'Älä katso. Mie en oo täällä.'], shirt: '#6a2a6a', pants: '#2a2a3a', hair: '#c8c0b0' },
    { id: 'unikalle', name: 'Uni-Kalle', x: 640, y: 1052, talk: 'unikalle', ambient: true, barks: ['Zzz... yksi vielä... zzz...', '*kuorsaa penkillä*', 'Ei... mie en... zzz...'], shirt: '#5a4a3a', pants: '#3a3a2a', hair: '#4a3a2a' },
    { id: 'hilla', name: 'Hilla', x: 1170, y: 738, talk: 'hilla', ambient: true, barks: ['Vihkimiseen on vielä aikaa.', 'Sormus, sormus, sormus...', 'Mie en itke. Mie vain katson tosi tarkasti.'], shirt: '#f4f0ec', pants: '#f4f0ec', hair: '#6a3a1a' },
    { id: 'uolevi', name: 'Uolevi', x: 770, y: 520, shirt: '#e8e0c0', pants: '#e8e0c0', hair: '#9a9a9a', stache: true,
      intro: ['Uolevi. Kirkkolammen uimamestari. Ainoa uimari, ainoa mestari.'] },
    { id: 'kimmo', name: 'Kimmo', scene: 'hidden', talk: 'kimmo', ambient: true, barks: ['Zzz...', 'Zzzzz...', '*kuorsaa*', 'Hauki... ei... ei...'], x: 2056, y: 118, reach: 46, seated: true, shirt: '#e8b78a', pants: '#e8eef6', skin: '#e8b78a', hair: '#3a2a1a', hugPike: true, towel: true },
    { id: 'pokkari',  name: 'Pokkari', x: 1532, y: 1126, shirt: '#1d3a1d', pants: '#1a1a1a', hair: '#7a5a2a', cap: '#2e7d32', scale: 1.3 },
  ];

  const pickups = [
    // Bottles are scattered over the village further down (see "Bottles").
    // Booze: gets you drunk early, which is half the game
    { type: 'olut',    x: 360,  y: 1160 }, { type: 'lonkero', x: 500,  y: 1000 },
    { type: 'olut',    x: 560,  y: 895  }, { type: 'olut',    x: 1250, y: 780  },
    { type: 'olut',    x: 1180, y: 1230 }, { type: 'olut',    x: 1415, y: 1060 },
    { type: 'kossu',   x: 1100, y: 432  },
    // Hangover cure
    { type: 'kahvi',   x: 1100, y: 960  },
    // Clothes. Harjumaja is sealed until all three are found (the shirt is in the lodge).
    // Quest item: only visible while Raili's cat quest is active
    { type: 'kissa',   x: 1075, y: 1022, needs: { q: 'kissa', v: 1 } },
    { type: 'onki',    x: 775, y: 548 },
    { type: 'airot',   x: 935, y: 498, needs: { q: 'vene', v: 1 } },       // Taisto's oars, left by the Kirkkolampi beach
    { type: 'hammas',  x: 1460, y: 1090, needs: { q: 'hammas', v: 1 } },
    { type: 'kukat',   x: 300,  y: 1090, needs: { q: 'kukat', v: 1 } },
    { type: 'tynnyri', x: 930, y: 1195, needs: { q: 'tynnyri', v: 1 } },
    { type: 'tynnyri', x: 1260, y: 1240, needs: { q: 'tynnyri', v: 1 } },
    { type: 'tynnyri', x: 520,  y: 760,  needs: { q: 'tynnyri', v: 1 } },
    { type: 'uimahousut', x: 760, y: 1363, needs: { q: 'uimahousut', v: 1 } },
  ];

  const vehicles = [
    { type: 'mopo',     x: 545, y: 1080, h: Math.PI / 2 },
    { type: 'traktori', x: 880, y: 960,  h: 0 },
    { type: 'pyora',    x: 440, y: 935,  h: 0 },
  ];


  // ---- Harjumaja enclosure ----------------------------------------------
  // You wake up naked in an anthill. The woods around the sand field are
  // impassable until you have shoes, trousers and a shirt; then the east gate
  // (thicket) opens.
  const harju = { x: 60, y: 1040, w: 410, h: 380 };
  const harjuWalls = [
    { x: 50,  y: 1030, w: 10,  h: 400 },  // west
    { x: 50,  y: 1030, w: 430, h: 10 },   // north
    { x: 50,  y: 1420, w: 430, h: 10 },   // south
  ];
  const gate = { x: 470, y: 1030, w: 10, h: 400 };  // east, opens when dressed
  const anthill = { x: 100, y: 1262 };

  // ---- Interiors ---------------------------------------------------------
  const std = () => ({
    w: 480, h: 270,
    spawn: { x: 240, y: 244 },
    exit: { x: 220, y: 254, w: 40, h: 16 },
    walls: [
      { x: 0,   y: 0,   w: 480, h: 40 },
      { x: 0,   y: 0,   w: 10,  h: 270 },
      { x: 470, y: 0,   w: 10,  h: 270 },
      { x: 0,   y: 258, w: 220, h: 12 },
      { x: 260, y: 258, w: 220, h: 12 },
    ],
  });
  // Each interior is a single 480x270 screen (no scrolling). Coordinates are
  // local to the room. `furniture` is drawn by render.js (kind decides the art)
  // and is solid unless `solid: false`. Room walls are added automatically.
  const interiors = {
    europub: {
      id: 'europub',
      name: 'Europub',
      w: 480, h: 270,
      spawn: { x: 240, y: 244 },
      exit: { x: 220, y: 254, w: 40, h: 16 },   // walk into this to leave
      goal: { x: 150, y: 70 },                  // where the objective arrow points
      walls: [
        { x: 0,   y: 0,   w: 480, h: 40 },
        { x: 0,   y: 0,   w: 10,  h: 270 },
        { x: 470, y: 0,   w: 10,  h: 270 },
        { x: 0,   y: 258, w: 220, h: 12 },
        { x: 260, y: 258, w: 220, h: 12 },
      ],
      furniture: [
        { kind: 'counter', x: 10,  y: 72,  w: 310, h: 18 },
        { kind: 'fridge',  x: 320, y: 40,  w: 40,  h: 50 },
        { kind: 'jukebox', x: 400, y: 42,  w: 26,  h: 32 },
        { kind: 'pool',    x: 340, y: 150, w: 100, h: 54 },
        { kind: 'table',   x: 70,  y: 150, w: 28,  h: 18 },
        { kind: 'table',   x: 170, y: 192, w: 28,  h: 18 },
        { kind: 'table',   x: 250, y: 150, w: 28,  h: 18 },
        { kind: 'table',   x: 90,  y: 215, w: 28,  h: 18 },
        { kind: 'stool',   x: 75,  y: 104, solid: false },
        { kind: 'stool',   x: 125, y: 104, solid: false },
        { kind: 'stool',   x: 175, y: 104, solid: false },
        { kind: 'stool',   x: 225, y: 104, solid: false },
        { kind: 'stool',   x: 62,  y: 172, solid: false },
        { kind: 'stool',   x: 106, y: 172, solid: false },
        { kind: 'stool',   x: 262, y: 172, solid: false },
        { kind: 'stool',   x: 158, y: 214, solid: false },
        { kind: 'stool',   x: 210, y: 214, solid: false },
      ],
      props: [
        { id: 'jukebox', label: 'Jukeboksi', x: 413, y: 82 },
        { id: 'tikat', label: 'Tikkataulu (heitä tikkaa)', x: 448, y: 58 },
      ],
      npcs: [
        { id: 'pesonen', name: 'Pesonen', x: 150, y: 62,  reach: 42, shirt: '#6a6a7a', pants: '#2a3a5a', hair: '#8a8a8a', stache: true },
        { id: 'sepi',    name: 'Sepi',    x: 225, y: 104, seated: true, shirt: '#7a2a2a', pants: '#222222', hair: '#2a1a0a', goatee: true, scale: 0.9 },
        { id: 'erkko',   name: 'Erkko',   x: 322, y: 178, shirt: '#3a3a4a', pants: '#2a3a5a', hair: '#d9a577', scale: 1.3 },
        // Regulars: ambient patrons who chat when talked to and bark when you pass
        { id: 'jorma', name: 'Jorma', x: 75, y: 104, seated: true, ambient: true, talk: 'ambient', shirt: '#4a6a8a', pants: '#2a2a3a', hair: '#8a8a8a',
          intro: ['Jorma. Mie pelaan korttia itseäni vastaan. Voitan aina. Häviän aina. Tasapeli on epätodennäköinen.'], barks: ['Hmm. Ässä.', 'Kukaan ei huijaa, kun on yksin. Paitsi mie.', 'Tämä on sentään pelkkää urheilua.'] },
        { id: 'marketta', name: 'Marketta', x: 125, y: 104, seated: true, ambient: true, talk: 'ambient', shirt: '#9a4a6a', pants: '#3a3a4a', hair: '#d8d8c8',
          intro: ['Marketta. Mie käyn täällä joka päivä kello neljä. Se on mun terapiapäivä. Pesonen on terapeutti. Hän ei tiedä sitä.'], barks: ['Yksi pieni vielä.', 'Pesonen, sie oot ihmisen paras ystävä.', 'Mie en oo humalassa. Mie oon vain ilmava.'] },
        { id: 'reino', name: 'Reino', x: 84, y: 180, seated: true, ambient: true, talk: 'ambient', shirt: '#6a5a3a', pants: '#2a2a2a', hair: '#5a4a3a',
          intro: ['Reino. Mie tulin tänne hakemaan tupakkaa. Tää on pubi. Mie tulen aina väärään paikkaan. Se on mun lahjakkuus.'], barks: ['Tupakkaa en saanut. Sain olutta. Se on lähes sama.', 'Kello on kohta jotain.', 'Hyvä biisi. Aina sama.'] },
        { id: 'lea', name: 'Lea', x: 264, y: 180, seated: true, ambient: true, talk: 'ambient', shirt: '#3a8a6a', pants: '#3a3a5a', hair: '#c8a050',
          intro: ['Lea. Mie odotan Reinoa. Hän istuu tuolla. Ei hän tiedä sitä. Se on kolmas vuosi.'], barks: ['Ihan sama, mie oon täällä.', 'Älä katso mua. Katso taulua.', 'Pesonen, yksi lisää, ja sano Reinolle, että mie oon kiireinen.'] },
        { id: 'veijo', name: 'Veijo', x: 330, y: 224, ambient: true, talk: 'ambient', shirt: '#8a3a3a', pants: '#2a2a4a', hair: '#2a1a0a', stache: true,
          intro: ['Veijo. Mie odotan biljardivuoroa. Erkko pelaa yksin. Se on pelannut samaa peliä kolme päivää. Mie odotan.'], barks: ['Seuraava vuoro. Tai ylihuomenna.', 'Erkko, sie et voi pelata mustalla ja valkoisella.', 'Mie oon ylpeä odottaja.'] },
        { id: 'aino', name: 'Aino', x: 184, y: 224, seated: true, ambient: true, talk: 'ambient', shirt: '#c08a3a', pants: '#3a2a2a', hair: '#7a3a1a',
          intro: ['Aino. Mie oon kyläkirjailija. Kirjoitan kirjaa kylän asukkaista. Sinä olet luku seitsemän. "Se, joka ei muista." Hyvä nimi.'], barks: ['Tämä menee kirjaan.', 'Hmm. Hyvä repliikki. Kirjoitan sen muistiin.', 'Älä liiku, mie luonnostelen sua.'] },
      ],
      pickups: [
        { type: 'olut',  x: 205, y: 160 },
        { type: 'pullo', x: 380, y: 232 },
      ],
    },

    koira: Object.assign(std(), {
      id: 'koira', name: 'Wanha Koira & Kermakannu', floor: 'wood',
      goal: { x: 110, y: 74 },
      furniture: [
        { kind: 'counter', x: 10,  y: 82,  w: 230, h: 16 },
        { kind: 'fridge',  x: 240, y: 40,  w: 30,  h: 58 },
        { kind: 'jug',     x: 168, y: 82,  solid: false },
        { kind: 'fireplace', x: 370, y: 40, w: 70, h: 44 },
        { kind: 'dog',     x: 310, y: 58,  w: 26,  h: 18 },
        { kind: 'table',   x: 300, y: 150, w: 28,  h: 18 },
        { kind: 'table',   x: 110, y: 170, w: 28,  h: 18 },
        { kind: 'table',   x: 200, y: 210, w: 28,  h: 18 },
        { kind: 'table',   x: 380, y: 200, w: 28,  h: 18 },
        { kind: 'stool', x: 290, y: 176, solid: false }, { kind: 'stool', x: 338, y: 176, solid: false },
        { kind: 'stool', x: 100, y: 196, solid: false }, { kind: 'stool', x: 148, y: 196, solid: false },
        { kind: 'stool', x: 190, y: 236, solid: false }, { kind: 'stool', x: 240, y: 236, solid: false },
        { kind: 'stool', x: 80,  y: 116, solid: false }, { kind: 'stool', x: 130, y: 116, solid: false },
      ],
      props: [
        { id: 'kermakannu', label: 'Kermakannu', x: 170, y: 108 },
        { id: 'dog', label: 'Täytetty koira', x: 322, y: 86 },
      ],
      npcs: [
        { id: 'pirkko', name: 'Pirkko', x: 110, y: 72, reach: 42, shirt: '#b04a6a', pants: '#2a2a3a', hair: '#c8742a' },
        { id: 'aaro', name: 'Viina-Aaro', x: 338, y: 176, seated: true, shirt: '#5a4a2a', pants: '#2a2a2a', hair: '#3a2a1a', stache: true },
        { id: 'toivo', name: 'Toivo', x: 110, y: 192, seated: true, ambient: true, talk: 'ambient', shirt: '#4a5a7a', pants: '#2a2a2a', hair: '#9a9a9a', stache: true,
          intro: ['Toivo. Mie oon koiran vartija. Koira on täytetty. Se ei karkaa. Mutta mie vartioin silti, ihan varmuuden vuoksi.'], barks: ['Hyvä poika. Ei, ei sinä. Koira.', 'Rymy ei syö mitään. Siksi se on niin pitkäikäinen.', 'Kermakannu, kiitos. Ei, vitsi. Pieni kuppi.'] },
        { id: 'hilkka', name: 'Hilkka', x: 150, y: 192, seated: true, ambient: true, talk: 'ambient', shirt: '#8a5a8a', pants: '#3a3a3a', hair: '#e8e0d0',
          intro: ['Hilkka. Mie tulen tänne joka pyhä. En juomaan. Kuuntelemaan. Täällä kuulee kaiken ennen kuin se on tapahtunut.'], barks: ['Hiljaa. Kuuntelen.', 'Se Pokkarin nalle... no, ei mitään.', 'Hyvä juoru ei vanhene.'] },
        { id: 'osmo', name: 'Osmo', x: 240, y: 240, seated: true, ambient: true, talk: 'ambient', shirt: '#6a7a4a', pants: '#2a3a2a', hair: '#4a3a2a',
          intro: ['Osmo. Mie istun tässä, koska tuolit ovat ilmaisia. Kaljakin olisi, mutta se maksaa. Joten mie istun.'], barks: ['Istua on hienoa.', 'Ei kukaan nouse ylös ilman syytä.', 'Joku pyöräilee ulkona. Häiritsevää.'] },
      ],
      pickups: [
        { type: 'olut',  x: 305, y: 172 },
      ],
    }),

    kirkko: Object.assign(std(), {
      id: 'kirkko', name: 'Kerimäen kirkko', floor: 'stone',
      goal: { x: 240, y: 90 },
      furniture: [
        { kind: 'carpet', x: 222, y: 40, w: 36, h: 220, solid: false, color: '#8a1f2a' },
        { kind: 'altar',  x: 196, y: 44, w: 88, h: 28 },
        { kind: 'pulpit', x: 60,  y: 48, w: 28, h: 28 },
        { kind: 'organ',  x: 392, y: 42, w: 52, h: 34 },
        { kind: 'pew', x: 50, y: 112, w: 150, h: 12 }, { kind: 'pew', x: 280, y: 112, w: 150, h: 12 },
        { kind: 'pew', x: 50, y: 140, w: 150, h: 12 }, { kind: 'pew', x: 280, y: 140, w: 150, h: 12 },
        { kind: 'pew', x: 50, y: 168, w: 150, h: 12 }, { kind: 'pew', x: 280, y: 168, w: 150, h: 12 },
        { kind: 'pew', x: 50, y: 196, w: 150, h: 12 }, { kind: 'pew', x: 280, y: 196, w: 150, h: 12 },
        { kind: 'rope', x: 82, y: 218, solid: false },
      ],
      props: [
        { id: 'kello', label: 'Kellonnuora', x: 82, y: 240 },
      ],
      npcs: [
        { id: 'kauko', name: 'Kauko', x: 120, y: 158, seated: true, shirt: '#4a4a5a', pants: '#2a2a2a', hair: '#9a9a9a' },
      ],
      pickups: [
        { type: 'kahvi', x: 100, y: 228 },
        { type: 'kossu', x: 240, y: 90 },
      ],
    }),

    koulu: Object.assign(std(), {
      id: 'koulu', name: 'Kerimäen koulu', floor: 'lino',
      goal: { x: 240, y: 60 },
      furniture: [
        { kind: 'desk', x: 200, y: 78, w: 72, h: 18 },
        { kind: 'lockers', x: 12, y: 44, w: 72, h: 32 },
        { kind: 'desk', x: 80,  y: 128, w: 40, h: 16 }, { kind: 'desk', x: 170, y: 128, w: 40, h: 16 },
        { kind: 'desk', x: 300, y: 128, w: 40, h: 16 }, { kind: 'desk', x: 390, y: 128, w: 40, h: 16 },
        { kind: 'desk', x: 80,  y: 164, w: 40, h: 16 }, { kind: 'desk', x: 170, y: 164, w: 40, h: 16 },
        { kind: 'desk', x: 300, y: 164, w: 40, h: 16 }, { kind: 'desk', x: 390, y: 164, w: 40, h: 16 },
        { kind: 'desk', x: 80,  y: 200, w: 40, h: 16 }, { kind: 'desk', x: 170, y: 200, w: 40, h: 16 },
        { kind: 'desk', x: 300, y: 200, w: 40, h: 16 }, { kind: 'desk', x: 390, y: 200, w: 40, h: 16 },
        { kind: 'plant', x: 440, y: 56, w: 18, h: 18 },
      ],
      props: [
        { id: 'taulu', label: 'Liitutaulu', x: 240, y: 52 },
      ],
      npcs: [
        { id: 'ijas', name: 'Ijäs', x: 160, y: 62, reach: 36, shirt: '#3a3a52', pants: '#2a2a3a', hair: '#e8b78a', scale: 1.3 },
      ],
      pickups: [
        { type: 'lonkero', x: 58,  y: 92 },
      ],
    }),

    kalamuseo: Object.assign(std(), {
      id: 'kalamuseo', name: 'Järvikalamuseo', floor: 'tile',
      goal: { x: 240, y: 170 },
      furniture: [
        { kind: 'tank', x: 40,  y: 44, w: 96, h: 36 },
        { kind: 'tank', x: 344, y: 44, w: 96, h: 36 },
        { kind: 'pike', x: 170, y: 100, w: 140, h: 46 },
        { kind: 'case', x: 40,  y: 140, w: 64, h: 30 }, { kind: 'case', x: 376, y: 140, w: 64, h: 30 },
        { kind: 'case', x: 60,  y: 200, w: 64, h: 30 }, { kind: 'case', x: 356, y: 200, w: 64, h: 30 },
      ],
      props: [
        { id: 'akvaario', label: 'Akvaario', x: 88, y: 88 },
        { id: 'hauki', label: 'Hauki', x: 240, y: 158 },
      ],
      npcs: [
        { id: 'taisto', name: 'Taisto', x: 300, y: 196, shirt: '#2a6a8a', pants: '#3a3a3a', hair: '#6a4a2a', stache: true },
      ],
      pickups: [
      ],
    }),

    katsomo: Object.assign(std(), {
      id: 'katsomo', name: 'Katsomon alla', floor: 'stone',
      goal: { x: 240, y: 120 },
      furniture: [
        { kind: 'carpet', x: 150, y: 110, w: 90, h: 40, solid: false, color: '#5a6a4a' },
        { kind: 'pew', x: 330, y: 60, w: 100, h: 12 },
        { kind: 'pew', x: 330, y: 84, w: 100, h: 12 },
      ],
      props: [
        { id: 'patja', label: 'Jumppapatja', x: 195, y: 138 },
      ],
      npcs: [],
      pickups: [],
    }),

    harjumaja: Object.assign(std(), {
      id: 'harjumaja', name: 'Harjumaja', floor: 'wood',
      goal: { x: 60, y: 100 },
      furniture: [
        { kind: 'bed',   x: 20,  y: 48, w: 74, h: 36 },
        { kind: 'bed',   x: 110, y: 48, w: 74, h: 36 },
        { kind: 'stove', x: 400, y: 44, w: 40, h: 34 },
        { kind: 'skis',  x: 220, y: 40, w: 90, h: 24, solid: false },
        { kind: 'table', x: 300, y: 150, w: 28, h: 18 },
        { kind: 'stool', x: 290, y: 176, solid: false }, { kind: 'stool', x: 338, y: 176, solid: false },
        { kind: 'carpet', x: 180, y: 190, w: 120, h: 50, solid: false, color: '#3a5a7a' },
      ],
      props: [
        { id: 'sukset', label: 'Sukset', x: 265, y: 72 },
        { id: 'sauna', label: 'Sauna', x: 420, y: 92 },
        { id: 'punkka', label: 'Punkka', x: 57, y: 92 },
        { id: 'punkka', label: 'Punkka', x: 147, y: 92 },
      ],
      npcs: [],
      pickups: [
        { type: 'kahvi', x: 312, y: 176 },
      ],
    }),


    kmarket: Object.assign(std(), {
      id: 'kmarket', name: 'Sairasen kauppa', floor: 'tile',
      goal: { x: 360, y: 88 },
      furniture: [
        { kind: 'counter', x: 290, y: 66, w: 150, h: 16 },
        { kind: 'shelf', x: 30,  y: 100, w: 110, h: 22, goods: ['#e0b02a', '#e0b02a', '#3a8f3a'] },
        { kind: 'shelf', x: 30,  y: 160, w: 110, h: 22, goods: ['#7ab8e8', '#7ab8e8', '#aad8f8'] },
        { kind: 'shelf', x: 180, y: 100, w: 110, h: 22, goods: ['#c0392b', '#6a3a22', '#c0392b'] },
        { kind: 'shelf', x: 180, y: 160, w: 110, h: 22, goods: ['#d86a8a', '#d86a8a', '#e8e8e0'] },
        { kind: 'shelf', x: 330, y: 120, w: 110, h: 22, goods: ['#e8e8f0', '#3a6ac8', '#e8e8f0'] },
        { kind: 'machine', x: 392, y: 190, w: 54, h: 40 },
        { kind: 'fridge', x: 20, y: 44, w: 30, h: 50 },
        { kind: 'shelf', x: 70,  y: 48, w: 56, h: 16, goods: ['#a0623a', '#a0623a', '#7a4a2a'] },
        { kind: 'shelf', x: 200, y: 48, w: 60, h: 16, goods: ['#e8e0c0', '#c0392b', '#3a6ac8'] },
      ],
      props: [
        { id: 'hylly_olut',    label: 'Olut (4 €)',       x: 85,  y: 134 },
        { id: 'hylly_vesi',    label: 'Vesi (1 €)',       x: 85,  y: 194 },
        { id: 'hylly_kahvi',   label: 'Kahvi (2 €)',      x: 235, y: 134 },
        { id: 'hylly_lonkero', label: 'Lonkero (5 €)',    x: 235, y: 194 },
        { id: 'hylly_kossu',   label: 'Kossu (8 €)',      x: 385, y: 154 },
        { id: 'pullokone',     label: 'Pullonpalautus',   x: 419, y: 244 },
        { id: 'hylly_lehti',   label: 'Puruvesi (1 €)',   x: 230, y: 78 },
        { id: 'hylly_mato',    label: 'Madot (1 €)',      x: 98,  y: 78 },
      ],
      npcs: [
        { id: 'sirkka', name: 'Sirkka', x: 365, y: 50, reach: 46, shirt: '#c8262a', pants: '#2a2a3a', hair: '#8a5a2a' },
      ],
      pickups: [],
    }),

    poliisiasema: Object.assign(std(), {
      id: 'poliisiasema', name: 'Poliisiasema', floor: 'tile',
      goal: { x: 190, y: 76 },
      jail: { x: 400, y: 100 },
      furniture: [
        { kind: 'cell',  x: 340, y: 40, w: 130, h: 108, solid: false },
        { kind: 'bars',  x: 338, y: 40, w: 4,   h: 108 },
        { kind: 'bars',  x: 338, y: 144, w: 50, h: 4 },
        { kind: 'bars',  x: 424, y: 144, w: 46, h: 4 },
        { kind: 'pew',   x: 360, y: 56, w: 90, h: 12 },
        { kind: 'desk',  x: 120, y: 92, w: 120, h: 18 },
        { kind: 'lockers', x: 12, y: 44, w: 72, h: 32 },
        { kind: 'plant', x: 270, y: 56, w: 18, h: 18 },
        { kind: 'desk',  x: 150, y: 190, w: 40, h: 16 },
      ],
      props: [
        { id: 'ilmoitustaulu', label: 'Ilmoitustaulu', x: 240, y: 56 },
      ],
      npcs: [
        { id: 'mauno', name: 'Mauno', x: 180, y: 78, reach: 40, shirt: '#2f4f9a', pants: '#1f2a4a', hair: '#8a8a8a', cap: '#1b2a6a', stache: true },
      ],
      pickups: [
        { type: 'kahvi', x: 60, y: 110 },
      ],
    }),
    // The flat where the game starts. One small room, shown zoomed in (zoom 1.8 around the
    // screen centre); everything outside the room rectangle is black and solid.
    asunto: {
      id: 'asunto', name: 'Kimmon kämppä', w: 480, h: 270, zoom: 1.8,
      room: { x: 108, y: 60, w: 264, h: 150 },
      spawn: { x: 150, y: 104 },
      exit: { x: 222, y: 212, w: 36, h: 14 },
      goal: { x: 240, y: 200 },
      walls: [
        { x: 0,   y: 0,   w: 480, h: 78 },
        { x: 0,   y: 0,   w: 112, h: 270 },
        { x: 368, y: 0,   w: 112, h: 270 },
        { x: 0,   y: 210, w: 220, h: 60 },
        { x: 260, y: 210, w: 220, h: 60 },
        { x: 188, y: 78,  w: 6,   h: 46 },     // bathroom partition
        { x: 112, y: 118, w: 34,  h: 6 },
        { x: 170, y: 118, w: 24,  h: 6 },
      ],
      furniture: [
        { kind: 'toilet',  x: 114, y: 80,  w: 14, h: 20 },
        { kind: 'sink',    x: 158, y: 78,  w: 24, h: 12 },
        { kind: 'lockers', x: 304, y: 78,  w: 56, h: 30 },
        { kind: 'counter', x: 228, y: 78,  w: 62, h: 16 },
        { kind: 'fridge',  x: 196, y: 78,  w: 32, h: 44 },
        { kind: 'table',   x: 246, y: 150, w: 36, h: 22 },
        { kind: 'bed',     x: 300, y: 166, w: 64, h: 40 },
        { kind: 'sofa',    x: 122, y: 176, w: 70, h: 26 },
      ],
      props: [
        { id: 'jaakaappi', label: 'Jääkaappi', x: 212, y: 130 },
        { id: 'wc',        label: 'Vessa', x: 124, y: 106 },
        { id: 'peili',     label: 'Peili', x: 170, y: 96 },
        { id: 'poyta',     label: 'Pöytä', x: 264, y: 178 },
        { id: 'sanky',     label: 'Sänky', x: 330, y: 212 },
        { id: 'ovi',       label: 'Ulko-ovi', x: 240, y: 204 },
        { id: 'kaappi',    label: 'Kimmon kaappi', x: 332, y: 112 },
      ],
      npcs: [],
      pickups: [
        { type: 'paita',  x: 124, y: 112 },
        { type: 'puhelin', x: 150, y: 140 },
        { type: 'housut', x: 240, y: 198 },
        { type: 'kengat', x: 270, y: 190 },
      ],
    },
    terveyskeskus: Object.assign(std(), {
      id: 'terveyskeskus', name: 'Terveyskeskus', floor: 'tile',
      goal: { x: 330, y: 92 },
      furniture: [
        { kind: 'bed',    x: 40,  y: 56,  w: 64, h: 40 },
        { kind: 'bed',    x: 40,  y: 112, w: 64, h: 40 },
        { kind: 'bed',    x: 40,  y: 168, w: 64, h: 40 },
        { kind: 'desk',   x: 290, y: 90,  w: 110, h: 18 },
        { kind: 'lockers', x: 410, y: 44, w: 56, h: 32 },
        { kind: 'plant',  x: 190, y: 56,  w: 18, h: 18 },
        { kind: 'pew',    x: 300, y: 190, w: 100, h: 12 },
        { kind: 'plant',  x: 440, y: 220, w: 18, h: 18 },
      ],
      props: [
        { id: 'vaaka', label: 'Vaaka', x: 200, y: 150 },
      ],
      npcs: [
        { id: 'helmi', name: 'Helmi', x: 340, y: 112, reach: 40, shirt: '#e8f2f0', pants: '#2f8a7a', hair: '#8a5a2a' },
      ],
      pickups: [],
    }),
  };
  // The flat is written with the bathroom on the left; mirror it so the HUD (top left) does not cover the spawn.
  (function () {
    const A = interiors.asunto, flip = (o, w) => { o.x = 480 - o.x - (w || 0); };
    A.walls.forEach(w => flip(w, w.w)); A.furniture.forEach(f => flip(f, f.w));
    A.props.forEach(p => flip(p)); A.pickups.forEach(p => flip(p)); flip(A.spawn); flip(A.exit, A.exit.w); flip(A.goal);
  })();
  Object.keys(interiors).forEach(id => {
    const I = interiors[id];
    I.solids = I.walls.slice();
    I.furniture.forEach(f => { if (f.solid !== false) I.solids.push({ x: f.x, y: f.y, w: f.w, h: f.h }); });
  });

  // ---- Solids (collision rects) ------------------------------------------
  const solids = [];
  buildings.forEach(b => solids.push({ x: b.x, y: b.y, w: b.w, h: b.h }));
  solids.push({ x: car.x, y: car.y, w: car.w, h: car.h });
  water.forEach(r => solids.push(r));
  harjuWalls.forEach(r => solids.push(r));

  // ---- Bottles ---------------------------------------------------------------
  // Empty bottles lie around the village. Two of them are worth 1 EUR at the
  // Sairasen kauppa bottle machine. Spots are drawn from zones, away from walls.
  const bottleZones = [
    { x: 520,  y: 850, w: 700,  h: 90,  n: 4 },    // main road, west
    { x: 1250, y: 850, w: 1000, h: 90,  n: 4 },    // main road, east
    { x: 1370, y: 300, w: 90,   h: 540, n: 3 },    // village road, north
    { x: 1370, y: 930, w: 90,   h: 600, n: 3 },    // village road, south
    { x: 980,  y: 1020, w: 380, h: 300, n: 2 },    // around the stadium
    { x: 930,  y: 710, w: 340,  h: 80,  n: 2 },    // church yard
    { x: 560,  y: 700, w: 260,  h: 130, n: 2 },    // school yard
    { x: 160,  y: 1140, w: 300, h: 240, n: 2 },    // Harjumaja sand field
    { x: 2170, y: 300, w: 100,  h: 1100, n: 3 },   // lake shore
    { x: 1450, y: 1130, w: 250, h: 150, n: 1 },    // behind the pub
  ];
  const brnd = U.rng(5150);
  const bottleSpots = [];
  const clearOfSolids = (x, y) => !solids.some(s => x > s.x - 9 && x < s.x + s.w + 9 && y > s.y - 9 && y < s.y + s.h + 9);
  bottleZones.forEach(z => {
    for (let placed = 0, tries = 0; placed < z.n && tries < 200; tries++) {
      const x = Math.round(z.x + brnd() * z.w), y = Math.round(z.y + brnd() * z.h);
      if (!clearOfSolids(x, y)) continue;
      if (bottleSpots.some(b => Math.hypot(b.x - x, b.y - y) < 70)) continue;
      if (pickups.some(p => Math.hypot(p.x - x, p.y - y) < 20)) continue;
      bottleSpots.push({ type: 'pullo', x, y });
      placed++;
    }
  });
  bottleSpots.forEach(b => pickups.push(b));

  // ---- Trees (seeded, kept away from anything important) ------------------
  const keep = [];
  const pad = (r, p, bottom) => ({ x: r.x - p, y: r.y - p, w: r.w + 2 * p, h: r.h + 2 * p + (bottom || 0) });
  buildings.forEach(b => keep.push(pad(b, 16, 30)));
  keep.push(pad(car, 20, 20));
  roads.forEach(r => keep.push(pad(r, 14)));
  ground.forEach(z => keep.push(pad(z, 8)));
  water.forEach(r => keep.push(pad(r, 14)));
  keep.push(pad(island, 0));
  swim.forEach(r => keep.push(pad(r, 18)));
  const around = (o, r) => keep.push({ x: o.x - r, y: o.y - r, w: 2 * r, h: 2 * r });
  around(start, 50);
  pickups.forEach(p => around(p, 12));
  npcs.forEach(n => around(n, 18));
  vehicles.forEach(v => around(v, 26));

  const trees = [];
  const rnd = U.rng(20241230);
  const kinds = ['kuusi', 'kuusi', 'koivu', 'manty'];
  for (let tries = 0; tries < 6000 && trees.length < 520; tries++) {
    const x = 12 + rnd() * (w - 24);
    const y = 24 + rnd() * (h - 36);
    let ok = true;
    for (const k of keep) {
      if (U.pointInRect(x, y, k)) { ok = false; break; }
    }
    if (!ok) continue;
    // Not too close to another tree.
    for (const t of trees) {
      if (Math.abs(t.x - x) < 14 && Math.abs(t.y - y) < 10) { ok = false; break; }
    }
    if (!ok) continue;
    trees.push({ x, y, kind: kinds[(rnd() * kinds.length) | 0], s: 0.85 + rnd() * 0.4 });
  }
  // Dense forest ring around Harjumaja (visual only: the wall strips do the blocking).
  const ring = (x0, y0, x1, y1, gateTree) => {
    const len = Math.hypot(x1 - x0, y1 - y0);
    for (let d = 0; d < len; d += 11) {
      const x = x0 + ((x1 - x0) * d) / len + (rnd() - 0.5) * 5;
      const y = y0 + ((y1 - y0) * d) / len + (rnd() - 0.5) * 5;
      trees.push({ x, y: y + 6, kind: rnd() < 0.7 ? 'kuusi' : 'koivu', s: 1.0 + rnd() * 0.3, wall: true, gate: !!gateTree });
    }
  };
  ring(52, 1034, 52, 1428);
  ring(52, 1034, 478, 1034);
  ring(52, 1424, 478, 1424);
  ring(474, 1034, 474, 1428, true);
  // Thick grove in the west strip of Harjumaja, with a clearing for the anthill.
  for (let tries = 0; tries < 900; tries++) {
    const x = 66 + rnd() * 80, y = 1048 + rnd() * 368;
    if (Math.hypot(x - anthill.x, (y - anthill.y) * 1.3) < 44) continue;
    if (pickups.some(p => Math.abs(p.x - x) < 14 && Math.abs(p.y - y) < 14)) continue;
    if (U.pointInRect(x, y, pad(buildings.find(b => b.id === 'harjumaja'), 16, 30))) continue;
    if (trees.some(t => Math.abs(t.x - x) < 13 && Math.abs(t.y - y) < 9)) continue;
    trees.push({ x, y, kind: rnd() < 0.7 ? 'kuusi' : 'koivu', s: 0.9 + rnd() * 0.4 });
  }
  // A few trees on Nuotiosaari, around the edges so the campfire clearing stays open.
  [[1992, 84, 'kuusi', 1.1], [2010, 74, 'koivu', 1.0], [2040, 72, 'kuusi', 1.2], [2070, 78, 'manty', 1.0], [1990, 128, 'koivu', 1.1], [2012, 140, 'kuusi', 1.0], [2096, 76, 'kuusi', 1.1], [2100, 138, 'koivu', 1.0]]
    .forEach(([x, y, kind, s]) => trees.push({ x, y, kind, s }));
  trees.forEach(t => { if (!t.wall) solids.push({ x: t.x - 3, y: t.y - 4, w: 6, h: 5 }); });

  return { w, h, roads, ground, water, buildings, solids, trees, start, goal, npcs, pickups, vehicles, interiors, harju, gate, anthill, pier, boat, island, campfire, boatIsle, landIsle, swim, car };
})();
