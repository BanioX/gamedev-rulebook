# Effects (juice)

> **Kurz (Deutsch):** Effekte machen das Spiel lebendig: Treffer, Partikel, Wackeln, Blitze.
> Aber sicher: höchstens 3 Blitze pro Sekunde und ein Schalter «Bewegung reduzieren».

Status: outline; full text follows in a later session (docs/FAHRPLAN.md).

## Rules

- Core emits events into a fixed ring buffer, the renderer turns them into effects and sounds (Chipstorm `src/core/fx.ts`).
- Effect gallery page (`?fx`) to review every effect in isolation.
- Hit stop, screen shake, squash and stretch, damage numbers, particles from pools: tune with the owner by video.
- At most 3 flashes per second (WCAG 2.3.1), measured in tests; no flashing with reduce motion.
- Muted palette in play, bright colors reserved for brand and highlights (Chipstorm palette lesson).
