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
