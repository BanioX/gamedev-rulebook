# Audio

> **Kurz (Deutsch):** Musik und Geräusche entstehen per Synthese im Browser, ohne fremde
> Dateien. Lautstärke für Musik und Effekte ist getrennt einstellbar, Stummschalten gibt es
> immer, und Ton startet erst nach dem ersten Tippen.

## Evidence

- Chipstorm `src/audio/` (`synth.ts`, `sfx.ts`, `music.ts`, `audio.ts`): all sound is generated with
  Web Audio oscillators and noise; `src/audio/api.ts` defines the interface.
- Chipstorm `src/core/fx.ts`: `SOUNDS` array; the core emits sound indexes, the audio layer plays.
- Chipstorm `src/audio/audio.ts`: `unlock()` creates the `AudioContext` on first gesture;
  `setVolumes(music, sfx)`, `setPaused`, `setDucked`; calls never throw.
- Aschenmond `src/ui/ring.ts`: menu ticks use `audio.sfx('ui_tick', { vol, pitch })`.
- Browser autoplay policy (MDN / Chrome autoplay policy): audio may start only after a user gesture.

## Rules

1. **Synthesis only:** no recorded files. Voices are oscillator or noise plus envelope, pitch sweep
   and filter; each voice disconnects itself when done (no node leaks in long runs).
2. **Core names, audio plays:** logic knows only sound ids (index into a `SOUNDS` list); it never
   imports the audio layer. Unknown ids fall back to index 0.
3. **Unlock on first gesture:** call `audio.unlock()` from every first pointer or key event; it is
   safe to call many times. Before that, all calls are silent no-ops.
4. **Two volumes plus mute:** music and effects separate, saved in settings; a mute switch on the
   title and pause screens. Ramp gain (about 30 ms) to avoid clicks.
5. **Pause and focus:** suspend the context when paused or the tab is hidden; duck music in menus.
6. **Variation:** repeated sounds (hit, pickup) take a small random pitch; cap voices per sound so
   a swarm cannot clip or stall the frame.
7. **Palette per world:** one music track per area plus title, boss, victory, game over; intensity
   rises with play time (more tracks, denser rhythm) instead of new files.
8. **Accessibility:** no information only in sound; warnings also have a visual (accessibility.md).
9. **No errors from audio:** wrap calls in try/catch; a failed context never blocks the game.

## Checklist

- [ ] First tap starts music on iOS Safari and Chrome Android.
- [ ] Mute and both sliders survive a reload.
- [ ] 200 enemies dying at once do not drop below 60 FPS (`?stress`).
