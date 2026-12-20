# Accessibility

> **Kurz (Deutsch):** Mehr Menschen können spielen: gut lesbar, farbenblind-tauglich, frei
> belegbare Tasten. Blitze und Wackeln lassen sich abschalten. Das kostet wenig und gehört
> von Anfang an ins Spiel, nicht erst am Schluss.

## Evidence

- Chipstorm `src/ui/screens/settings.ts`: switches `shake`, `reduceFlash`, `colorblind`; remappable
  keys in `src/input` (`DEFAULT_KEYS` in `src/core/save.ts`).
- Studio and rigel `AGENTS.md`: epilepsy-safe house rule, at most 3 flashes per second, no flashing
  when "reduce motion" is set, measured in a test (`flicker.ts`), not estimated.
- WCAG 2.2: 2.3.1 (three flashes), 1.4.1 (color is not the only signal), 1.4.3 (contrast 4.5:1
  for text), 2.5.8 (touch targets of 24 px at least).

## Rules

1. **Flashes:** at most 3 per second (CORE.md). Effects with flashes or screen shake obey the
   switches "reduce flashes" and "screen shake"; respect `prefers-reduced-motion` as the default.
2. **Color is never the only signal:** enemy danger, rarity and hits also differ by shape, icon
   or text. A color-blind palette switch exists in settings (Chipstorm `colorblind`).
3. **Contrast:** text against its background at least 4.5:1, large text 3:1; check once per
   theme or sector palette, not per screen.
4. **Text size:** body text at least 16 px on a phone; a text size option when menus are dense.
5. **Touch targets:** at least 44 px (Apple HIG) with a gap; no action that needs two fingers
   or a precise gesture without an alternative.
6. **Remappable controls:** every action can be rebound for keyboard and gamepad; the binding is
   saved (rules/ui-input.md). Menus work with touch, mouse, keyboard and gamepad.
7. **Sound:** every important sound cue has a visual twin (flash, icon, shake); spoken text has
   subtitles, with their own size and background.
8. **Difficulty:** no hidden failure state; offer an easier setting instead of a punishing one
   where the genre allows it.
9. **Settings are saved** as device settings, separate from the game save (rules/save-updates.md),
   and the first-start screen shows the reduce-flash and language choice.

## Checklist (per release)

- [ ] Flicker test green; every switch changes the picture (a browser test proves it).
- [ ] One screenshot per palette with the color-blind option on.
- [ ] Game fully playable with keyboard or gamepad only, and with touch only.
