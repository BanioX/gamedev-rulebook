# Animation

> **Kurz (Deutsch):** Bewegungen werden im Code gebaut: wenige Bilder pro Zyklus, weiche
> Übergänge und immer gleich schnell, egal wie hoch die Bildrate ist. Gefährliche Angriffe
> werden vorher angezeigt.

## Evidence

- Chipstorm `docs/ART_SPEC.md`: walk cycle of 4 frames (`_0.._3`), body bobs 1 px on frames 1 and 3.
- Chipstorm `src/render/scene.ts`: fixed step `STEP = 1 / 60` with an accumulator, at most 5 steps
  per frame, so speed does not depend on the display.
- Chipstorm `src/data/bosses.ts`: every boss attack is shown `telegraph` seconds before it hits.
- Chipstorm `src/art/floors.ts`: LEDs blink over 4 frames, fans rotate (living background).
- Aschenmond `docs/DECISIONS.md`: 8 baked directions per figure (voxel stacking), not hand frames.
- Chipstorm `src/render/view.ts` `alive()`: one AI picture per direction breathes, hops, sways
  and blinks in code; the owner: "jetzt sind sie nur steif" before, "wunderschön" after.

## Rules

1. **Fixed step:** game logic and animation clocks advance in 1/60 s steps; rendering interpolates
   or just draws. Never multiply by the display delta inside the rules.
2. **Frame counts:** idle and walk use 4 frames per cycle; attack and hurt 2 to 4. More frames only
   with a reason written in `docs/STYLE-BIBLE.md`. Facing is right; the engine mirrors.
3. **Cheap motion first:** 1 px bob, squash and stretch, rotation, tint and scale tweens come before
   new frames. Tweens use an easing (out-cubic for pops, in-out for panels); no linear UI motion.
4. **Telegraph:** every attack that can take health shows a warning for a data-defined time
   (`telegraph`, 0.6 to 1.2 s for bosses) in shape and color, and a sound (`telegraph`).
5. **Data, not code:** durations, frame counts and telegraph times live in `src/data`, so balance
   can change them without touching the renderer.
6. **Reduce motion:** shake, large scale pops and parallax have a setting (see effects.md) and
   respect `prefers-reduced-motion` as the default.
7. **Judge in motion:** review a short video or frame strip (frozen clock), not a still image
   (rigel `AGENTS.md`: a figure with a wavy trail looked wrong only in motion).
8. **Pools:** animated sprites come from pools; no allocation per frame (performance.md).
9. **Life without new pictures:** a figure from an image model (one pose per direction) gets
   its life in code: idle breathing (scale y +-3.5 %, x the other way, origin at the feet), a
   hop of 2 px and a sway of about 4 degrees per step, a lean into the walking direction, a blink
   every few seconds (the glowing eye pixels swapped for the screen colour in a `_blink` frame
   made at build time). Never rotate or scale the shadow with it.

## Checklist

- [ ] Walk cycle loops without a visible jump; feet stay inside the 1 px margin.
- [ ] Telegraph is visible at phone size and lasts long enough to react.
- [ ] Speed is identical at 30, 60 and 120 Hz (test with the fast-forward hook).
