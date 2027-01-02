'use strict';

// World data. Everything here is plain data: add a building, NPC, pickup or
// vehicle by adding an entry. Coordinates are world pixels (1600 x 1400).
//
// The village is the real Kerimäki, squeezed to the size of the game: roads and shore come from
// js/kerimaki.js (made by kartta/vie.js), the rest is placed by hand. Plan: kartta/SUUNNITELMA.md.
//   North-west: the school, the sports hall, the track with its stands, the ice rink and the changing room (the start).
//   Kerimäentie runs north-south through the middle: the police station, the shop and Marino, the kiosk, Wanha Koira.
//   East: the church and the health centre. South: the fishing museum, the beach volley courts and Kerihovi.
//   Puruvedentie ends at the harbour: the pier with the old boat, the beach and the island Nuotiosaari in the bay.
//   Jouhenjoki runs under Kerimäentie in the south-west corner into the bay.
GTK.world = (function () {
  const U = GTK.util, K = GTK.kerimaki, G = GTK.geo;
  const w = K.w, h = K.h;

  // The real streets, and the yards and paths that join the doors to them.
  const roads = K.roads.concat([
    { name: 'koulun piha', w: 16, pts: [[190, 384], [190, 412], [345, 412]] },
    { name: 'hallin piha', w: 14, pts: [[190, 412], [170, 440], [170, 520], [145, 524]] },
    { name: 'terveyskeskuksen piha', w: 16, pts: [[1172, 488], [1212, 520], [1226, 566], [1334, 566]] },
    { name: 'kentän polku', w: 12, pts: [[626, 316], [626, 262], [655, 240], [655, 166], [575, 162]] },
    { name: 'asemantie', w: 14, pts: [[695, 164], [800, 168]] },
  ]);

  // kind: sand | asphalt | track | field | rink | volley  (walkable, drawn under buildings)
  const rink = { kind: 'rink', x: 510, y: 176, w: 130, h: 60 };
  const ground = [
    rink,
    { kind: 'track', x: 440, y: 290, w: 170, h: 172 },     // the athletics track
    { kind: 'field', x: 460, y: 308, w: 130, h: 136 },
    { kind: 'volley', x: 878, y: 992, w: 152, h: 74 },     // the beach volley courts
    { kind: 'asphalt', x: 716, y: 948, w: 92, h: 62 },     // the market square with the bus stop
  ];
  // The boards of the rink: solid, with a gate towards the changing room and one towards the stands.
  const boards = [
    { x: rink.x, y: rink.y, w: 52, h: 3 }, { x: rink.x + 78, y: rink.y, w: 52, h: 3 },
    { x: rink.x, y: rink.y + rink.h - 3, w: 52, h: 3 }, { x: rink.x + 78, y: rink.y + rink.h - 3, w: 52, h: 3 },
    { x: rink.x, y: rink.y, w: 3, h: rink.h }, { x: rink.x + rink.w - 3, y: rink.y, w: 3, h: rink.h },
  ];

  // Solid water: the lake (Puruvesi) from its real outline. Holes are cut out of it for the walkable things:
  // the swimming place, the causeway at the end of Puruvedentie, the pier and the island (which only a boat reaches).
  const island = { x: 900, y: 1290, w: 120, h: 80, name: 'Nuotiosaari' };
  const busStop = { x: 740, y: 974 };        // on the market square; Malinen waits here
  const campfire = { x: island.x + 60, y: island.y + 43 };
  const boatIsle = { x: island.x + 138, y: island.y + 40 };      // where the boat waits east of the island
  const landIsle = { x: island.x + 108, y: island.y + 40 };      // where you step ashore
  const causeway = { x: 1180, y: 1168, w: 44, h: 108 };
  const pier = { x: 1216, y: 1215, w: 110, h: 24 };
  const boat = { x: 1338, y: 1227 };         // the old rowing boat that sank at the end of the pier (and floats again once repaired)
  // Swimming spots: walkable shallow water (not solid). Jouhenjoki is dirty and makes you smell;
  // the beach (Kirkkoranta) washes the smell off.
  const swim = [
    { id: 'kirkkolampi', name: 'Kirkkoranta', dirty: false, lake: true, x: 1336, y: 1136, w: 76, h: 60 },
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 104,  y: 1086, w: 50,  h: 42 },    // the spring
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 118,  y: 1124, w: 22,  h: 130 },
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 118,  y: 1236, w: 130, h: 22 },
    { id: 'jouhenjoki',  name: 'Jouhenjoki',  dirty: true,  x: 240,  y: 1224, w: 116, h: 22 },
  ];
  // Bridges over the river. Standing on one is not swimming.
  const bridges = [
    { x: 108,  y: 1184, w: 42, h: 42 },     // Kerimäentie
  ];
  const water = G.polyRects(K.shore, { x: 0, y: 0, w, h }, 4, [swim[0], causeway, pier, island]);
  // Chamfered island corners: little water notches make the island look less like a rectangle.
  [[island.x, island.y], [island.x + island.w - 16, island.y], [island.x, island.y + island.h - 16], [island.x + island.w - 16, island.y + island.h - 16]]
    .forEach(([x, y]) => water.push({ x, y, w: 16, h: 16 }));
  const labels = [
    { text: 'Kirkkoranta (uimaranta)', x: 1376, y: 1100 },
    { text: 'Jouhenjoki (ei uimaan)', x: 220, y: 1272 },
  ];

  // style: lodge | church | school | stands | house | pub | museum
  // door.x is on the south wall; the door's y is b.y + b.h.
  const buildings = [
    { id: 'kamppa',    name: 'Pukukoppi',   style: 'house',  x: 530,  y: 100, w: 90,  h: 48,  wall: '#c8a860', roof: '#6a3f34', door: { x: 575 }, enter: 'asunto' },   // the start
    { id: 'kirkko',    name: 'Kerimäen kirkko', style: 'church', x: 982, y: 600, w: 210, h: 174, wall: '#e8dfc0', roof: '#3f6b4a', door: { x: 1087 }, enter: 'kirkko' },
    { id: 'koulu',     name: 'Kerimäen koulu', style: 'school', x: 90, y: 274, w: 200, h: 98, wall: '#d8b24a', roof: '#a8442f', door: { x: 190 }, enter: 'koulu' },
    { id: 'stadion',   name: 'Stadion',     style: 'stands', x: 450,  y: 250, w: 150, h: 30,  wall: '#555a62', roof: '#b03a2e', door: { x: 525 }, enter: 'katsomo' },
    { id: 'koira',     name: 'Wanha Koira & Kermakannu', style: 'house', logs: true, x: 530, y: 794, w: 144, h: 72, wall: '#7a5230', roof: '#3b2b22', door: { x: 602 }, enter: 'koira' },
    { id: 'europub',   name: 'KERIHOVI',    style: 'pub',    x: 1196, y: 904, w: 156, h: 84,  wall: '#8b3a2f', roof: '#2b2b33', door: { x: 1274 }, labelColor: '#ffd84a', enter: 'europub' },
    { id: 'kmarket',   name: 'Sairasen kauppa', style: 'house', x: 812, y: 474, w: 106, h: 80, wall: '#e8e4d8', roof: '#c8262a', door: { x: 865 }, enter: 'kmarket', labelColor: '#ffffff' },
    { id: 'nakkikioski', name: 'Nakkikioski', style: 'house', x: 815, y: 738, w: 70, h: 44, wall: '#e0d6a8', roof: '#b03a2e', door: { x: 850 }, labelColor: '#ffd84a' },
    { id: 'poliisi',   name: 'Poliisiasema', style: 'house', x: 640, y: 66, w: 110, h: 84, wall: '#cfd6dc', roof: '#2f4f9a', door: { x: 695 }, enter: 'poliisiasema', labelColor: '#9fc4ff' },
    { id: 'terveyskeskus', name: 'Terveyskeskus', style: 'house', x: 1259, y: 476, w: 150, h: 74, wall: '#eef0ec', roof: '#2f8a7a', door: { x: 1334 }, enter: 'terveyskeskus', labelColor: '#ffffff' },
    { id: 'liikuntahalli', name: 'Liikuntahalli', style: 'house', x: 36, y: 442, w: 120, h: 70, wall: '#c9c4b4', roof: '#4a5a72', door: { x: 136 }, enter: 'liikuntahalli', labelColor: '#ffffff' },
    // The same house as the shop, on the other side
    { id: 'marino',    name: 'Marino',      style: 'house',  x: 918, y: 474, w: 56, h: 62, wall: '#dcc9a0', roof: '#2e6a4a', door: { x: 946 }, enter: 'marino', labelColor: '#ffd84a' },
    { id: 'kalamuseo', name: 'Järvikalastusmuseo', style: 'museum', x: 948, y: 900, w: 140, h: 70, wall: '#9bb7c9', roof: '#456b8a', door: { x: 1018 }, enter: 'kalamuseo' },
  ];

  const anthill = { x: 1300, y: 236 };       // in the eastern woods; you may wake up in it

  // Opa's car in the yard of Kerihovi (solid, drawn dynamically so it can show egg splats)
  const car = { x: 1310, y: 1014, w: 58, h: 28 };

  const start = { x: 575, y: 162 };  // in front of the changing room

  // Where the arrow points and where the game is won (talk to the bouncer).
  const goal = { x: 1254, y: 1012 };

  const npcs = [
    { id: 'reijo',    name: 'Reijo',   x: 606, y: 164, shirt: '#2e6f9e', pants: '#3a3a3a', hair: '#bbbbbb' },
    { id: 'ilpo',     name: 'Ilpo',    x: 232, y: 390,  shirt: '#2d5d8a', pants: '#2d5d8a', hair: '#4a3a2a', cap: '#2a2a2a' },
    { id: 'pappi',    name: 'Pappi',   x: 1126, y: 792,  shirt: '#161616', pants: '#161616', hair: '#8a8a8a', collar: true },
    { id: 'raili',    name: 'Raili',   x: 642, y: 290, shirt: '#b0508c', pants: '#6a4a6a', hair: '#e6e6e6' },
    { id: 'matti',    name: 'Matti',   x: 640, y: 884,  shirt: '#a0762a', pants: '#3a2f20', hair: '#2a1a0a' },
    { id: 'hayka',    name: 'Häykkä',  x: 745, y: 740,  shirt: '#7a4a8a', pants: '#4a3a5a', hair: '#e0e0e0', bike: true, speed: 50,
      // round the block: Kerimäentie, Koulutie, Puruvedentie
      route: [{ x: 745, y: 740 }, { x: 765, y: 650 }, { x: 775, y: 560 }, { x: 790, y: 440 }, { x: 812, y: 240 }, { x: 812, y: 180 }, { x: 800, y: 130 }, { x: 762, y: 14 }, { x: 630, y: 14 }, { x: 530, y: 55 }, { x: 475, y: 100 }, { x: 390, y: 195 }, { x: 375, y: 290 }, { x: 322, y: 512 }, { x: 330, y: 552 }, { x: 376, y: 626 }, { x: 396, y: 648 }, { x: 440, y: 654 }, { x: 490, y: 651 }, { x: 512, y: 660 }, { x: 640, y: 727 }, { x: 745, y: 740 }] },
    { id: 'kalle',    name: 'Kalle',   x: 1050, y: 982,  shirt: '#2a7a8a', pants: '#2a2a3a', hair: '#7a4a1a' },
    { id: 'tuula',    name: 'Tuula',   x: 850, y: 804,  reach: 40, shirt: '#c0562a', pants: '#3a3a3a', hair: '#8a5a2a' },
    { id: 'lasse',    name: 'Lasse',   x: 520, y: 478, shirt: '#2a5a9a', pants: '#2a2a3a', hair: '#cccccc', cap: '#b03a2e', stache: true },
    // Seppo, the volleyball man, walks the beach volley courts with his ball.
    { id: 'seppo',    name: 'Seppo',   x: 892, y: 1050,  ambient: true, talk: 'ambient', ball: true, speed: 28, shirt: '#e8b830', pants: '#2a4a8a', hair: '#7a5a2a',
      intro: ['Terve! Elämä on ku erä lentopalloa: välillä menee verkkoon, välillä rajasta yli.', 'Näin siun juoksevan eilen rantatiellä. Et kyllä näyttäny verryttelevän.'],
      chat: ['Ei pidä iskeä jokaista palloa. Joskus pitää vaan passata.', 'Kierto, kierto! Kukaan ei saa jäähä takakentälle ikuisesti.', 'Sie elät nyt neljännellä kosketuksella. Tuomari ei oo vielä huomannu.', 'Hyvä torjunta alkaa jaloista. Huono ilta kans.', 'Verkko on aina samalla korkeudella. Myö ei olla.'],
      route: [{ x: 892, y: 1050 }, { x: 1016, y: 1050 }] },
    // Malinen waits at the bus stop (busStop is drawn in render.js); Kauppinen trains in the sports hall.
    { id: 'malinen',  name: 'Malinen', x: 760, y: 968, reach: 34, ambient: true, shirt: '#3a5a8a', pants: '#22304a', hair: '#9a9a9a', cap: '#22304a', stache: true,
      intro: ['Ajan tätä linjaa vuodesta -89. En ota kyytiin liian humalaisia enkä haukia.', 'Nyt on tauko. Tauko on aikataulussa, bussi ei.'],
      chat: ['Seuraava bussi menee kolmelta. Yöllä. Tai sitte ei.', 'Mie en oo myöhässä. Mie oon aikataulun eellä seuraavaa vuoroa.', 'Eestä sisään, takaa ulos. Siinä on koko elämänohje.', 'Tasaraha, sanoin ennen. Nyt ne heittää MobilePayta. Ei tuu perille.', 'Savonlinnaan on puol tuntia. Takasin pitempi, ku ei haluttas.'] },
    { id: 'kauppinen', name: 'Kauppinen', scene: 'liikuntahalli', x: 360, y: 112, reach: 34, ambient: true, dumbbell: true, scale: 1.2, shirt: '#d8402a', pants: '#1a1a1a', hair: '#2a1a0a',
      intro: ['Moro. Proteiini ja lepo, muulla ei oo väliä.'],
      chat: ['Ootko saanu protskut? Nakki on protskua. Melkein.', 'Tänään on jalkapäivä. Eilenki oli. Mie en pääse enää kotiin portaita.', 'Lepo on osa treeniä. Sie oot siis treenannu kovaa.', 'Pokkari nostaa enemmän. Älä sano sille, että mie sanoin.', 'Sata grammaa rahkaa, sata grammaa rahkaa, ja sitte nukkumaan. Rahka sylissä.'] },
    { id: 'aune',     name: 'Aune',    x: 786, y: 470,  ambient: true, talk: 'ambient', chat: ['Mie kävin jo. Kohta mie käyn uuestaan.', 'Onneks en tarvinnu mitään. Paitsi maitoa. Se unohtu.', 'Sirkka kysy, mitä sais olla. Mie sanoin, että mie vaan katon.', 'Ootko menossa sisään? Tuo miulle maitoa.'], speed: 24, shirt: '#8a4a6a', pants: '#4a4a5a', hair: '#e8e8e8', intro: ['Päivää. Mie käyn kaupassa. En mie mitään osta. Mie vaan käyn.'],
      route: [{ x: 786, y: 470 }, { x: 768, y: 640 }] },
    { id: 'tapio',    name: 'Tapio',   x: 1112, y: 884,  ambient: true, talk: 'ambient', chat: ['Näkykö evää?', 'Päivällä ne piilottelee. Ihan varmasti.', 'Hauki ei voi olla kaukana. Ei tää oo mikään valtameri.', 'Jos näet suomuja, ilmota.'], speed: 32, shirt: '#3a6a5a', pants: '#2a3a4a', hair: '#4a3a2a', intro: ['Mie etin sitä museon haukea. Palkkiota ei oo luvattu, mutta mie elän toivossa.'],
      route: [{ x: 1112, y: 884 }, { x: 1180, y: 1014 }] },
    // Rami sits by the campfire on the island. Hidden (scene 'hidden') until the player has the "vene" clue; see finale.js.
    // Opa (car owner) walks between his car and the Kerihovi bar; Kosti buys fish. See sidequests.js.
    { id: 'opa', name: 'Opa', x: 1297, y: 1014, face: -1, shirt: '#2a4a6a', pants: '#2a2a2a', hair: '#1a1a1a', shades: true },
    { id: 'kosti', name: 'Kosti', x: 1226, y: 1032, shirt: '#8a9a4a', pants: '#3a3a2a', hair: '#8a6a3a', stache: true },
    // Night life (schedule.js hides them by day) and the bride
    { id: 'tapani', name: 'Tapani', x: 1202, y: 1262, talk: 'tapani', ambient: true, barks: ['Kuha puree yöllä.', 'Hss. Kalat kuulee.', 'Yöllä vesi on ihan eri vesi.'], shirt: '#2a3a2a', pants: '#2a2a2a', hair: '#8a8a8a', cap: '#3a4a2a', stache: true },
    { id: 'raija', name: 'Raija', x: 1142, y: 804, talk: 'raija', ambient: true, barks: ['Yölenkki on terveellistä.', 'Hys. Mie oon lenkillä.', 'Älä kato. En mie oo täällä.'], shirt: '#6a2a6a', pants: '#2a2a3a', hair: '#c8c0b0' },
    { id: 'unikalle', name: 'Uni-Kalle', x: 790, y: 994, talk: 'unikalle', ambient: true, barks: ['Zzz... yks vielä... zzz...', '*kuorsaa penkillä*', 'Ei... mie en... zzz...'], shirt: '#5a4a3a', pants: '#3a3a2a', hair: '#4a3a2a' },
    { id: 'hilla', name: 'Hilla', x: 1152, y: 788, talk: 'hilla', ambient: true, barks: ['Näkykö Ramia?', 'Kaikki on hyvin. Kaikki on HYVIN.', 'En mie itke. Mie vaan katon tosi tarkasti.'], shirt: '#f4f0ec', pants: '#f4f0ec', hair: '#6a3a1a' },
    { id: 'uolevi', name: 'Uolevi', x: 1318, y: 1128, shirt: '#e8e0c0', pants: '#e8e0c0', hair: '#9a9a9a', stache: true,
      intro: ['Mie oon Kirkkorannan uimamestari. Ainoa uimari, ainoa mestari.'] },
    { id: 'rami', name: 'Rami', scene: 'hidden', talk: 'rami', ambient: true, barks: ['Kuus tuntia...', 'Sinappia...', 'Nyt se hauki taas kattoo.'], x: island.x + 76, y: island.y + 51, reach: 46, seated: true, shirt: '#e8b78a', pants: '#e8eef6', skin: '#e8b78a', hair: '#3a2a1a', hugPike: true, towel: true },
    { id: 'pokkari',  name: 'Pokkari', x: 1254, y: 1012, shirt: '#1d3a1d', pants: '#1a1a1a', hair: '#7a5a2a', cap: '#2e7d32', scale: 1.3 },
  ];

  const pickups = [
    // Booze: gets you drunk early, which is half the game
    { type: 'olut',    x: 486,  y: 168 }, { type: 'lonkero', x: 410,  y: 520 },
    { type: 'olut',    x: 700,  y: 690 }, { type: 'olut',    x: 960,  y: 760 },
    { type: 'olut',    x: 1150, y: 940 }, { type: 'olut',    x: 1290, y: 620 },
    { type: 'kossu',   x: 1050, y: 300 },
    // Hangover cure
    { type: 'kahvi',   x: 660,  y: 320 },
    // Quest items: visible only while the quest is active
    { type: 'kissa',   x: 470,  y: 240, needs: { q: 'kissa', v: 1 } },
    { type: 'onki',    x: 1296, y: 1120 },
    { type: 'hammas',  x: 1236, y: 1050, needs: { q: 'hammas', v: 1 } },
    { type: 'kukat',   x: 300,  y: 470, needs: { q: 'kukat', v: 1 } },
    { type: 'tynnyri', x: 1390, y: 960, needs: { q: 'tynnyri', v: 1 } },
    { type: 'tynnyri', x: 840,  y: 1080, needs: { q: 'tynnyri', v: 1 } },
    { type: 'tynnyri', x: 1440, y: 330, needs: { q: 'tynnyri', v: 1 } },
    { type: 'uimahousut', x: 170, y: 1110, needs: { q: 'uimahousut', v: 1 } },
  ];

  const vehicles = [
    { type: 'mopo',     x: 770, y: 210, h: Math.PI / 2 },
    { type: 'traktori', x: 470, y: 700, h: 0 },
    { type: 'pyora',    x: 890, y: 590, h: 0 },
    { type: 'pyora',    x: 1040, y: 800, h: 0 },           // by the church
  ];

  // Ordinary houses from the real map, where they do not stand in the way of anything.
  const colors = [['#a8442f', '#3a3a40'], ['#d8b24a', '#6a3f34'], ['#e8e4d8', '#4a5a4a'], ['#9bb7c9', '#3a3a40'], ['#8a5a32', '#4a3a32']];
  const busy = buildings.concat(ground, [car, { x: 1400, y: 1040, w: 200, h: 360 }]).map((r) => ({ x: r.x - 46, y: r.y - 42, w: r.w + 92, h: r.h + 92 }))
    .concat(npcs.concat(pickups, vehicles).map((o) => ({ x: o.x - 54, y: o.y - 50, w: 108, h: 90 })));
  const houses = K.houses.filter(([x, y]) => !busy.some((r) => U.pointInRect(x, y, r)) && !roads.some((r) => G.onRoad(r, x, y, 34)) && !(x < 300 && y > 1030))
    .map(([x, y], i) => ({ x: x - 28, y: y - 20, w: 56, h: 42, wall: colors[i % 5][0], roof: colors[i % 5][1], door: { x: x + (i % 2 ? 10 : -10) } }));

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
      name: 'Kerihovi',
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
          intro: ['Mie pelaan korttia itteeni vastaan. Voitan aina. Häviän aina. Tasapeli on epätodennäköinen.'], barks: ['Sekotus on tärkein vaihe.', 'Hiljaa. Vastustaja miettii.', 'Mie nään miun ilmeestä, että miulla on kuningas.'] },
        { id: 'marketta', name: 'Marketta', x: 125, y: 104, seated: true, ambient: true, talk: 'ambient', shirt: '#9a4a6a', pants: '#3a3a4a', hair: '#d8d8c8',
          intro: ['Mie käyn täällä joka päivä neljältä terapiassa. Pesonen ei vaan oo vielä hoksannu olevansa terapeutti.'], barks: ['Yks pieni vielä.', 'Tänään on ollu vaikee päivä. No ei oikeesti, mutta siltä tuntuu.', 'Pesonen, sie oot ihmisen paras ystävä.', 'Pesonen nyökkää aina oikeessa kohassa. Siitä mie maksan.'] },
        // Ridge and Brooke share a table and a conversation (talk: 'pari')
        { id: 'ridge', name: 'Ridge', x: 62, y: 180, seated: true, ambient: true, talk: 'pari', shirt: '#2a2a3a', pants: '#2a2a2a', hair: '#3a2a1a',
          barks: ['Brooke. Mie en voi jatkaa näin.', 'Kakskymmentä vuotta, Brooke.', 'Kenen tuoppi tää on, Brooke?'] },
        { id: 'brooke', name: 'Brooke', x: 106, y: 180, face: -1, seated: true, ambient: true, talk: 'pari', shirt: '#b03a5a', pants: '#3a3a5a', hair: '#e0c060',
          barks: ['Ridge. Katso miuta, ku mie lähen vessaan.', 'Yheksäntoista, Ridge.', 'Se oli miun tuoppi, Ridge.'] },
        { id: 'veijo', name: 'Veijo', x: 330, y: 224, ambient: true, talk: 'ambient', shirt: '#8a3a3a', pants: '#2a2a4a', hair: '#2a1a0a', stache: true,
          intro: ['Mie ootan biljardivuoroa. Erkko pelaa yksin. Se on pelannu samaa peliä kolme päivää. Mie ootan.'], barks: ['Seuraava vuoro. Tai ylihuomenna.', 'Erkko, sie et voi pelata mustalla ja valkosella.', 'Keppi on jo lämmin.', 'Mie oon ylpee oottaja.'] },
        { id: 'aino', name: 'Aino', x: 184, y: 224, seated: true, ambient: true, talk: 'ambient', shirt: '#c08a3a', pants: '#3a2a2a', hair: '#7a3a1a',
          intro: ['Mie oon kyläkirjailija. Kirjotan kirjaa kylän asukkaista. Sie oot luku seitsemän. "Se, joka ei muista." Hyvä nimi.'], barks: ['Tää menee kirjaan.', 'Hmm. Hyvä repliikki. Kirjotan sen muistiin.', 'Luku kaheksan alkaa olla valmis.', 'Älä liiku, mie luonnostelen siuta.'] },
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
          chat: ['Bestman on se, jolla on sormukset. Niin se on aina ollu. Niin se on nytki. Eikö?', 'Miulla on eväät. Häät voi mennä vaikka yöhön.', 'Mie ehotin Nakkikioskia. Siellä on katos.', 'Onko tää vitsi? Saa sanoa. Mie osaan nauraa.'],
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
      id: 'kalamuseo', name: 'Järvikalastusmuseo', floor: 'tile',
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
    // The changing room by the ice rink, where the game starts: shower and toilet in the corner, lockers,
    // a sauna stove and a bunk. (The id is from the time it was the player's flat.) One small room, shown zoomed in (zoom 1.8 around the
    // screen centre); everything outside the room rectangle is black and solid.
    asunto: {
      id: 'asunto', name: 'Pukukoppi', w: 480, h: 270, zoom: 1.8,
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
        { kind: 'pew',     x: 232, y: 80,  w: 66, h: 12 },
        { kind: 'fridge',  x: 196, y: 78,  w: 32, h: 44 },
        { kind: 'table',   x: 246, y: 150, w: 36, h: 22 },
        { kind: 'bed',     x: 300, y: 166, w: 64, h: 40 },
        { kind: 'stove',   x: 114, y: 172, w: 32, h: 32 },
        { kind: 'pew',     x: 152, y: 190, w: 44, h: 12 },
      ],
      props: [
        { id: 'jaakaappi', label: 'Jääkaappi', x: 212, y: 130 },
        { id: 'wc',        label: 'Vessa', x: 124, y: 106 },
        { id: 'peili',     label: 'Peili', x: 170, y: 96 },
        { id: 'poyta',     label: 'Pöytä', x: 264, y: 178 },
        { id: 'sanky',     label: 'Laveri', x: 330, y: 212 },
        { id: 'sauna',     label: 'Sauna', x: 138, y: 166 },
        { id: 'ovi',       label: 'Ulko-ovi', x: 240, y: 204 },
        { id: 'kaappi',    label: 'Ramin kaappi', x: 332, y: 112 },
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
  // New interiors go last: saved games refer to people by their place in the list.
  interiors.liikuntahalli = Object.assign(std(), {
    id: 'liikuntahalli', name: 'Liikuntahalli', floor: 'wood',
    goal: { x: 360, y: 120 },
    furniture: [
      { kind: 'press', x: 386, y: 62, w: 34, h: 40 },
      { kind: 'press', x: 296, y: 62, w: 34, h: 40 },
      { kind: 'lockers', x: 426, y: 44, w: 42, h: 32 },
      { kind: 'pew', x: 350, y: 200, w: 110, h: 12 },
    ],
    props: [
      { id: 'penkki', label: 'Penkkipunnerrus', x: 313, y: 112 },
      { id: 'kori', label: 'Koripallo', x: 158, y: 112 },
    ],
    npcs: [],
    pickups: [],
  });
  interiors.marino = Object.assign(std(), {
    id: 'marino', name: 'Marino', floor: 'tile',
    goal: { x: 370, y: 92 },
    furniture: [
      { kind: 'counter', x: 290, y: 66, w: 160, h: 16 },
      { kind: 'fridge', x: 240, y: 44, w: 30, h: 50 },
      { kind: 'table', x: 136, y: 110, w: 44, h: 26 },
      { kind: 'table', x: 56, y: 110, w: 44, h: 26 },
      { kind: 'table', x: 136, y: 180, w: 44, h: 26 },
      { kind: 'table', x: 56, y: 180, w: 44, h: 26 },
      { kind: 'machine', x: 386, y: 168, w: 54, h: 40 },
      { kind: 'plant', x: 16, y: 46, w: 18, h: 18 },
    ],
    props: [
      { id: 'pajatso', label: 'Pajatso', x: 413, y: 220 },
    ],
    npcs: [
      { id: 'irmeli', name: 'Irmeli', x: 370, y: 50, reach: 46, ambient: true, talk: 'ambient', shirt: '#2e6a4a', pants: '#2a2a2a', hair: '#b0522a',
        intro: ['Tervetuloa Marinoon. Sirkan kauppa on seinän takana, mutta tunnelma on tällä puolella.', 'Ramia en oo nähny. Kysy Kerihovista, siellä ne aina alottaa.'],
        chat: ['Päivän pitsa on sama ku eilen. Kirjaimellisesti.', 'Ku Sirkka pudottaa purkin, niin meillä tärisee lasit.', 'Kerihovissa on tikkataulu. Meillä on servetit.', 'Sinappi on loppu. Koko kylästä. Mie en kysy, miksi.', 'Kaupan puolella sie maksat kaljasta. Täällä sie maksat tuolista.', 'Täällä ei tapella. Täällä ollaan hiljaa vihasia.'],
        barks: ['Pöytä on vapaa. Kaikki on.', 'Se on uunissa!', 'Sirkka! Hiljempaa!'] },
    ],
    pickups: [],
  });
  // The room is written with the shower on the left; mirror it so the HUD (top left) does not cover the spawn.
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
  boards.forEach(r => solids.push(r));
  houses.forEach(r => solids.push({ x: r.x, y: r.y, w: r.w, h: r.h }));

  // ---- Trees (seeded, kept away from anything important) ------------------
  const keep = [];
  const pad = (r, p, bottom) => ({ x: r.x - p, y: r.y - p, w: r.w + 2 * p, h: r.h + 2 * p + (bottom || 0) });
  buildings.forEach(b => keep.push(pad(b, 16, 30)));
  keep.push(pad(car, 20, 20));
  houses.forEach(b => keep.push(pad(b, 10, 20)));
  ground.forEach(z => keep.push(pad(z, 8)));
  water.forEach(r => keep.push(pad(r, 14)));
  keep.push(pad(island, 0));
  swim.forEach(r => keep.push(pad(r, 18)));
  const around = (o, r) => keep.push({ x: o.x - r, y: o.y - r, w: 2 * r, h: 2 * r });
  around(start, 40);
  around(anthill, 46);
  pickups.forEach(p => around(p, 12));
  npcs.forEach(n => around(n, 18));
  around(busStop, 22);
  labels.forEach(l => keep.push({ x: l.x - 62, y: l.y - 8, w: 124, h: 48 }));
  vehicles.forEach(v => around(v, 26));

  const trees = [];
  const rnd = U.rng(20241230);
  const kinds = ['kuusi', 'kuusi', 'koivu', 'manty'];
  for (let tries = 0; tries < 6000 && trees.length < 300; tries++) {
    const x = 12 + rnd() * (w - 24);
    const y = 24 + rnd() * (h - 36);
    let ok = true;
    // The middle of the village is mostly open: only a third of the tries keep a tree.
    if (x > 340 && x < 1400 && y > 180 && y < 1080 && rnd() > 0.33) continue;
    if (roads.some((r) => G.onRoad(r, x, y, 14))) continue;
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
  // A few trees on Nuotiosaari, around the edges so the campfire clearing stays open.
  [[1350, 248, 'kuusi', 1.1], [1370, 236, 'koivu', 1.0], [1402, 234, 'kuusi', 1.2], [1430, 240, 'manty', 1.0], [1358, 292, 'koivu', 1.1], [1380, 297, 'kuusi', 1.0], [1438, 236, 'kuusi', 1.1], [1430, 296, 'koivu', 1.0]]
    .forEach(([x, y, kind, s]) => trees.push({ x: x - 1335 + island.x, y: y - 225 + island.y, kind, s }));
  trees.forEach(t => { solids.push({ x: t.x - 3, y: t.y - 4, w: 6, h: 5 }); });

  // Named open spots for tests and scripted teleports, so that a change to the village layout only
  // needs these points moved. road/road2: a straight stretch of road with clear road on both sides.
  // far: empty ground away from every NPC. crossroad: by the pub road. lake/pier/bay: water edge spots.
  const spots = {
    road: { x: 1130, y: 876 }, road2: { x: 1230, y: 866 }, far: { x: 1480, y: 100 }, crossroad: { x: 738, y: 780 },
    lake: { x: 700, y: 1100 }, pier: { x: 1270, y: 1227 }, bay: { x: 700, y: 1250 }, woods: { x: 1300, y: 250 },
  };
  // Where the wedding procession walks: Puruvedentie below the church.
  const procession = [{ x: 860, y: 826 }, { x: 1040, y: 874 }, { x: 1340, y: 880 }];

  return { spots, w, h, roads, ground, water, buildings, solids, trees, start, goal, npcs, pickups, vehicles, interiors, houses, rink, boards, procession, anthill, pier, boat, island, campfire, busStop, boatIsle, landIsle, swim, bridges, labels, car };
})();
