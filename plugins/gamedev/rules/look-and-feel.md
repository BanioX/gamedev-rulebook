# Look and feel

> **Kurz (Deutsch):** Jede Aktion fühlt sich sofort an: Bild, Ton und auf dem Handy auch
> Vibration, in unter 0,1 Sekunden. Ob es sich gut anfühlt, prüfst du an kurzen Videos und
> am echten Handy.

## Evidence

- Chipstorm `src/ui/nav.ts`: every button click plays `click` / `back`; mouse hover plays `hover`.
- Aschenmond `src/platform/storage.ts` (`vibrate`): Capacitor Haptics on devices, else
  `navigator.vibrate` (6, 14, 35 ms); used in `src/ui/ring.ts` for tick, light, heavy.
- Chipstorm `src/render/view.ts`: hit stop, shake and screen flash on hits, level-ups and bosses.
- A1X `docs/log.md`: a frame rate of 59 instead of 60 FPS was tuned away (effects capped).
- Response time guideline: about 100 ms feels instant (Nielsen, response time limits).

## Rules

1. **100 ms rule:** every input shows a visual change within 100 ms (pressed state, spawn, number).
   If an action needs longer (loading, charge), show progress at once.
2. **Three channels:** an important action gets image, sound and, on phones, a short haptic. Rank:
   tick (selection), light (confirm), heavy (damage, error). Haptics have a settings switch.
3. **Consistency:** the same event always gives the same feedback; one sound set for UI (click,
   hover, back, error, unlock) shared by all menus (audio.md).
4. **Hit feel budget:** on a hit exactly: flash or tint of the target, number or spark, sound,
   optional hit stop and shake (effects.md). Not all of them on every minor hit.
5. **Pressed and disabled states:** buttons visibly react on press (scale 0.97 or colour);
   disabled buttons say why (text), they do not just grey out.
6. **No input lag from effects:** hit stop and slow motion pause the world, never the menu or the
   input buffer.
7. **Review feel by video:** record a short clip from the real game (frozen clock, frame strip);
   the owner reacts to the clip. Test once on a real phone, not only in the emulator.
8. **Every menu on four inputs:** touch, mouse, keyboard, gamepad (ui-input.md).

## Checklist

- [ ] Press, release and cancel all give feedback.
- [ ] Haptics off switch works; nothing vibrates on desktop.
- [ ] Frame time stays under 16 ms while the effects play.
