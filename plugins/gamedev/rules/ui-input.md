# UI and input

> **Kurz (Deutsch):** Jedes Menü funktioniert mit Finger, Maus, Tastatur und Gamepad, auf dem
> Handy hoch und quer. Der Daumen erreicht alles, nichts verschwindet hinter dem Notch.

## Evidence

- Chipstorm `src/input/input.ts`: keyboard (remappable), Gamepad API and a dynamic touch joystick;
  last used device is detected (`input-kb`, `input-pad`, `input-touch` body classes).
- Chipstorm `src/ui/nav.ts`: focus navigation, arrows and stick find the nearest element in a
  direction; mouse and touch click directly; screens push and pop a scope with `onBack`.
- Chipstorm `src/ui/style.css`: `env(safe-area-inset-*)` variables; `menus.css` tap targets 44 px.
- Aschenmond `docs/DECISIONS.md` (touch rows) and `src/ui/touch.ts`: gesture circle bottom right,
  left-hand mirror mode, full gamepad map, all remappable.
- Apple HIG (44 pt minimum target) and WCAG 2.5.8 (target size).

## Rules

1. **Four inputs, one model:** menus take a small set of events (up, down, left, right, confirm,
   back, pause) from touch, mouse, keyboard and gamepad. Build a focus manager once (`nav.ts`).
2. **Detect and adapt:** show hints for the device in use (key letters, pad buttons, none on
   touch). Switch when another device is used.
3. **Touch controls:** dynamic joystick on the left thumb, actions on the right, placed in the
   thumb zone (lower third). Size, opacity and a left-hand mirror are settings. Controls never
   cover the player's character or the top of the play area.
4. **Targets and text:** at least 44 px tap targets, 16 px minimum body text on phones, no text in
   sprites except the logo; text scales with a UI factor.
5. **Safe areas:** respect `env(safe-area-inset-*)` on all four sides; lock zoom and text
   selection in play; `touch-action: none` on the canvas.
6. **Remapping:** keyboard and gamepad are remappable and saved; a pause button is always visible.
7. **Test sizes:** desktop 1280x800, phone portrait 390 px, phone landscape 932x380, plus one tablet.
   Browser tests click through the title, a run and back out on each size.
8. **No dead ends:** every screen has back, and back on the gamepad (B) and keyboard (Esc) works.
9. **Strings via `t()`**, two languages, short enough for German compounds (languages.md).

## Checklist

- [ ] Title to run to result completed with each input type.
- [ ] No horizontal scroll at 390 px; nothing behind notch or home bar.
