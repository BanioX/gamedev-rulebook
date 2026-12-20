# Level design

> **Kurz (Deutsch):** Levels wechseln zwischen Ruhe und Action, lehren eine Sache nach der
> anderen und werden mit einem Bot geprüft. Zufall läuft über einen Startwert, damit Fehler
> nachstellbar sind.

## Evidence

- Chipstorm `src/core/director.ts`: wave director reads per-stage timelines from
  `src/data/stages.ts` and spawns enemies, special events and bosses; HP scales smoothly (`hpAt`).
- Chipstorm `src/core/bot.ts`, `?bot` and `?stress` (CLAUDE.md), `scripts/sim.ts` writes
  `docs/BALANCE.md`: targets are first run 8 to 12 minutes, good build survives 30.
- Chipstorm `src/core/rng.ts`: seeded random generator.
- Aschenmond `docs/BALANCE.md`: simulation raised boss HP five to seven times (knowledge/lessons.md).

## Rules

1. **Pacing curve:** every level or stage is a timeline of segments (calm, build-up, peak, rest) in
   data. A boss or set piece is followed by a short breather with rewards.
2. **One idea at a time:** introduce a mechanic alone (safe space, clear feedback), then combine it
   with a known one. Do not add a new enemy type and a new hazard in the same minute.
3. **Director in the core:** spawning, density and elites come from a director reading data; the
   renderer never spawns. Difficulty scales smoothly between segments, not in steps.
4. **Seeded generation:** all random level content uses a seeded generator; the seed is saved in
   the run and shown in debug (`?seed=`). Same seed gives the same level.
5. **Readable space:** clear walkable area, landmarks per area, hazards visible against the floor
   (muted floor colours, textures-art.md); never place a spawn inside the player's safe radius.
6. **Bot and stress checks:** a bot plays every level headless; failures (unwinnable, stuck, too
   easy) are fixed in data. `?stress` proves 60 FPS at the worst enemy count.
7. **Numbers in docs:** write measured results into `docs/BALANCE.md` after each change
   (mechanics-balance.md).
8. **First minute:** the first level must be won or lost within 3 minutes on a phone and teach the
   controls with no text wall (ui-input.md).

## Checklist

- [ ] Seed reproduces a level exactly.
- [ ] Bot clears the first level and fails the hardest at the target time.
