---
name: neues-spiel
description: Create a new runnable game from the template (model Chipstorm) - Phaser, TypeScript strict, Vite, PWA, save with migration, de/en, wiki from data, balance sim, CI. Use when the owner wants to start a new game or says "neues Spiel".
---

1. Ask once, in one message, only what is missing: the working name of the game (a working name,
   not a brand; rules/working-rules.md) and the repository. Suggest a dev port that no other game
   uses (Chipstorm 5174, Byte-Ninja 5175, Moonsworn 5176; default 5177).
2. In the empty repository run
   `node ${CLAUDE_PLUGIN_ROOT}/skills/neues-spiel/scaffold.mjs <folder> --name "<Name>" [--port <n>]`.
   It stops instead of overwriting files; only an existing README is replaced.
3. In the new game: `npm install`, `npm run wiki`, `npm run sim -- --runs 8 --out docs/BALANCE.md`,
   `npm run gate`. All must be green.
4. Fill `docs/STATUS.md`, `docs/FAHRPLAN.md` (F1 = the first real mechanic of this game),
   `docs/DECISIONS.md` (D-001 engine) and `docs/STYLE-BIBLE.md` with the owner's words.
5. Pictures: `npm run build`, `npm run preview` in the background, `npm run look -- shots`; look at
   them yourself, then send the phone pictures to the owner.
6. Commit everything, `package-lock.json` included (the CI runs `npm ci`), on the session
   branch with the owner's language rules, then `/sitzung-ende`.

What the template holds: `src/core` (world with fixed tick and seeded random, save with
`fresh()` and `migrate()`, bot), `src/data` (enemies, weapons, values), `src/render` (Phaser
view), `src/ui` (screens, keyboard, gamepad, touch), `src/i18n` (de, en, tests for gaps),
`scripts` (wiki, sim, look), CI with `wiki:check`, Dependabot, offline worker, test hooks
`?bot`, `?stress`, `?seed=`, F3 and `window.<id>.fast(seconds)`. Art, sound, Electron and
Capacitor come later, from Chipstorm, when the game needs them (less is more).
