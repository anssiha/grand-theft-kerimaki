# Changelog

## Phase 0: economy and test baseline
- Pizza price 12 -> 20 EUR. Rewards centralised in `GTK.rewards` (`js/config.js`) and roughly halved; about 31 EUR on offer from favours.
- Only two bottles remain in the world (1 EUR each).
- Money sinks: extra beer from Pesonen while waiting (4 EUR), larger loss when passing out (up to 5 EUR).
- Tests moved into the project: `tests/harness.js` (headless harness) and `tests/smoke.js` (46 checks). Run `node tests/smoke.js`.

## Phase 1: chase engine and police
- `js/chase.js`: generic pursuers (`GTK.chaserTypes`) with alert/chase/waiting states, obstacle sidestepping, escape by distance or by hiding indoors, ramming stuns.
- Heat meter: drunk driving, running people over and bumping while drunk dispatch the police (Jari, on foot or on a police moped).
- Arrest: puff test, fine (5 + 6 if drunk driving + 3 per victim), vehicle impounded; if you cannot pay you spend the night in the cell.
- New building and interior: Poliisiasema (Mauno, notice board with the wanted poster of Nalle-Pekka, working cell).
- HUD: police stars; screen-edge siren flashes.
- Tests: `tests/chase.js`, `tests/screens.sh` (headless screenshots).

## Phase 2: passing out and waking up elsewhere
- `js/wake.js`: data-driven `GTK.wakeSpots` (school, church, lake shore, stadium goal, pub, anthill, tractor bed, lodge) chosen by weight and proximity; never the same spot twice in a row.
- School wake-up: vomit puddle, Ilpo the janitor chases (follows through doors), catching you means mopping duty (-3 EUR).
- Other spots have their own text and side effects (lost coins in the collection plate, wet clothes slow you down, a chicken on the tractor).
- Vomit decals, HUD shows who is chasing.
- Tests: `tests/wake.js`.

## Phase 3: sounds
- `js/audio.js`: all audio synthesised with WebAudio (no files). Sounds are derived from game state changes, so game code needs no audio calls.
- SFX: footsteps, pickups, coins, doors, gulps, hits, vomit, passing out, church bells, police alert and siren, fines, win jingle.
- Engines for moped and tractor follow speed. Per-character dialogue blips.
- Procedural music: humppa outdoors, schlager waltz in the pubs, organ in the church.
- Drunkenness muffles the sound (low-pass), adds echo and slows the music.
- Mute with M, volume slider in the HUD (stored in localStorage). Audio unlocks on first key press or tap.
- Tests: `tests/audio.js` (fake AudioContext).

## Phase 4: mobile and GitHub Pages
- Touch controls (floating stick, E / run / arrow buttons), tap to advance dialogue and title screens, fullscreen button, portrait hint, no page zoom or scroll.
- Autosave to `localStorage` plus "Continue" on the title screen.
- Collision spatial grid (verified against brute force), blur fallback for browsers without `ctx.filter` (Safari).
- PWA: manifest, generated icons, network-first service worker.
- GitHub Pages: `.nojekyll`, relative paths, Actions workflow (tests then deploy), deploy guide in README.
- Tests: `tests/mobile.js`.

## Phase 5: more dialogue
- `js/banter.js`: reactions to the player's state (naked, half-dressed, drunk, hungover, wet, broke, rich, wanted, vehicle parked next to the NPC) with per-character overrides.
- Gossip: the village learns what you did (running people over, jail, mopping, passing out, fines, church bells). Håykkä knows everything and always tells; each fact is told once per character.
- 4-8 repeat lines per character from a shuffled bag (never the same line twice in a row).
- Ambient passers-by (Seppo, Aune, Tapio) walk routes and bark when you pass; barks change when you are naked, drunk, driving or wanted.
- New characters: Tuula (sausage kiosk, new building, sells nakki), Lasse (ski club chair), Viina-Aaro (Wanha Koira).
- Pesonen escalates as you buy extra beers and finally hands out free water.
- New items: nakki, vesi.
- Tests: `tests/banter.js`.

## Phase 6: depth
- Time of day (`js/clock.js`): game starts 10:00, evening darkens the outdoors, the pub closes at 02:00 and throws you out into the next morning (day counter, pizza order lost), police are quicker at night. Ordinary blackouts cost two hours.
- K-market with shelves (water, coffee, beer, lonkero, kossu), cashier Sirkka and a bottle machine.
- Endings (`js/extras.js`): pizza, nalle (secret known), putka (third night in the cell), jarvi (pass out at the shore, 50 %). Stats and achievements on the end screen.
- 18 achievements, stored in localStorage.
- Random events (`js/events.js`): moose on the road, fisherman who gives you a fish, wedding procession.
- Håykkä's rental bike, sauna at Harjumaja (sobers up, takes 45 minutes), darts in Europub (aim swings with drunkenness, payout capped at two per game).
- Tests: `tests/clock.js`, `extras.js`, `shop.js`, `events.js`, `darts.js`, runner `tests/all.sh`.
- Not done: inventory screen, rowboat, kicksled, billiards, fishing, a working bottle return, naked ending.

## Phase 7: polish and QA
- `tests/fuzz.js`: random-input fuzz test with invariant checks (no exceptions, no NaN, no wall-stuck player, money and promille in range). Run on 11 seeds, up to 3000 s of game time each, no failures.
- `tests/balance.js`: pacing and economy checks (route length vs day length, money 1.85x the pizza price, fines, sobering time).
- Logic cost measured at about 0.05 ms per frame.
- Audio controls moved to the bottom right on desktop so they no longer cover the dartboard.
- README, DESIGN (Finnish) and PLAN updated.

## Phase 8: playtest fixes
- The anthill moved from the middle of the Harjumaja sand field into the west woods (the sand field now starts at x=150, with a dense grove around a clearing). The mound is taller and drawn as a dome.
- Touch devices: inside rooms the HUD shrinks to the top wall, the goal box is hidden, and the audio buttons sit next to it instead of covering wall decor. The HUD respects `safe-area-inset-left` (notches).
- New place: the health centre (Terveyskeskus, nurse Helmi, beds, eye chart, scale). Hitting a solid object at `crashSpeed` (125) or faster blacks you out and you wake up there: fee up to `hospitalFee`, promille cut to 40 %, `crashMinutes` of game time pass, police heat is cleared, the wreck stays where it hit. New achievement and gossip line. Tests: `tests/crash.js`.

## Phase 9: the search for Kimmo (foundation)
- The final goal changes: find Kimmo, your friend who disappeared last night. The pizza route stays in the game and will become a "give up" ending.
- `js/clues.js`: 12 clues (9 on the main path) with timeline, hints, prerequisites and leads (`find`, `can`, `nextLead`).
- `js/journal.js`: the journal (key J, a button on touch) with goal, next lead, the timeline of last night (found clues in full, missing ones as hints) and open favours. Also a reusable choice menu, `g.openMenu({ title, options, onPick })`.
- HUD: clue counter. The objective arrow follows the next Kimmo lead; Tab switches to the open favour.
- New intro text. Clues are saved with the game.
- Tests: `tests/clues.js`.

## Phase 10: economy
- Bottles: 26 empty bottles lie around the village (zones in `js/world.js`). Picking one up adds it to your pocket (HUD: PULLOT). The K-market bottle machine pays 1 EUR per 2 bottles (`bottlesPerEuro`).
- Bars: Pesonen (Europub) and Pirkko (Wanha Koira) open a buy menu after chatting: beer 4 EUR, shot 2 EUR (new `shotti` item). Pesonen cuts you off above 2.2 permille and hands out free water.
- Pizza is now a menu choice at Pesonen: "Pitsa ja olut (lopeta etsintä)". It still ends the game, as the "gave up on Kimmo" ending.
- Pokkari charges a one-time 2 EUR door fee instead of checking for pizza money.
- Balance and smoke tests updated; new `tests/economy.js`.

## Phase 11: clues in the villagers
- All 12 clues can be earned from the right people. `GTK.dialogue.clueGivers` (data at the end of `js/dialogue.js`) adds lines to an NPC's normal talk and records the clue when the dialogue closes; blocked givers say a hint once.
- Reijo tells about the sauna night (and still hands over the package); Pesonen shows the tab; Erkko only talks to dart players (`flags.dartsPlayed`); Viina-Aaro needs a shot; Pokkari names the thief when the teddy is returned; Kauko, Tuula, Ilpo, Håykkä, Taisto and Mauno each have a clue; wiping the school board reveals the artist.
- The objective arrow sends you to the dart board first for Erkko's clue.
- Tests: `tests/story.js` walks through every clue.

## Phase 12: the finale
- New pier and rowing boat behind the museum (`W.pier`, `W.boat`; water now has a gap for the pier). Kimmo sleeps in the boat with the stuffed pike; he is hidden until the "vene" clue (`GTK.finale.sync`, also run after loading a save).
- Talking to Kimmo ends with a menu: return the pike to the museum, release it, or let Kimmo keep it. The ending text is composed from the choice and from whether Pokkari got his teddy back.
- New ending `kimmo` ("KIMMO LÖYTYI"); the pizza ending is now the "gave up" ending. New achievements: Löysit Kimmon, Vapaa hauki, Etsivä, Nopea etsivä. The museum shows an empty plinth with a note once the "vene" clue is found.
- Tests: `tests/finale.js`; `tests/clock.js` no longer flakes when a random wake spot leaves the player at the lake.

## Phase 13a: side stories
- New `js/sidequests.js` with three side stories wrapped around existing dialogue: Sepi's gold tooth, the pike murder at the museum (two testimonies, then confront Taisto) and flowers from Matti to Pirkko. They appear in the journal and the objective arrow, and are saved in `g.q`.
- New pickups: gold tooth and flowers (hidden until their quest is active).
- Tests: `tests/sidequests.js`.

## Phase 13b: ambient graphics
- Sunlight glints on the lake, chimney smoke from houses, birds by day, fireflies at night, and trees that sway slightly in the wind (all drawn dynamically in `render.js`, outdoors only).

## Phase 15: flat start, nature and pubs (uncommitted work)
- The game now starts in Kimmo's flat (`asunto`): a small, zoomed-in room (interior `zoom`), waking up naked on the bathroom floor. Shoes, trousers and shirt are in the flat; trying to leave naked, or without the door handle, shows a message. The handle is in the fridge. The old forest clothes pickups were removed.
- New swimming spots (`W.swim`): Jouhenjoki (dirty, you smell afterwards, Pokkari and Pirkko refuse you) and Kirkkolampi (the beach by the church, washes the smell off, ducks).
- `js/critters.js`: rabbits that bolt when you approach, ducks. Flower meadows are baked into the ground.
- Nine more regulars in Europub and Wanha Koira (ambient NPCs with their own lines); ambient NPCs now repeat their own barks.
- Tests: `tests/swim.js`; smoke test updated for the flat start.

## Phase 16: more to do outdoors (uncommitted work)
- Fourth side story: Uolevi, the swimming master at Kirkkolampi, lost his trunks in Jouhenjoki.
- Rain: about a quarter of the day, a pure function of the clock (`GTK.clock.raining`), drawn in `effects.js` with a smooth fade and a few reactions.
- Six new achievements (river swimmer, clean conscience, rabbit scarer, roadkill, fast flat exit, trunks rescuer). Driving over a rabbit is possible.

## Phase 17: Opa's car (uncommitted work)
- Fifth side story: Kosti the fish seller is owed 140 € by Opa and gives you six eggs to throw at Opa's Saab in the Europub yard. Opa alternates on a fixed clock between the car (16 s) and the pub bar (24 s); a throw while he is outside gets you caught (egg wasted, up to 3 € damages). Five hits finish the quest for 12 €; more eggs cost 2 €.
- The car is drawn dynamically (`GTK.sidequests.draw`) and shows a splat for each hit. New NPCs: Opa, Kosti. Tests added to `tests/sidequests.js`.

## Phase 18: phone, fishing, sauna, update notice (uncommitted work)
- Phone (key P, 📱 on touch): voicemail from Kimmo that changes with progress, plus Mauno, Reijo and Pokkari. Picked up in the flat or handed over at the door.
- Fishing (`js/fishing.js`): old rod near Kirkkolampi; cast at the pond, the river or the lake/pier and press E when the bobber dips. Kosti buys the catch. The river gives smelly junk.
- The Harjumaja sauna now also removes the smell.
- Rain sound, splash sounds, puddles that dry after rain, a warm dusk/dawn tint, and village cameos at the Kimmo ending for finished side stories.
- Update notice (`js/update.js`): when a new version has been deployed the game shows a banner ("Päivitä" / "Myöhemmin") and a title-screen entry. Nothing reloads by itself; updating saves the game and continues from the save. The service worker no longer calls `skipWaiting` on its own, and the deploy workflow stamps the commit id into `sw.js` (`BUILD`).

## Phase 19: daily rhythm and flashbacks (uncommitted work)
- `js/schedule.js`: villagers keep hours (Tuula, Sirkka, Ijäs, Kauko, the vicar and Pirkko go home at night; Mauno drinks at Wanha Koira from 20:00; Taisto sleepwalks outside the museum 22:00-05:00). Moves wait until the player looks away. The objective arrow says when a lead is away ("poissa yöllä, odota aamua").
- Every clue now has a flashback: a few lines of last night in a warm sepia effect after the clue is found (blurred when very drunk).
- Tests: `tests/schedule.js`; the shared test harness turns the schedule and flashbacks off unless a test enables them (`GTK_SCHEDULE`, `GTK_MEMORIES`).

## Phase 20: radio, Puruvesi, Sairasen kauppa, phone fixes (uncommitted work)
- `js/news.js`: Radio Kerimäki shows a bulletin every minute or two (about 30 topics reacting to what you have done; also from the phone menu). Puruvesi, the local paper, is delivered every morning (opens like a newspaper in the journal overlay) and can be bought for 1 € or read from the phone. Headlines follow what changed since the last edition.
- The K-market is now "Sairasen kauppa". Sirkka opens a shop menu (beer, water, coffee, sausage, worms, the paper, eggs while the car quest is active); two new shelves. Worms shorten the wait when fishing.
- Phone fixes: speech bubbles are kept inside the visible area (and below the speaker when there is no room above, shifted away from the HUD); the small touch buttons moved to the right edge, the main buttons are smaller, and see-through indoors, so the bottom-right corner stays visible.
- Tests: `tests/news.js`.

## Phase 21: night life, Pokkari's arc, new quests, pause menu (uncommitted work)
- Night life: Tapani (night fisherman), Raija (night walker) and Uni-Kalle (sleeping on a bench) appear only between 22 and 05; Hilla the bride appears in the evening. Night fishing on the lake improves pike and zander and can catch a golden crucian. Mauno's clue now needs the evening (he is off duty at Wanha Koira). Achievement "Yökukkuja".
- Pokkari's arc: after the package chain, he asks you to deliver an apology letter to Matti, pays you and becomes a friend who gives a free beer each day. He appears in the Kimmo ending.
- New quests: Maija the hen (walk, do not run), Pesonen's three barrels (they slow you down), Hilla's wedding ring (catch it from the lake).
- Pause menu (M, or ☰ on touch): save now or start over (with confirmation). Autosave still runs every few seconds.
- Tests: `tests/night.js`.

## Phase 22: power cut and Kimmo's cupboard (uncommitted work)
- `js/blackout.js`: a power cut every evening (day 1 at 19:30, later 18:00-22:00, about 110 game minutes). The screen goes almost black with a small light around the player; Sirkka's shop, the sausage kiosk and the bottle machine are closed; the radio crackles; the Puruvesi paper reports it. It is a pure function of the clock, so nothing extra is saved.
- Kimmo's locked cupboard in the flat: an electronic four-digit lock. Pick the year Sairasen kauppa was founded (1974, Sirkka tells it), or visit in a blackout and the lock fails. Contains Kimmo's diary (a pointer to the rowing boat), 25 €, the achievement "Kimmon salaisuus", and a line in the ending. New achievement "Pimeän kylän asukas".
- The trousers in the flat now hang on the front door (lighter colour so they are not lost against the rug).
- Tests: `tests/blackout.js`.

## Phase 23: text review and North Karelian dialect (uncommitted work)
- Went through the villagers' lines, gossip, idle lines, barks, quest texts, wake-up scenes, phone and shop texts for tone and fit: wrong grammar fixed, odd wording and context slips corrected (for example the "2 euro banknote" in the collection plate, "Auto oli ei Opan" in the paper, repeated explanations).
- Villagers now speak North Karelian where it suits them: "mie" and "sie" instead of "mä" and "sä", "oon/oot/ei oo", "ku", "myö/työ" and some local words. The priest, nurse (Helmi), principal (Ijäs) and the museum guide (Taisto) keep a formal register, Kimmo and the narrator stay standard Finnish.

## Phase 24: sleeping it off (uncommitted work)
- Kimmo's bed in the flat now offers a nap (2, 4 or 8 hours) when you are drunk or hungover: promille and hangover drop, the clock moves forward. Not offered when sober. Sleeping past the pub's closing time ends the day as usual. Test: `tests/sleep.js`.

## Phase 25: more places to sleep, village map, pause menu on Esc (uncommitted work)
- Sleeping it off also works on the Harjumaja bunks and on the mat under the stadium stands (the stadium now has an interior, "Katsomon alla").
- Village map (K, or the 🗺 button on touch): shows only the places you have visited. Buildings count once you have been inside or near them; the pond, river, pier and anthill once you have walked past. Stored in `g.flags.visited`. Test: `tests/map.js`.
- The pause menu (save / start over) moved from M to Esc, because M already mutes the sound. Esc still closes the journal, map and menus.

## Phase 26: hallucinations grow with promille (uncommitted work)
- From 1.0 per mille on, hallucinations appear and become more frequent and more numerous with promille (1 at 1.0, up to 7 at once). Mild ones first (pink elephant, flying fish, Nalle-Pekka, dancing sausage), then fiddling hen, upright pike and a ghostly Kimmo, and above 2.4 absurd ones: a walking church, eyes in the sky, a moon-shaped beer.
- Above 2.0 the world slides into a dream: a slowly shifting colour wash, drifting bubbles and a breathing vignette (slow, never flashing).
- When you are far gone, villagers start saying nonsense in conversation and in their speech bubbles ("Kirkko käveli tänne. Se oli pahoillaan."). Test: `tests/hallu.js`.

## Phase 27: taxi home and an angry Opa (uncommitted work)
- Taxi: from the phone menu you can order a taxi when you are drunk (1.5 per mille or more) and outdoors. The fare is 5-14 € depending on distance and the ride ends in Kimmo's flat with the sleep menu open. Not available when sober, broke or indoors. Pokkari mentions it when he sends you away. Test: `tests/taxi.js`.
- Opa rages whenever his car has been egged, with more fury the more hits it has taken, and wonders who did it (also on a first meeting). The revenge storyline is dropped.

## Phase 28: sound world and slurred speech (uncommitted work)
- Audio (still no sound files, all WebAudio synthesis): continuous ambience beds (wind that grows with rain, water near the lake, pond and river, a pub crowd murmur, mains hum in the flat and K-market, a detuned drone in the dream world and during a power cut); random one-shots (birdsong by day, crickets and an owl at night, a distant dog, a far-off church bell on the hour, clinking glasses and laughter in pubs, a dripping tap, hissing sauna stove, hen and duck sounds nearby, a heartbeat when badly hungover).
- Event sounds for clues, quest progress, egg splats, casting and catching fish, bottle returns, the power going off and on, the journal, menu ticks and dialogue advance; footsteps differ indoors, outdoors and in water.
- Title screen has its own music, the village goes silent in a power cut, and music sinks at night, in rain and during dialogue.
- Your own dialogue lines come out slowly and in fits and starts above 1.5 per mille (up to 40 % slower, with pauses at spaces and punctuation). NPC speech is unaffected. Tests: `tests/audio.js` (extended), `tests/slowspeech.js`.

## Phase 29: conversation rhythm and story fix (uncommitted work)
- Dialogue can now ask the player questions: a line with `opts` opens a menu (`{ text, opts: [{ label, say?, lines, ask?, after? }] }`). The chosen label is spoken by the player, the answer follows, and `ask: true` brings the question back minus the answered option. The answer is required (cancel just asks again). Menu hint hides "peruuta" for these.
- Long dialogue lines are cut automatically at sentence ends (about 125 characters per box).
- Reworked as conversations with questions: the intro (help on request), Reijo, Kosti, Aaro's story, Pokkari's teddy scene, the priest's first meeting and Matti's beer request. By convention the last option is the one that moves the story on.
- Story fix: the hero starts in the flat's bathroom, so Reijo now says he carried the hero to Kimmo's flat after the hero fell asleep in the anthill. The clue text and Kimmo's finale were updated to match.
- `tests/harness.js` `talkAll` answers dialogue questions with the last option. New test: `tests/choices.js`.

## Phase 30: new app icon (uncommitted work)
- The pizza icon is replaced by Kerimäki church on a night sky: yellow walls, green roof, a tall central tower with a dome and cross, a crescent moon and firs. The maskable variant is scaled to stay inside the safe zone.
- Icons are generated by `tools/make-icons.sh` from `tools/icon.html` (headless Chrome); the manifest description no longer mentions pizza.

## Phase 31: new name (uncommitted work)
- The game is now called "Kerimäki Noir" (title screen, page title, app name, README and design docs). The title-screen tagline is "Etsi Kimmo. Juo olutta. Tee huonoja päätöksiä." The repository and Pages URL keep the old name.

## Phase 32: instructions and menus reviewed (uncommitted work)
- One list of controls (`GTK.journal.helpList`) feeds the title screen (keyboard or touch variant, now complete: J, K, P, Tab, Esc, M and the touch buttons 📓 🗺 📱 ➤ ☰) and a new "Ohjeet" help page with goal, money, drunkenness and saving tips.
- Pause menu reordered: Jatka peliä (Esc also continues), Tallenna nyt, Ohjeet, Aloita alusta.
- Menu hints are device-aware ("Napauta valintaa" on touch) and hide "peruuta" for required choices; the journal/map footer mentions Esc (touch: E or 📓); K closes the map; the darts hint says ➤ on touch.
- Test: `tests/help.js`; `tests/night.js` updated for the new pause menu order.

## Phase 33: the boat and Nuotiosaari
- New island **Nuotiosaari** in the north-east bay (walkable land inside the water; the bay is built from rectangles around it) with an old campfire (animated), stone ring, log seats, kettle, sausage wrappers and a few trees. It appears on the map once visited.
- Kimmo now sleeps by the campfire on the island instead of in a boat at the pier. The finale dialogue became a conversation with questions, and the ending text says you rowed back together.
- Finding the "vene" clue now starts a boat task (`g.q.vene`): Taisto's old boat has sunk at the end of the pier. Fetch the oars (pickup by the Kirkkolampi beach), buy a plug (2 €) and tar (3 €) at Sairasen kauppa, repair the boat (`g.q.vene = 2`). The goal arrow and journal follow each step; Taisto repeats what is missing.
- Rowing (`js/boat.js`) is a movement mode saved in `g.flags.rowing`: slow, a little drifty when drunk, only on water; E docks at the pier or the island. The boat stays where you left it. Passing out in the boat sends it back to the pier, and a loaded or glitched game never leaves you standing in the lake.
- Wreck, mended boat, rowing player with swinging oars and the campfire are drawn live in `render.js`; the oars pickup has its own sprite; oar splashes are in the audio.
- Tests: new `tests/boat.js`; `tests/finale.js` and `tests/map.js` updated for the island.

## Phase 34: touch layout (uncommitted work)
- The JUOKSE button is gone: dragging the stick well past its ring runs (the ring turns red), easing back walks. Hysteresis at 1.5x and 1.2x the stick radius.
- Compact HUD on all touch screens (it was only compact indoors); the goal shows just its arrow.
- `GTK.touch.layout()` measures the black bars beside the 16:9 game. If a bar (minus the notch inset) is at least 56 px wide, `bars-l` moves the HUD into the left bar and `bars-r` moves the buttons into the right bar. Narrower screens keep the overlay layout, with button spacing fixed so the map button no longer touches E.
- Help text and tests updated (`tests/mobile.js` covers running by stick).

## Phase 35: a compact village
- The world shrank from 2400 x 1600 to 1500 x 900 px and was re-laid by hand: a ring road, a main street, Jouhenjoki rising from a spring inside the ring and flowing east to the lake (footbridge by the church, road bridge on the ring), the beach (Kirkkolampi) on the lake, the fish museum and harbour pier with the old boat, and Nuotiosaari in the lake nearby. Harjumaja is a walled clearing in the south-west.
- `world.js` gained `bridges`, `lake`, `labels` and `spots`; the lake is cut from rectangles with `carve()`. The river is a dirty swim zone (wading smells) and bridges do not count as swimming.
- Tests no longer hard-code coordinates: they use `W.spots` (road, far, lake, pier, bay, ...). `tools/world-map.sh NAME` renders the whole baked world with NPC, pickup and vehicle markers.
- A few texts mentioning places were updated (Kirkkolampi is now the lake beach, the river runs through the village centre).

## Phase 36: a new plot skeleton (Rami, the sexton)
- The missing person is now **Rami, the sexton**, who has the keys of the church on the day of a wedding. The player is the best man who left him on Nuotiosaari the night before, "to fetch mustard". Kimmo and Kauko are gone; Kauko became Rami.
- **Clues** (`clues.js`): ten instead of twelve, in chronological order, all new texts and flashbacks. The Viina-Aaro shot and the Taisto gate are unchanged; the church clue now comes from the vicar on the steps.
- **Boat parts come from three quests** instead of money and pickups: the package chain gives the oars (the package is now a VHS tape of Pokkari's 1997 karaoke, he hands over the oars he confiscated), the pike-bite quest gives the plug, Opa's Saab gives the tar. Egg refills are free.
- **Side stories are off** behind `GTK.config.sideQuests` (cat, tooth, flowers, debts, letter, hen, barrels, ring, trunks, board, bells). The code is intact; set the flag to true to bring them back. Tests run with it on by default (`GTK_SIDEQUESTS=0` turns it off); `tests/rami.js` covers the shipped setup.
- The ending text and achievements are rewritten for Rami; the vicar, phone voicemail, news and banter no longer mention Kimmo.
- Not done yet (next phases): the Europub prologue, waking in the bathtub with the Puruvesi headline, the church-opening finale, removing money, drunkenness-gated dialogue, new characters (Malinen, Kauppinen, Ridge and Brooke).

## Phase 37: no money
- `g.money`, `g.bottles`, the HUD purse and bottle counter, the empty bottles in the village and the bottle machine are gone. `tests/balance.js` is removed; `tests/economy.js` now checks that money does not exist.
- Drinks, sausages, shop shelves, pizza, taxi and the health centre are free; payments are MobilePay jokes ("heitä MobilePayllä", it never arrives). Menus and shelf labels show no prices and the price keys are gone from `GTK.config`.
- The package chain no longer pays. Erkko's darts prize is free beers (1 for 60 points, 2 for 100, at most two games). Pokkari's door is free, but he refuses above 1.8 per mille (was 2.5).
- Police: no fine. A minor stop gives a warning; drunk driving or running someone over ends in the cell. Passing out no longer costs anything.
- The switched-off side stories still mention euros in their text and call a no-op `g.pay`; they need a rewrite before they return.

## Phase 38: prologue, bathtub morning and the wedding clock
- **Prologue** (`GTK.dialogue.prologue`, played from `start()` in `game.js`): the game opens at the Europub bar the evening before, with Rami and his church keys, Pesonen and Pokkari. The bad decision is a choice ("Yksi vielä?" loops, the museum pike moves on), then the screen goes dark to "Savonlinnan sumussa" and the player wakes up.
- **Morning**: the intro now starts in the empty bathtub, with the mirror line and the *Puruvesi* headline "KRIISI KERIMÄELLÄ". The first paper is fixed to the same story until the first clue is found or the player is dressed (`news.js`, priority 101).
- **Wedding clock** (`clock.js`): the guests wait at the church. Messages at 12:00, 14:00, 16:00 and 18:00, when Hilla leaves in tears and the wedding slips a day. Nothing is lost; the ending text tells which way it went (`finale.js`).
- New suite `tests/prologue.js`.

## Phase 39: the golden buzz and new villagers
- **Drunkenness changes the dialogue** (`js/mood.js`). Below 0.5 per mille Pesonen and Håykkä refuse to talk about last night, but each gives in on the third try, so nobody can get stuck. At 0.8-1.5 (the golden buzz, yellow in the HUD) clue givers add an extra line, Erkko talks without darts and Mauno talks on duty. From 1.8 Mauno watches you near the police station, which raises the police heat.
- **New characters**: Malinen the bus driver (at a new bus stop on the main street) and Kauppinen the gym man (by the stadium), each with a new side clue (`bussi`, `sali`; twelve clues in all). Seppo is now the volleyball man. Ridge and Brooke replace Reino and Lea and talk over each other.
- **Standard Finnish** for the vicar, Ijäs, Helmi and Taisto also in the shared reactions, gossip and drunk nonsense (`banter.js`). Characters with `chat` lines no longer get generic idle lines on top.
- The dialogue export now includes the prologue, the sober refusals and the golden lines. New suite `tests/mood.js`.

## Phase 40: dialogue polish
- **Consistent dialect**: small talk, passer-by lines and shared reactions were rewritten so that dialect speakers no longer slip into written Finnish. The vicar, Ijäs, Helmi and Taisto keep standard Finnish.
- **Leftovers of the old plot removed**: the teddy bear (now the 1997 karaoke tape, also on the police notice board), Raija's old sighting, Hilla's "not today" lines (the wedding is today) and most remaining mentions of prices. The pike dates from 1983 everywhere.
- **The pike is gone from the start**: the museum shows an empty plinth with Taisto's "under maintenance" note. A bitten piece of tail left on the plinth starts the pike-bite quest.
- Håykkä is now spelled Häykkä.
- The dialogue export covers only what is in the shipped game (`GTK_EXPORT_SIDE=1` adds the side stories) and now includes clue texts, small talk, passer-by lines, shared reactions and gossip.
- `TARINA.md` rewritten to match the current story. Fixed a randomly failing check in `tests/events.js`.

## Phase 41: touch buttons and the locked church
- On touch only E and one ☰ button are visible. ☰ opens a labelled list (notebook, phone, map, switch arrow, menu) and turns into ✕ while a page is open. Before this the map button covered E on low screens.
- The church door is locked, because Rami has the keys, and nobody wakes up inside the church after passing out. Both still work when side quests are on, since the bell quest needs the interior. New suite `tests/church.js`.
- The help page no longer tells the player to collect money.

## Phase 42: the wedding rings
- **Plot change**: Rami no longer has the church keys but the wedding rings. The player hands them over in the prologue, and they turn up in the pike's throat on Nuotiosaari. Goal, headline, clues, dialogue, phone, endings and `TARINA.md` follow.
- **Hilla asks about the rings**: the player can confess or lie. It changes her 14:00 message and the ending text.
- The church is open again (this undoes the lock from phase 41). Hilla's grandmother waits in a pew.
- `tests/church.js` now covers the church, Hilla's question and the rings.

## Phase 43: the lost night
- **Slower move from the prologue to the morning** (`js/night.js`): the pub gets blurry and goes dark, five scraps with the time of night (21.10 to 10.00) pass by on a black screen, and the eyes open slowly in the flat. It takes about 26 seconds without any input; once seen in this browser, E or a tap skips it.
- The HUD is hidden during the prologue, where it used to show ten in the morning, and the evening picture is sharp because the hangover starts only in the morning.
- The title screen no longer has a tagline. New suite `tests/night-start.js`.

## Phase 44: settings and a shorter morning
- **Settings** in the pause menu (`js/settings.js`): sound on/off (on by default), volume in three steps and full screen. The small sound and full-screen buttons are gone from the game view; M still mutes on a keyboard, and the title screen has a full-screen button.
- The morning text is shorter and no longer explains the game: what happened last night, find Rami, but clothes first. The controls are still on the title and help pages.
- New suite `tests/settings.js`.

## Phase 45: dialogue pass
- Later meetings serve one line from a shuffled bag of the character's own lines, so nothing repeats before everything has been said. The generic "Niin? / Hm." filler and the shared villager lines are gone. Matti, Raili, Ijäs, Pirkko and Kalle no longer introduce themselves every time.
- A clue story is no longer preceded by an unrelated random line, and a question is not read out again after each answer.
- Villagers share one bag of remarks about the player's state, and the same person rarely repeats a remark.
- Narration in the middle of a talk is now marked as the player's, not the speaker's. Lines rewritten for flow, dialect and continuity (shop open, museum open, mustard sold out, Hilla already at the church).
- The touch menu button is hidden when it cannot be used (dialogue, title).

## Phase 46: louder sound
- The whole mix is boosted and passed through a limiter (`BOOST` in `js/audio.js`), because it was very quiet on phones. Measured at the normal volume, music and ambience are 13 to 18 dB louder.
- The steady background noise (wind, water, pub murmur) has its own bus at a fifth of its old level, rain is softer, and the music is louder with less deep bass. On a phone the rain and the river used to drown the music.

## Phase 47: songs
- Written-out tunes replace the random pub waltz (`song()` in `js/audio.js`): the Europub jukebox has "Savonlinnan sumussa" (tango), "Kerimäen Kaiho" (humppa), "Puruveden pohjamutaa" (guitar instrumental, six times in a row) and "Ananaspitsa". Use the jukebox to choose one; otherwise it moves on by itself. Wanha Koira has its own waltz.
- **The lost night has music**: the tango sinks away with the pub, then each scrap has its own track (humppa 21.10, waltz 23.40, tiptoeing 02.15, the tango as a slow music box 04.40, a dripping tap 10.00). Each time of night has two scraps of 6 seconds over the same song, so the night takes about 70 seconds.
- The service worker always asks the server for fresh files; right after a release the browser could mix files up to ten minutes old with new ones.

## Phase 48: who says what
- **Tuula's kiosk is a conversation**: she greets, and the player orders a sausage or a beer, asks about the morning (the clue) or about Rami, or leaves.
- Nobody introduces themselves with the name that is already on the box. The player's name has its own colour, and narration is shown without a name, in italics.
- The player asks out loud before someone tells a clue or a witness statement. Reijo, the first person outside, gets to the questions after one line.
- Two scraps of the lost night have a fast polka ("Rymyn polkka", also in the jukebox), and "Kerimäen Kaiho" is faster.

## Phase 49: the flat has its own house
- The flat used to open onto the yard of Harjumaja, and its door led into the lodge. It is now a house of its own ("Kämppä") south of the main street, a short walk from Reijo, and you can go back in.

## Phase 50: bent roads and winding shores (branch `oikea-kartta`)
- `js/geo.js`: a road can be a bent line with a width, and water can come from a polygon. Drawing, puddles, police, rabbits, fishing and the map understand both; the current village is unchanged.
- You can fish from any open shore, not only from the one west of the lake.
- `kartta/` holds the real map data and the tools that squeeze it to the size of the game; see `kartta/SUUNNITELMA.md`.

## Phase 51: the village is the real Kerimäki
- The outdoor map is drawn from the real roads and shoreline (`js/kerimaki.js`), 1600x1400. Places stand where they really are or were in the 1990s; distances are shorter and houses bigger than in reality. Ordinary houses fill the gaps.
- People, routes, vehicles, things to find, wake-up places, the wedding procession and the boat trip follow the new map. Nuotiosaari is now south-west of the pier.
- The game starts in the changing room by the ice rink (scene id still `asunto`): shower, toilet, sauna, a bunk and Rami's own locker with a code lock. Harjumaja is gone; Reijo looks after the rink and the field.
- The map page shows the streets and credits OpenStreetMap.
- Saves from the old village (version 1) keep the story and continue outside the changing room.
- Tests: `tests/geo.js` checks that everyone and everything can be reached on foot; the old-save case is in `tests/smoke.js`.

## Phase 52: sports hall, Marino and place names
- Two new places to go in: **Liikuntahalli** beside the school (Kauppinen trains there, and at night outside it; bench press and basketball) and **Marino** in the same house as the shop (Irmeli, a pajatso that only takes marks).
- The pub with Pesonen and Pokkari is now called Kerihovi (id still `europub`), the beach is Kirkkoranta and the museum Järvikalastusmuseo.
- The map page shows the lake, the ice rink and the beach volley courts, and names no longer cover each other.

## Phase 53: text corrections
- Corrections from the author's dialogue file: less repetition and better sentences for Reijo, Ilpo, the vicar, Raili, Matti, Pokkari, Kosti, Opa, Taisto and the witnesses, Seppo, Malinen, Kauppinen, Häykkä and the things in the changing room. Lines from the older plot (church keys, the locked church, the bathtub) were fitted to the current one or left out.
- The notice board at the police station is now about Rami.

## Phase 54: more text corrections
- Spelling and grammar from the author's second list, and new lines for Ilpo, the vicar, Sirkka and the jukebox. Pokkari hints at the package if you ask for the oars too early.
- A box of eggs from the shop holds six, like Kosti's.

## Phase 55: miulla, siun
- All dialect speakers now say miulla, miun, miut, siulla, siun and so on, as people do around Kerimäki (not mulla, mun, mut). `tests/mood.js` checks it.

## Phase 56: skipping the night
- The lost night is skipped by holding E (or a finger on the screen) for about a second, with a small bar, instead of a single press. As before, it cannot be skipped the first time it is seen.
