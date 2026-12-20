# Performance

> **Kurz (Deutsch):** Ziel sind 60 Bilder pro Sekunde auf einem mittleren Handy. In der Cloud
> gibt es keine Grafikkarte, also messen wir dort die Rechenzeit der Logik und prüfen die
> echte Bildrate auf deinem Handy.

## Evidence

- Chipstorm `src/render/scene.ts`: fixed step `STEP = 1 / 60`, at most 5 catch-up steps per
  frame; `src/core/spatial.ts` (`SpatialGrid`); `src/core/fx.ts` (event ring buffer).
- Chipstorm `README.md` (Tests): `?stress` holds 600 enemies, 1000 projectiles, 300 pickups;
  F3 shows frame rate, compute time and object counts; the software renderer gives about 12 FPS.
- aschenmond `docs/BALANCE.md`: SwiftShader 10 to 14 FPS, over 90 % in the driver; logic frame
  1.1 to 1.8 ms with 114 figures; `scripts/soak.mjs` one-hour soak test, result `docs/SOAK.md`.
- knowledge/lessons.md: a full-screen sky took 50 ms per frame; paint static layers once.

## Rules

1. **Target:** 60 FPS (16.7 ms per frame) on a mid-range phone, as in CORE.md. Budget:
   logic under 4 ms, drawing under 8 ms, the rest is reserve (starting values, not yet
   measured on a phone; adjust after the first real measurement).
2. **Fixed time step 1/60 s** with an accumulator and a catch-up limit; drawing interpolates.
   Logic never depends on the frame rate (needed for headless simulation).
3. **No allocation in the loop:** world as structure of arrays or typed arrays, object pools,
   events through a fixed ring buffer (`src/core/fx.ts`), no `new`, spread or closure per frame.
4. **Spatial grid** for collisions and target search, never all-against-all.
5. **Draw cheap:** one texture atlas, batched sprites, static layers (sky, floor, map) painted
   once and reused; no full-screen blur or filter per frame; cap particles and numbers.
6. **Stress mode** `?stress` with hundreds of enemies and the player invulnerable; a browser
   test checks that the counts are really reached and memory does not grow.
7. **Debug overlay (F3, a switch in the pause menu on phones)** shows frame time, logic time
   and object counts; the choice is saved.
8. **Without a GPU** (cloud container) frame rate is meaningless: report logic time per step
   (`window.<short>.fast(seconds)`), never claim "60 FPS" from there. Say "logic X ms, real FPS
   pending on the phone" and ask the owner for a number from F3.
9. **Soak test:** one hour of automated play, memory measured after a forced cleanup; it runs
   locally or on demand, not on every push (rules/costs.md).
10. **Load time:** first screen under 3 s (starting value) on a mid-range phone on 4G; split heavy screens with
    dynamic import; keep the bundle small (A1X loads the intro and the game as separate chunks).
