# Kerimäki Noir

**[Play the game](https://anssiha.github.io/grand-theft-kerimaki/)**

Browser game prototype (formerly "Grand Theft Kerimäki"; the repository and URL keep the old name). Top-down 2D, drawn entirely with canvas code (no image assets, no build step).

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
| J | Open or close the journal (clues and favours) |
| K | Village map (shows only places you have visited; K again closes it) |
| Esc | Pause menu: continue, save now, controls help, start over (Esc also closes the journal, map and menus) |
| P | Phone (call Rami and others) |
| Tab | Switch the HUD arrow between the Rami lead and the current favour |
| M | Mute / unmute (there is also a volume slider in the HUD) |
| C (title screen) | Continue from the autosave |

On touch devices a floating stick (left thumb; drag it far past its ring to run) and buttons (E, journal, phone, arrow, menu, map) appear automatically. On screens wider than 16:9 the HUD and the buttons move into the black side bars so they stay off the game; on narrower screens the HUD shrinks and shows only the goal arrow. Tap the dialogue box to advance it. Add `?touch=1` to the URL to force them on a desktop for testing.

The game autosaves every few seconds (and when the tab is hidden) to `localStorage`. It does not save during dialogue or a passout.

## Goal

You wake up naked on the shower floor of the changing room by the ice rink at 10:00 with a hangover. Today is a wedding and you are the best man, but sexton Rami, who has the keys of the church, disappeared last night. Find him and open the church.

Dress yourself first (shoes, trousers, shirt), and find the missing door handle (try the fridge). The village (1600 x 1400 px) is drawn from the real Kerimäki: streets, shoreline and directions are right, distances are shorter and the places are those of the 1990s. Jouhenjoki is a dirty river in the south-west corner: wading in it makes you smell, and Kirkkoranta, the beach on the lake, washes it off. Then ask around: twelve clues (eight on the main path) are scattered among the villagers, and each clue unlocks the next (Reijo's sauna story, Pesonen's bar tab, Erkko's darts, Viina-Aaro for the price of a shot, Pokkari's teddy bear and more). Press **J** (or the notebook button on touch) for the journal: it lists the clues you have found, hints at the ones you have not, and shows open favours. The HUD arrow points at the next lead.

There is no money and no grinding: drinks, sausages and shop items are free and every payment is a joke ("heitä MobilePayllä", and it never arrives). Pokkari guards Kerihovi and turns you away if you are too drunk (above 1.8 per mille). How drunk you are matters: below 0.5 per mille some villagers will not open up until you have had a drink, 0.8-1.5 is the golden buzz in which people tell you more, and above 1.8 the police chief keeps an eye on you (`js/mood.js`). The last clue sends you to Nuotiosaari, an island in the lake, south-west of the pier, where Rami waits by an old campfire. Taisto's old boat has sunk at the end of the pier, at the end of Puruvedentie: fetch its oars (by the beach, Kirkkoranta), get a plug and tar from Taisto and Kosti, repair it, then row to the island and wake Rami. The pizza at Kerihovi is still on the menu, but ordering it ends the game early with the "gave up" ending.

Along the way: three side stories (Sepi's gold tooth, the pike murder, flowers for Pirkko), the police chase you if you drive drunk or run people over, crashing a moped too hard puts you in the health centre, passing out wakes you up in strange places, the night is dark and the pub closes. There are five endings and 23 achievements. See `DESIGN.md` for the full feature list (in Finnish).

## Project layout

| File | Purpose |
| --- | --- |
| `js/config.js` | Tuning constants and vehicle types |
| `js/world.js` | Map data: roads, ground, water, buildings, NPCs, pickups, vehicles, interiors; trees are generated from a seed |
| `js/kerimaki.js`, `js/geo.js`, `kartta/` | The real streets and shoreline (made by `kartta/vie.js`), bent roads and shores, and the map data and tools |
| `js/items.js` | Pickup types and their effects |
| `js/dialogue.js` | NPC dialogue (functions of game state) |
| `js/render.js` | Procedural art, world baking, y-sorted entity drawing |
| `js/effects.js` | Drunk and hangover screen effects |
| `js/game.js` | State, update loop, collision (spatial grid), interaction, HUD |
| `js/chase.js` | Chase engine: `GTK.chaserTypes` (police, janitor), heat meter, arrest and jail |
| `js/wake.js` | Passout wake-up spots (`GTK.wakeSpots`, data-driven) |
| `js/audio.js` | WebAudio synthesis: SFX, engines, dialogue blips, music, drunk filter |
| `js/critters.js` | Rabbits and ducks |
| `js/clues.js`, `js/journal.js`, `js/finale.js`, `js/sidequests.js` | The Rami clue chain, the journal and menu overlays, the island finale, side stories |
| `js/boat.js` | The sunken boat, its repair, rowing and Nuotiosaari |
| `js/clock.js`, `js/events.js`, `js/darts.js`, `js/extras.js`, `js/banter.js` | Time of day and pub closing; random events; darts; endings and achievements; reactive dialogue |
| `js/touch.js`, `js/save.js` | Touch controls and fullscreen; autosave and continue |
| `js/input.js`, `js/util.js` | Keyboard and virtual input, helpers |
| `sw.js`, `manifest.webmanifest`, `icons/` | PWA: offline play and "add to home screen" |
| `tests/` | `node tests/smoke.js` (and `chase`, `wake`, `audio`, `mobile`); `tests/screens.sh` takes headless Chrome screenshots |

## Updates

When a new version is deployed, installed copies (PWA) show an "update available" banner. The player chooses when to update; the game saves first and continues from the save. The deploy workflow stamps the commit id into `sw.js`, which is what makes browsers notice the change. If you deploy by other means, change `BUILD` in `sw.js` on every release.

## Tests

```
tests/all.sh
```

Tests run headless in Node against a stubbed DOM and canvas (`tests/harness.js`).

## Publish on GitHub Pages

All paths are relative and there is no build step, so the repository root can be served as is.

1. Create a repository and push this folder to the `main` branch.
2. Repository Settings -> Pages -> Source: **GitHub Actions**. The workflow in `.github/workflows/pages.yml` runs the tests and then deploys.
3. Without Actions: Settings -> Pages -> Deploy from a branch -> `main` / root. `.nojekyll` is already included.
4. The game is then at `https://<user>.github.io/<repo>/`. On a phone, open it and use "Add to Home Screen" for a fullscreen app that works offline.

Bump `CACHE` in `sw.js` if you ever want to force clients to drop their offline copy (the worker is network first, so normally this is not needed).

## Extending

- **New place:** add an entry to `buildings` in `js/world.js`. Optionally add a road leading to it. Trees keep clear of buildings and roads automatically.
- **New NPC:** add an entry to `npcs` in `js/world.js` (or to an interior's `npcs`), and a function with the same `id` in `js/dialogue.js`. Optional look/behaviour fields: `scale`, `cap`, `goatee`, `stache`, `shades`, `seated`, `reach` (talk distance).
- **New interior:** add an entry to `interiors` in `js/world.js` (one 480x270 screen: walls, furniture, props, NPCs, pickups, spawn, exit zone), put `enter: '<id>'` on the building, and add art for any new furniture `kind` in `drawFurniture` in `js/render.js`.
- **Interactable object:** add to an interior's `props` and a function with the same `id` in `D.props` in `js/dialogue.js`.
- **Drunk mechanics:** slurred speech (`D.slur`, `D.prelude` in `js/dialogue.js`), hallucinations (`updateVisions`) and passing out (`startPassout`) are in `js/game.js`; screen effects in `js/effects.js`.
- **Moving NPC:** give an NPC `route: [{x, y}, ...]`, `speed` and optionally `bike: true` (see Häykkä in `js/world.js`).
- **Quests:** state lives in `g.q` (see `init()` in `js/game.js`); NPC dialogue functions in `js/dialogue.js` advance it and pay with `g.pay(amount)`. Add the next-stop hint to `questTarget()` in `js/game.js`. Pickups with `needs: { q, v }` stay hidden until `g.q[q] === v`.
- **New pickup:** add a type to `js/items.js` (`apply(g)` changes game state), then place it in `pickups`.
- **New pursuer:** add a type to `GTK.chaserTypes` in `js/chase.js` (speed, sight, `onCatch`) and spawn it with `GTK.chase.spawn(g, kind)`.
- **New wake-up spot:** add an entry to `GTK.wakeSpots` in `js/wake.js`.
- **New vehicle:** add a type to `GTK.vehicleTypes` in `js/config.js`, place it in `vehicles`, and add its sprite branch in `drawVehicle` in `js/render.js`.
- **Drunk effects:** all in `js/effects.js` (screen) and `walk()` / `drive()` in `js/game.js` (controls).

See `DESIGN.md` for the roadmap.

## Dialogue round trip

`dialogs.md` is a Markdown export of all dialogue, meant for editing outside the game.

1. `node tools/dialogs.js export` writes a fresh `dialogs.md` and a snapshot `tools/dialogs.base.md`.
2. Edit the wording in `dialogs.md` (keep the structure, speaker names and `▸ Sinä: "..."` markers as they are).
3. `node tools/dialogs.js diff` lists what changed. `node tools/dialogs.js apply` writes every one-to-one wording change back into `js/`. Added or removed lines, new options and lines built from variables are listed for manual handling.
4. Run `bash tests/all.sh`, then `export` again for a new snapshot.

## Map data

Streets, shoreline and the places of ordinary houses come from OpenStreetMap: © OpenStreetMap contributors, available under the Open Database License (https://www.openstreetmap.org/copyright).
