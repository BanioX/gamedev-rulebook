# Reference game: Chipstorm

> **Kurz (Deutsch):** Chipstorm ist nach deiner Einschätzung das bisher beste Ergebnis. Neue
> Spiele übernehmen seinen Aufbau, wo es passt. Hier steht, was genau daran gut ist.

Repository: `BanioX/Chipstorm` (public). Survivors game, Phaser 3, TypeScript strict, Vite, PWA,
Electron, Capacitor. Status December 2026: playable on the web, trailer and manual in DE/EN.

## Structure worth copying

| Folder | Role |
|---|---|
| `src/core` | Game logic without Phaser or DOM: world as structure of arrays with pools, weapons, enemies, bosses, director (waves), status effects, upgrades, save, bot, seeded random |
| `src/data` | All content as tables: characters, weapons, passives, enemies, bosses, sectors, relics, items, shop, achievements |
| `src/art` | Pixel art as code with a fixed palette, built into one atlas (`npm run art`) |
| `src/audio` | Synthesizer, procedural sound effects and chiptune music |
| `src/render` | Phaser scene, view, particles, damage numbers, stress mode |
| `src/ui` | DOM menus with focus navigation for keyboard and gamepad |
| `src/input`, `src/i18n`, `src/platform` | Input devices, de/en tables, storage (localStorage or Capacitor Preferences) |

## Practices worth copying

- Core pushes events into a fixed typed-array ring buffer (`src/core/fx.ts`); the view turns them
  into pictures and sounds. No allocation in the game loop.
- Gate: `npm run typecheck && npm test && npm run build`; CI adds `wiki:check`.
- `npm run sim -- --runs 8 --out docs/BALANCE.md` with explicit targets (first run 8 to 12 minutes,
  good build survives 30 minutes, no weapon dominates), two bot profiles.
- `npm run docs` writes `docs/DESIGN.md` from the data; `npm run wiki` writes the player wiki DE/EN.
- Test hooks in the browser: `?stress`, `?bot`, F3 debug overlay, `window.<short>.fast(seconds)`.
- `scripts/look.mjs` takes screenshots per area from the running game for look reviews.
- `scripts/trailer/make.mjs` records the game frame by frame, renders the game's audio offline
  and cuts chapters with title cards in DE and EN; a 720p copy stays under 50 MB.
- Manual in DE and EN by hand, screenshots by `scripts/manual-shots.mjs`.
- "Adding content" recipe in the README: table entry, two text keys, a sprite, done.
- Art spec (`docs/ART_SPEC.md`): sprite sizes, outline, light from top left, one glowing accent,
  characters face right, 4-frame walk cycle, no text in sprites, no reference to known games.

## Gaps to close in the next game

- No `docs/STATUS.md`, `FAHRPLAN.md`, `DECISIONS.md`, `RIGHTS.md`, `COSTS.md` yet (take them from
  templates/new-game).
- Emojis in the README, sharp s in German texts: decide per game, see rules/languages.md.
- No store page, no release plan with dates yet.
