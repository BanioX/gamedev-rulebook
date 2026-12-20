# Effects (juice)

> **Kurz (Deutsch):** Effekte machen das Spiel lebendig: Treffer, Partikel, Wackeln, Blitze.
> Aber sicher: höchstens 3 Blitze pro Sekunde und Schalter für weniger Bewegung. Wirkung
> prüfst du am besten im Video.

## Evidence

- Chipstorm `src/core/fx.ts`: `FxQueue`, fixed ring buffer of typed arrays (cap 4096); the core
  pushes events (`DMG`, `HIT`, `SHAKE`, ...), `src/render/view.ts` turns them into effects.
- Chipstorm `src/render/view.ts`: `addShake` (capped at 14, off by setting), `stop()` hit stop with
  cooldown, `flashScreen` scaled by 0.25 when `reduceFlash`; `ImagePool` for particles.
- Chipstorm `src/ui/screens/settings.ts`: toggles `shake`, `dmgNumbers`, `reduceFlash`, `colorblind`.
- WCAG 2.3.1 (three flashes or below threshold); rigel `AGENTS.md`: measure flicker with a frozen
  clock, run long measurements locally.
- Chipstorm `src/art/palette.ts`: effects stay muted; "the screen is full".

## Rules

1. **Events, not calls:** rules emit events into a fixed ring buffer; the renderer reads and clears
   it each frame. Rules never create sprites or particles. A full buffer drops events silently.
2. **Pools only:** particles, rings and damage numbers come from pools; cap counts per frame.
3. **Toolbox:** hit stop (40 to 120 ms, with cooldown so a swarm does not freeze the game), screen
   shake with decay, squash and stretch, damage numbers, rings, sparks. Add one, review, then next.
4. **Flash safety:** at most 3 flashes per second (WCAG 2.3.1); no large area above the threshold.
   Measure it in a test with a frozen clock, not by eye.
5. **Settings:** shake off, flash reduced (alpha x 0.25), damage numbers off, colorblind palette;
   the OS setting `prefers-reduced-motion` sets the first-run defaults.
6. **Muted by default:** additive glow only for pickups, crits, the player's own shots and boss
   telegraphs; brand colors only in logo and highlights.
7. **Gallery:** every effect can be shown alone on a test page or script (`scripts/look.mjs`
   style screenshots; a `?fx` page is the target, Chipstorm has none yet).
8. **Review by video:** frames from a frozen clock; the owner reacts to a clip, not a description.

## Checklist

- [ ] Flash test green; reduce-flash mode visibly calmer.
- [ ] Worst case (`?stress`) keeps 60 FPS with all effects on.
