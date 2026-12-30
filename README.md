# Grand Theft Kerimäki

Browser game prototype. Top-down 2D, drawn entirely with canvas code (no image assets, no build step).

## Run

Open `index.html` in a browser. It works from `file://`. Alternatively:

```
python3 -m http.server 8000
```

## Controls

| Key | Action |
| --- | --- |
| WASD / arrow keys | Move, or throttle and steer in a vehicle |
| Shift | Run |
| E / Space / Enter | Talk, enter or exit a vehicle, advance dialogue |
| Tab | Switch the HUD arrow between the current quest and Europub |

## Goal

You wake up naked in an anthill at Harjumaja. The forest is sealed until you find shoes, trousers and a shirt (the shirt is inside the lodge); then the east thicket opens. After that, earn at least 12 € by doing favours for villagers (a few bottles help too), then reach Europub. Pokkari guards the door and turns you away if you are broke or too drunk (above 2.5 ‰). Inside, order pizza and a beer from Pesonen, wait for the kitchen (12 s), and collect it.

## Project layout

| File | Purpose |
| --- | --- |
| `js/config.js` | Tuning constants and vehicle types |
| `js/world.js` | Map data: roads, ground, water, buildings, NPCs, pickups, vehicles, interiors; trees are generated from a seed |
| `js/items.js` | Pickup types and their effects |
| `js/dialogue.js` | NPC dialogue (functions of game state) |
| `js/render.js` | Procedural art, world baking, y-sorted entity drawing |
| `js/effects.js` | Drunk and hangover screen effects |
| `js/game.js` | State, update loop, collision, interaction, HUD |
| `js/input.js`, `js/util.js` | Keyboard input, helpers |

## Extending

- **New place:** add an entry to `buildings` in `js/world.js`. Optionally add a road leading to it. Trees keep clear of buildings and roads automatically.
- **New NPC:** add an entry to `npcs` in `js/world.js` (or to an interior's `npcs`), and a function with the same `id` in `js/dialogue.js`. Optional look/behaviour fields: `scale`, `cap`, `goatee`, `stache`, `shades`, `seated`, `reach` (talk distance).
- **New interior:** add an entry to `interiors` in `js/world.js` (one 480x270 screen: walls, furniture, props, NPCs, pickups, spawn, exit zone), put `enter: '<id>'` on the building, and add art for any new furniture `kind` in `drawFurniture` in `js/render.js`.
- **Interactable object:** add to an interior's `props` and a function with the same `id` in `D.props` in `js/dialogue.js`.
- **Drunk mechanics:** slurred speech (`D.slur`, `D.prelude` in `js/dialogue.js`), hallucinations (`updateVisions`) and passing out (`startPassout`) are in `js/game.js`; screen effects in `js/effects.js`.
- **Moving NPC:** give an NPC `route: [{x, y}, ...]`, `speed` and optionally `bike: true` (see Håykkä in `js/world.js`).
- **Quests:** state lives in `g.q` (see `init()` in `js/game.js`); NPC dialogue functions in `js/dialogue.js` advance it and pay with `g.pay(amount)`. Add the next-stop hint to `questTarget()` in `js/game.js`. Pickups with `needs: { q, v }` stay hidden until `g.q[q] === v`.
- **New pickup:** add a type to `js/items.js` (`apply(g)` changes game state), then place it in `pickups`.
- **New vehicle:** add a type to `GTK.vehicleTypes` in `js/config.js`, place it in `vehicles`, and add its sprite branch in `drawVehicle` in `js/render.js`.
- **Drunk effects:** all in `js/effects.js` (screen) and `walk()` / `drive()` in `js/game.js` (controls).

See `DESIGN.md` for the roadmap.
