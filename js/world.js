'use strict';

// World data. Everything here is plain data: add a building, NPC, pickup or
// vehicle by adding an entry. Coordinates are world pixels (1500 x 900).
//
// Layout (a compact village):
//   A ring road runs round the village. Inside it: school, health centre and church in the north,
//   Wanha Koira and the police station north-east, a main street across the middle, and the shop,
//   kiosk, stadium and Europub in the south. Jouhenjoki rises from a spring inside the ring, flows east
//   through the village (footbridge by the church, road bridge on the ring) and empties into the lake.
//   East of the ring: the beach (Kirkkolampi) and the island Nuotiosaari in the lake, the fish museum and
//   the harbour pier with the old boat. Harjumaja (the start) is a walled clearing in the south-west.
GTK.world = (function () {
  const U = GTK.util;
  const w = 1500, h = 900;

  const roads = [
    // ring road
    { x: 240,  y: 150, w: 890, h: 30 },    // north
    { x: 240,  y: 750, w: 890, h: 30 },    // south
    { x: 240,  y: 150, w: 30,  h: 630 },   // west
    { x: 1100, y: 150, w: 30,  h: 630 },   // east
    // main street and spurs
    { x: 270,  y: 530, w: 1030, h: 20 },   // main street, runs on east to the museum and pier
    { x: 665,  y: 390, w: 30,  h: 140 },   // church (crosses the river on the footbridge)
    { x: 380,  y: 430, w: 20,  h: 100 },   // school
    { x: 1000, y: 290, w: 20,  h: 240 },   // police station and Wanha Koira
    { x: 975,  y: 680, w: 20,  h: 70 },    // Europub
    { x: 705,  y: 615, w: 20,  h: 25 },    // stadium
  ];

  // kind: sand | asphalt | track | field  (walkable, drawn under buildings)
  const ground = [
    { kind: 'sand',    x: 25,   y: 720, w: 180, h: 140 },  // Harjumaja sand field (woods all round)
    { kind: 'sand',    x: 1130,  y: 200, w: 95,  h: 190 },  // the beach
    { kind: 'track',   x: 590,   y: 620, w: 250, h: 115 },  // stadium track
    { kind: 'field',   x: 610,   y: 635, w: 210, h: 85 },   // stadium pitch
  ];

  // Solid water: the lake along the east edge. The north part reaches further west than the south part.
  // Holes are cut out of it for the walkable things in the lake: the swimming pocket by the beach,
  // the pier and the island (Nuotiosaari, which only a boat reaches).
  const island = { x: 1335, y: 225, w: 120, h: 80, name: 'Nuotiosaari' };
  const busStop = { x: 772, y: 524 };        // on the main street; Malinen waits here
  const campfire = { x: 1395, y: 268 };
  const boatIsle = { x: 1473, y: 265 };      // where the boat waits east of the island
  const landIsle = { x: 1443, y: 265 };      // where you step ashore
  const pier = { x: 1295, y: 600, w: 120, h: 24 };
  const boat = { x: 1427, y: 612 };          // the old rowing boat that sank at the end of the pier (and floats again once repaired)
  // Swimming spots: walkable shallow water (not solid). Jouhenjoki is dirty and makes you smell;
  // the beach (Kirkkolampi) washes the smell off.
  const swim = [
    { id: 'kirkkolampi', name: 'Kirkkolampi', dirty: false, lake: true, x: 1220, y: 250, w: 70, h: 100 },
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 410,  y: 448, w: 50,  h: 42 },    // the spring
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 450,  y: 462, w: 240, h: 22 },
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 680,  y: 457, w: 260, h: 22 },
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 930,  y: 461, w: 250, h: 22 },
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 1170, y: 458, w: 60,  h: 22 },
  ];
  // Bridges over the river. Standing on one is not swimming.
  const bridges = [
    { x: 655,  y: 448, w: 50, h: 40 },     // footbridge by the church
    { x: 1092, y: 448, w: 46, h: 40 },     // the ring road bridge
  ];
  // Rectangles minus holes: used to cut the walkable spots out of the lake.
  const carve = (r, holes) => {
    const ys = [r.y, r.y + r.h];
    holes.forEach(o => { if (o.y > r.y && o.y < r.y + r.h) ys.push(o.y); if (o.y + o.h > r.y && o.y + o.h < r.y + r.h) ys.push(o.y + o.h); });
    ys.sort((a, b) => a - b);
    const out = [];
    for (let i = 0; i + 1 < ys.length; i++) {
      const y0 = ys[i], y1 = ys[i + 1];
      if (y1 <= y0) continue;
      const cuts = holes.filter(o => o.y < y1 && o.y + o.h > y0).sort((a, b) => a.x - b.x);
      let x = r.x;
      cuts.forEach(o => { if (o.x > x) out.push({ x, y: y0, w: o.x - x, h: y1 - y0 }); x = Math.max(x, o.x + o.w); });
      if (x < r.x + r.w) out.push({ x, y: y0, w: r.x + r.w - x, h: y1 - y0 });
    }
    return out;
  };
  const holes = [swim[0], island, pier];
  const water = carve({ x: 1220, y: 0, w: 280, h: 520 }, holes).concat(carve({ x: 1340, y: 520, w: 160, h: 380 }, holes));
  // Chamfered island corners: little water notches make the island look less like a rectangle.
  [[island.x, island.y], [island.x + island.w - 16, island.y], [island.x, island.y + island.h - 16], [island.x + island.w - 16, island.y + island.h - 16]]
    .forEach(([x, y]) => water.push({ x, y, w: 16, h: 16 }));
  // The two lake rectangles before carving: used to find the shore for fishing.
  const lake = [{ x: 1220, y: 0, w: 280, h: 520 }, { x: 1340, y: 520, w: 160, h: 380 }];
  const labels = [
    { text: 'Kirkkolampi (uimaranta)', x: 1175, y: 236 },
    { text: 'Jouhenjoki (ei uimaan)', x: 560, y: 473 },
    { text: 'Jouhenjoki (ei uimaan)', x: 1000, y: 471 },
  ];

  // style: lodge | church | school | stands | house | pub | museum
  // door.x is on the south wall; the door's y is b.y + b.h.
  const buildings = [
    { id: 'harjumaja', name: 'Harjumaja',   style: 'lodge',  x: 40,   y: 640, w: 130, h: 70,  wall: '#8a5a32', roof: '#4a3a32', door: { x: 105 }, enter: 'harjumaja' },
    { id: 'kamppa',    name: 'Kämppä',      style: 'house',  x: 285,  y: 795, w: 110, h: 56,  wall: '#c8a860', roof: '#6a3f34', door: { x: 340 }, enter: 'asunto' },   // the player's home
    { id: 'kirkko',    name: 'Kerimäen kirkko', style: 'church', x: 560, y: 190, w: 240, h: 200, wall: '#e8dfc0', roof: '#3f6b4a', door: { x: 680 }, enter: 'kirkko' },
    { id: 'koulu',     name: 'Kerimäen koulu', style: 'school', x: 290, y: 330, w: 200, h: 100, wall: '#d8b24a', roof: '#a8442f', door: { x: 390 }, enter: 'koulu' },
    { id: 'stadion',   name: 'Stadion',     style: 'stands', x: 590,  y: 585, w: 250, h: 30,  wall: '#555a62', roof: '#b03a2e', door: { x: 715 }, enter: 'katsomo' },
    { id: 'koira',     name: 'Wanha Koira & Kermakannu', style: 'house', logs: true, x: 830, y: 340, w: 160, h: 90, wall: '#7a5230', roof: '#3b2b22', door: { x: 910 }, enter: 'koira' },
    { id: 'europub',   name: 'EUROPUB',     style: 'pub',    x: 900,  y: 580, w: 170, h: 100, wall: '#8b3a2f', roof: '#2b2b33', door: { x: 985 }, labelColor: '#ffd84a', enter: 'europub' },
    { id: 'kmarket',    name: 'Sairasen kauppa', style: 'house', x: 290, y: 580, w: 170, h: 84, wall: '#e8e4d8', roof: '#c8262a', door: { x: 375 }, enter: 'kmarket', labelColor: '#ffffff' },
    { id: 'nakkikioski', name: 'Nakkikioski', style: 'house', x: 480, y: 600, w: 70, h: 44, wall: '#e0d6a8', roof: '#b03a2e', door: { x: 515 }, labelColor: '#ffd84a' },
    { id: 'poliisi',    name: 'Poliisiasema', style: 'house', x: 910, y: 200, w: 150, h: 90, wall: '#cfd6dc', roof: '#2f4f9a', door: { x: 1010 }, enter: 'poliisiasema', labelColor: '#9fc4ff' },
    { id: 'terveyskeskus', name: 'Terveyskeskus', style: 'house', x: 290, y: 210, w: 150, h: 70, wall: '#eef0ec', roof: '#2f8a7a', door: { x: 365 }, enter: 'terveyskeskus', labelColor: '#ffffff' },
    { id: 'kalamuseo', name: 'Järvikalamuseo', style: 'museum', x: 1145, y: 560, w: 150, h: 90, wall: '#9bb7c9', roof: '#456b8a', door: { x: 1220 }, enter: 'kalamuseo' },
  ];

  // Opa's car in the Europub yard (solid, drawn dynamically so it can show egg splats)
  const car = { x: 1015, y: 706, w: 58, h: 28 };

  const start = { x: 74, y: 841 };  // on the anthill, in the woods of Harjumaja

  // Where the arrow points and where the game is won (talk to the bouncer).
  const goal = { x: 962, y: 704 };

  const npcs = [
    { id: 'reijo',    name: 'Reijo',   x: 150,  y: 775, shirt: '#2e6f9e', pants: '#3a3a3a', hair: '#bbbbbb' },
    { id: 'ilpo',     name: 'Ilpo',    x: 430,  y: 440,  shirt: '#2d5d8a', pants: '#2d5d8a', hair: '#4a3a2a', cap: '#2a2a2a' },
    { id: 'pappi',    name: 'Pappi',   x: 725, y: 422,  shirt: '#161616', pants: '#161616', hair: '#8a8a8a', collar: true },
    { id: 'raili',    name: 'Raili',   x: 865, y: 600, shirt: '#b0508c', pants: '#6a4a6a', hair: '#e6e6e6' },
    { id: 'matti',    name: 'Matti',   x: 945, y: 445,  shirt: '#a0762a', pants: '#3a2f20', hair: '#2a1a0a' },
    { id: 'hayka',    name: 'Häykkä',  x: 255,  y: 765,  shirt: '#7a4a8a', pants: '#4a3a5a', hair: '#e0e0e0', bike: true, speed: 50,
      route: [{ x: 255, y: 765 }, { x: 255, y: 170 }, { x: 1115, y: 170 }, { x: 1115, y: 765 }, { x: 255, y: 765 }] },
    { id: 'kalle',    name: 'Kalle',   x: 1170, y: 682,  shirt: '#2a7a8a', pants: '#2a2a3a', hair: '#7a4a1a' },
    { id: 'tuula',    name: 'Tuula',   x: 515,  y: 666,  reach: 40, shirt: '#c0562a', pants: '#3a3a3a', hair: '#8a5a2a' },
    { id: 'lasse',    name: 'Lasse',   x: 860, y: 690, shirt: '#2a5a9a', pants: '#2a2a3a', hair: '#cccccc', cap: '#b03a2e', stache: true },
    // Seppo, the volleyball man, walks the main street with his ball.
    { id: 'seppo',    name: 'Seppo',   x: 320,  y: 540,  ambient: true, talk: 'ambient', ball: true, speed: 28, shirt: '#e8b830', pants: '#2a4a8a', hair: '#7a5a2a',
      intro: ['Terve! Mie pelaan lentopalloa. Passari. Elämä on ku verkkopeli: kolme kosketusta, ja sitte on oltava jo toisella puolella.', 'Sie näytät mieheltä, joka on syöttäny verkkoon.'],
      chat: ['Ei pidä iskeä jokaista palloa. Joskus pitää vaan passata.', 'Kierto, kierto! Kukaan ei saa jäähä takakentälle ikuisesti.', 'Sie elät nyt neljännellä kosketuksella. Tuomari ei oo vielä huomannu.', 'Hyvä torjunta alkaa jaloista. Huono ilta kans.', 'Verkko on aina samalla korkeudella. Myö ei olla.'],
      route: [{ x: 320, y: 540 }, { x: 1080, y: 540 }] },
    // Malinen waits at the bus stop (busStop is drawn in render.js); Kauppinen trains by the stadium.
    { id: 'malinen',  name: 'Malinen', x: 790,  y: 518, reach: 34, ambient: true, shirt: '#3a5a8a', pants: '#22304a', hair: '#9a9a9a', cap: '#22304a', stache: true,
      intro: ['Mie ajan bussia. Nyt on tauko. Tauko on aikataulussa, bussi ei.'],
      chat: ['Seuraava bussi menee kolmelta. Yöllä. Tai sitte ei.', 'Mie en oo myöhässä. Mie oon aikataulun eellä seuraavaa vuoroa.', 'Eestä sisään, takaa ulos. Siinä on koko elämänohje.', 'Tasaraha, sanoin ennen. Nyt ne heittää MobilePayta. Ei tuu perille.', 'Savonlinnaan on puol tuntia. Takasin pitempi, ku ei haluttas.'] },
    { id: 'kauppinen', name: 'Kauppinen', x: 866, y: 652, reach: 34, ambient: true, dumbbell: true, scale: 1.2, shirt: '#d8402a', pants: '#1a1a1a', hair: '#2a1a0a',
      intro: ['Moro. Penkistä nousee sataneljäkymmentä. Sie et kysyny, mutta näin sun silmistä, että mietit.'],
      chat: ['Ootko saanu protskut? Nakki on protskua. Melkein.', 'Tänään on jalkapäivä. Eilenki oli. Mie en pääse enää kotiin portaita.', 'Lepo on osa treeniä. Sie oot siis treenannu kovaa.', 'Pokkari nostaa enemmän. Älä sano sille, että mie sanoin.', 'Sata grammaa rahkaa, sata grammaa rahkaa, ja sitte nukkumaan. Rahka sylissä.'] },
    { id: 'aune',     name: 'Aune',    x: 255, y: 180,  ambient: true, talk: 'ambient', chat: ['Mie kävin jo. Kohta mie käyn uuestaan.', 'Onneks en tarvinnu mitään. Paitsi maitoa. Se unohtu.', 'Sirkka kysy, mitä sais olla. Mie sanoin, että mie vaan katon.', 'Ootko menossa sisään? Tuo mulle maitoa.'], speed: 24, shirt: '#8a4a6a', pants: '#4a4a5a', hair: '#e8e8e8', intro: ['Päivää. Mie käyn kaupassa. En mie mitään osta. Mie vaan käyn.'],
      route: [{ x: 255, y: 180 }, { x: 255, y: 520 }] },
    { id: 'tapio',    name: 'Tapio',   x: 1110, y: 540,  ambient: true, talk: 'ambient', chat: ['Näkykö evää?', 'Päivällä ne piilottelee. Ihan varmasti.', 'Hauki ei voi olla kaukana. Ei tää oo mikään valtameri.', 'Jos näet suomuja, ilmota.'], speed: 32, shirt: '#3a6a5a', pants: '#2a3a4a', hair: '#4a3a2a', intro: ['Mie etin sitä museon haukea. Palkkiota ei oo luvattu, mutta mie elän toivossa.'],
      route: [{ x: 1110, y: 540 }, { x: 1300, y: 540 }] },
    // Rami sits by the campfire on the island. Hidden (scene 'hidden') until the player has the "vene" clue; see finale.js.
    // Opa (car owner) walks between his car and the Europub bar; Kosti buys fish. See sidequests.js.
    { id: 'opa', name: 'Opa', x: 1002, y: 706, face: -1, shirt: '#2a4a6a', pants: '#2a2a2a', hair: '#1a1a1a', shades: true },
    { id: 'kosti', name: 'Kosti', x: 935, y: 722, shirt: '#8a9a4a', pants: '#3a3a2a', hair: '#8a6a3a', stache: true },
    // Night life (schedule.js hides them by day) and the bride
    { id: 'tapani', name: 'Tapani', x: 1306, y: 642, talk: 'tapani', ambient: true, barks: ['Kuha puree yöllä.', 'Hss. Kalat kuulee.', 'Yöllä vesi on ihan eri vesi.'], shirt: '#2a3a2a', pants: '#2a2a2a', hair: '#8a8a8a', cap: '#3a4a2a', stache: true },
    { id: 'raija', name: 'Raija', x: 740, y: 430, talk: 'raija', ambient: true, barks: ['Yölenkki on terveellistä.', 'Hys. Mie oon lenkillä.', 'Älä kato. En mie oo täällä.'], shirt: '#6a2a6a', pants: '#2a2a3a', hair: '#c8c0b0' },
    { id: 'unikalle', name: 'Uni-Kalle', x: 320, y: 692, talk: 'unikalle', ambient: true, barks: ['Zzz... yks vielä... zzz...', '*kuorsaa penkillä*', 'Ei... mie en... zzz...'], shirt: '#5a4a3a', pants: '#3a3a2a', hair: '#4a3a2a' },
    { id: 'hilla', name: 'Hilla', x: 750, y: 418, talk: 'hilla', ambient: true, barks: ['Näkykö Ramia?', 'Kaikki on hyvin. Kaikki on HYVIN.', 'En mie itke. Mie vaan katon tosi tarkasti.'], shirt: '#f4f0ec', pants: '#f4f0ec', hair: '#6a3a1a' },
    { id: 'uolevi', name: 'Uolevi', x: 1170, y: 300, shirt: '#e8e0c0', pants: '#e8e0c0', hair: '#9a9a9a', stache: true,
      intro: ['Mie oon Kirkkolammen uimamestari. Ainoa uimari, ainoa mestari.'] },
    { id: 'rami', name: 'Rami', scene: 'hidden', talk: 'rami', ambient: true, barks: ['Kuus tuntia...', 'Sinappia...', 'Nyt se hauki taas kattoo.'], x: 1411, y: 276, reach: 46, seated: true, shirt: '#e8b78a', pants: '#e8eef6', skin: '#e8b78a', hair: '#3a2a1a', hugPike: true, towel: true },
    { id: 'pokkari',  name: 'Pokkari', x: 962, y: 704, shirt: '#1d3a1d', pants: '#1a1a1a', hair: '#7a5a2a', cap: '#2e7d32', scale: 1.3 },
  ];

  const pickups = [
    // Booze: gets you drunk early, which is half the game
    { type: 'olut',    x: 130,  y: 790 }, { type: 'lonkero', x: 300,  y: 720 },
    { type: 'olut',    x: 460,  y: 512 }, { type: 'olut',    x: 790,  y: 420 },
    { type: 'olut',    x: 880,  y: 728 }, { type: 'olut',    x: 860,  y: 562 },
    { type: 'kossu',   x: 540,  y: 172 },
    // Hangover cure
    { type: 'kahvi',   x: 700,  y: 562 },
    // Clothes. Harjumaja is sealed until all three are found (the shirt is in the lodge).
    // Quest item: only visible while Raili's cat quest is active
    { type: 'kissa',   x: 700,  y: 566, needs: { q: 'kissa', v: 1 } },
    { type: 'onki',    x: 1150, y: 360 },
    { type: 'hammas',  x: 870,  y: 700, needs: { q: 'hammas', v: 1 } },
    { type: 'kukat',   x: 100,  y: 790, needs: { q: 'kukat', v: 1 } },
    { type: 'tynnyri', x: 800,  y: 735, needs: { q: 'tynnyri', v: 1 } },
    { type: 'tynnyri', x: 1160, y: 710, needs: { q: 'tynnyri', v: 1 } },
    { type: 'tynnyri', x: 620,  y: 168, needs: { q: 'tynnyri', v: 1 } },
    { type: 'uimahousut', x: 820, y: 468, needs: { q: 'uimahousut', v: 1 } },
  ];

  const vehicles = [
    { type: 'mopo',     x: 254, y: 660, h: Math.PI / 2 },
    { type: 'traktori', x: 520, y: 690, h: 0 },
    { type: 'pyora',    x: 300, y: 560, h: 0 },
  ];


  // ---- Harjumaja enclosure ----------------------------------------------
  // You wake up naked in an anthill. The woods around the sand field are
  // impassable until you have shoes, trousers and a shirt; then the east gate
  // (thicket) opens.
  const harju = { x: 20, y: 600, w: 195, h: 270 };
  const harjuWalls = [
    { x: 10,  y: 590, w: 10,  h: 290 },   // west
    { x: 10,  y: 590, w: 210, h: 10 },    // north
    { x: 10,  y: 870, w: 210, h: 10 },    // south
  ];
  const gate = { x: 212, y: 590, w: 10, h: 290 };  // east, opens when dressed
  const anthill = { x: 70, y: 835 };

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
        { id: 'jorma', name: 'Jorma', x: 75, y: 104, seated: true, ambient: true, talk: 'ambient', chat: ['Hmm. Ässä.', 'Kukaan ei huijaa, ku on yksin. Paitsi mie.', 'Tää on sentään pelkkää urheilua.', 'Pahus. Hävisin taas ittelleni.'], shirt: '#4a6a8a', pants: '#2a2a3a', hair: '#8a8a8a',
          intro: ['Mie pelaan korttia itteeni vastaan. Voitan aina. Häviän aina. Tasapeli on epätodennäköinen.'], barks: ['Sekotus on tärkein vaihe.', 'Hiljaa. Vastustaja miettii.', 'Mie nään mun ilmeestä, että mulla on kuningas.'] },
        { id: 'marketta', name: 'Marketta', x: 125, y: 104, seated: true, ambient: true, talk: 'ambient', shirt: '#9a4a6a', pants: '#3a3a4a', hair: '#d8d8c8',
          intro: ['Mie käyn täällä joka päivä neljältä terapiassa. Pesonen ei vaan oo vielä hoksannu olevansa terapeutti.'], barks: ['Yks pieni vielä.', 'Tänään on ollu vaikee päivä. No ei oikeesti, mutta siltä tuntuu.', 'Pesonen, sie oot ihmisen paras ystävä.', 'Pesonen nyökkää aina oikeessa kohassa. Siitä mie maksan.'] },
        // Ridge and Brooke share a table and a conversation (talk: 'pari')
        { id: 'ridge', name: 'Ridge', x: 62, y: 180, seated: true, ambient: true, talk: 'pari', shirt: '#2a2a3a', pants: '#2a2a2a', hair: '#3a2a1a',
          barks: ['Brooke. Mie en voi jatkaa näin.', 'Kakskymmentä vuotta, Brooke.', 'Kenen tuoppi tää on, Brooke?'] },
        { id: 'brooke', name: 'Brooke', x: 106, y: 180, face: -1, seated: true, ambient: true, talk: 'pari', shirt: '#b03a5a', pants: '#3a3a5a', hair: '#e0c060',
          barks: ['Ridge. Katso mua, ku mie lähen vessaan.', 'Yheksäntoista, Ridge.', 'Se oli mun tuoppi, Ridge.'] },
        { id: 'veijo', name: 'Veijo', x: 330, y: 224, ambient: true, talk: 'ambient', shirt: '#8a3a3a', pants: '#2a2a4a', hair: '#2a1a0a', stache: true,
          intro: ['Mie ootan biljardivuoroa. Erkko pelaa yksin. Se on pelannu samaa peliä kolme päivää. Mie ootan.'], barks: ['Seuraava vuoro. Tai ylihuomenna.', 'Erkko, sie et voi pelata mustalla ja valkosella.', 'Keppi on jo lämmin.', 'Mie oon ylpee oottaja.'] },
        { id: 'aino', name: 'Aino', x: 184, y: 224, seated: true, ambient: true, talk: 'ambient', shirt: '#c08a3a', pants: '#3a2a2a', hair: '#7a3a1a',
          intro: ['Mie oon kyläkirjailija. Kirjotan kirjaa kylän asukkaista. Sie oot luku seitsemän. "Se, joka ei muista." Hyvä nimi.'], barks: ['Tää menee kirjaan.', 'Hmm. Hyvä repliikki. Kirjotan sen muistiin.', 'Luku kaheksan alkaa olla valmis.', 'Älä liiku, mie luonnostelen sua.'] },
      ],
      pickups: [
        { type: 'olut',  x: 205, y: 160 },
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
        { id: 'toivo', name: 'Toivo', x: 110, y: 192, seated: true, ambient: true, talk: 'ambient', chat: ['Kermakannu, kiitos. Ei, vitsi. Pieni kuppi.', 'Rymy ei syö mitään. Siks se on nii pitkäikänen.', 'Hyvä poika. Ei, ei sie. Koira.', 'Se on pysyny paikallaan koko päivän. Hyvä.'], shirt: '#4a5a7a', pants: '#2a2a2a', hair: '#9a9a9a', stache: true,
          intro: ['Mie oon koiran vartija. Koira on täytetty. Se ei karkaa. Mutta mie vartioin silti, ihan varmuuden vuoksi.'], barks: ['Paikka, Rymy. Hyvä.', 'Älä silitä vastakarvaan.', 'Kerran se haukku. Tai sitte se olin mie.'] },
        { id: 'hilkka', name: 'Hilkka', x: 150, y: 192, seated: true, ambient: true, talk: 'ambient', shirt: '#8a5a8a', pants: '#3a3a3a', hair: '#e8e0d0',
          intro: ['Mie tulen tänne joka pyhä. En juomaan. Kuuntelemaan. Täällä kuulee kaiken ennen ku se on tapahtunu.'], barks: ['Hiljaa. Kuuntelen.', 'Se Pokkarin kasetti... no, ei mitään.', 'Kerro sitte ku jotain oikeesti tapahtuu.', 'Hyvä juoru ei vanhene.'] },
        { id: 'osmo', name: 'Osmo', x: 240, y: 240, seated: true, ambient: true, talk: 'ambient', chat: ['Ei kukaan nouse ylös ilman syytä.', 'Joku pyöräilee ulkona. Häiritsevää.', 'Istua on hienoa.', 'Tää tuoli ei petä.'], shirt: '#6a7a4a', pants: '#2a3a2a', hair: '#4a3a2a',
          intro: ['Istun tässä ku tuolit on ilmasia. Kaljasta pitäis heittää MobilePay, nii mie vaan istun.'], barks: ['Mie nousin viimeks tiistaina.', 'Tää on paras kohta. Mie oon kokeillu muutki.', 'Seisominen on nuorten hommaa.'] },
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
        { id: 'mummo', name: 'Hillan mummo', x: 180, y: 188, reach: 46, seated: true, ambient: true, talk: 'ambient', shirt: '#7a6a9a', pants: '#3a3a4a', hair: '#e8e4dc',
          chat: ['Bestman on se, jolla on sormukset. Niin se on aina ollu. Niin se on nytki. Eikö?', 'Mulla on eväät. Häät voi mennä vaikka yöhön.', 'Mie ehotin Nakkikioskia. Siellä on katos.', 'Onko tää vitsi? Saa sanoa. Mie osaan nauraa.'],
          intro: ['Päivää. Mie tulin kuudelta, että saan hyvän paikan. Kolmetuhatta paikkaa. Tää on hyvä.', 'Sie oot se bestman. Mie sanoin Hillalle, että ota joku muu.'], barks: ['Mie istun tässä, kunnes joku vihitään.', 'Omissa häissä mie en myöhästyny.', 'Piirakkaa? En anna. Häihin.'] },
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
        { id: 'hylly_olut',    label: 'Olut',       x: 85,  y: 134 },
        { id: 'hylly_vesi',    label: 'Vesi',       x: 85,  y: 194 },
        { id: 'hylly_kahvi',   label: 'Kahvi',      x: 235, y: 134 },
        { id: 'hylly_lonkero', label: 'Lonkero',    x: 235, y: 194 },
        { id: 'hylly_kossu',   label: 'Kossu',      x: 385, y: 154 },
        { id: 'hylly_lehti',   label: 'Puruvesi',   x: 230, y: 78 },
        { id: 'hylly_mato',    label: 'Madot',      x: 98,  y: 78 },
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
      id: 'asunto', name: 'Kämppä', w: 480, h: 270, zoom: 1.8,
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
        { id: 'kaappi',    label: 'Lukittu kaappi', x: 332, y: 112 },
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
  around(busStop, 22);
  vehicles.forEach(v => around(v, 26));

  const trees = [];
  const rnd = U.rng(20241230);
  const kinds = ['kuusi', 'kuusi', 'koivu', 'manty'];
  for (let tries = 0; tries < 6000 && trees.length < 230; tries++) {
    const x = 12 + rnd() * (w - 24);
    const y = 24 + rnd() * (h - 36);
    let ok = true;
    // Inside the ring road the village is mostly open: only a third of the tries keep a tree.
    if (x > 270 && x < 1100 && y > 180 && y < 750 && rnd() > 0.33) continue;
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
  ring(14, 594, 14, 876);
  ring(14, 594, 218, 594);
  ring(14, 874, 218, 874);
  ring(214, 594, 214, 878, true);
  // Thick grove in the west strip of Harjumaja, with a clearing for the anthill.
  for (let tries = 0; tries < 900; tries++) {
    const x = 26 + rnd() * 34, y = 610 + rnd() * 250;
    if (Math.hypot(x - anthill.x, (y - anthill.y) * 1.3) < 44) continue;
    if (pickups.some(p => Math.abs(p.x - x) < 14 && Math.abs(p.y - y) < 14)) continue;
    if (U.pointInRect(x, y, pad(buildings.find(b => b.id === 'harjumaja'), 16, 30))) continue;
    if (trees.some(t => Math.abs(t.x - x) < 13 && Math.abs(t.y - y) < 9)) continue;
    trees.push({ x, y, kind: rnd() < 0.7 ? 'kuusi' : 'koivu', s: 0.9 + rnd() * 0.4 });
  }
  // A few trees on Nuotiosaari, around the edges so the campfire clearing stays open.
  [[1350, 248, 'kuusi', 1.1], [1370, 236, 'koivu', 1.0], [1402, 234, 'kuusi', 1.2], [1430, 240, 'manty', 1.0], [1358, 292, 'koivu', 1.1], [1380, 297, 'kuusi', 1.0], [1438, 236, 'kuusi', 1.1], [1430, 296, 'koivu', 1.0]]
    .forEach(([x, y, kind, s]) => trees.push({ x, y, kind, s }));
  trees.forEach(t => { if (!t.wall) solids.push({ x: t.x - 3, y: t.y - 4, w: 6, h: 5 }); });

  // Named open spots for tests and scripted teleports, so that a change to the village layout only
  // needs these points moved. road/road2: a straight stretch of road with clear road on both sides.
  // far: empty ground away from every NPC. crossroad: by the pub road. lake/pier/bay: water edge spots.
  const spots = {
    road: { x: 400, y: 540 }, road2: { x: 500, y: 540 }, far: { x: 40, y: 40 }, crossroad: { x: 985, y: 540 },
    lake: { x: 1325, y: 700 }, pier: { x: 1350, y: 612 }, bay: { x: 1400, y: 120 }, woods: { x: 150, y: 300 },
    harjuGate: { x: 195, y: 790 },
  };

  return { spots, w, h, roads, ground, water, buildings, solids, trees, start, goal, npcs, pickups, vehicles, interiors, harju, gate, anthill, pier, boat, island, campfire, busStop, boatIsle, landIsle, swim, bridges, lake, labels, car };
})();
