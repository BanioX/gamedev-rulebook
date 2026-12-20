# Engine

> **Kurz (Deutsch):** Die Engine wird je Spiel gewählt, nach festen Kriterien. Standard ist Web-
> Technik, weil Claude damit alles ohne Bildschirm bauen und testen kann. Die Wahl wird mit
> Begründung aufgeschrieben.

## Evidence

- `docs/DECISIONS.md` D-004: no fixed engine; criteria below; default is web technology after
  the model of Chipstorm. Reason: web code can be built and tested in the cloud without a screen.
- Chipstorm `package.json`: Phaser 3, TypeScript strict, Vite, Vitest, Playwright, Capacitor,
  Electron; one code base for web, Android, iOS and desktop.
- aschenmond `docs/BALANCE.md`: no GPU in the container (SwiftShader), so rendering cannot be
  judged there (knowledge/lessons.md); logic must be testable without drawing.

## Rules

1. **Criteria, in this order:**
   1. Claude can build, run and test it headless in a Linux container.
   2. Free license (MIT, BSD, Apache-2.0, ISC; fonts may use OFL).
   3. Exports to web, Android, iOS and desktop from one code base.
   4. 60 FPS on a mid-range phone (rules/performance.md).
   5. The owner can play a preview link on the iPhone.
2. **Default:** TypeScript strict, Vite, Phaser 3 or Canvas 2D, PWA, Capacitor (Android, iOS),
   Electron (desktop). Reference: knowledge/reference-chipstorm.md.
3. **Godot 4 (MIT)** only when the game needs 3D or native performance. Headless export works in
   CI; the web export is heavier; iOS still needs macOS.
4. **Unity or Unreal** only with a written reason: the editor is hard to drive headless and
   licenses can change.
5. **Pure logic stays engine-free** (`src/core`: no Phaser, no DOM), so a switch of renderer
   or a headless simulation stays possible (CORE.md).
6. **Record the choice** as decision D-001 of the game: criteria, alternatives, reason.
7. **Changing the engine mid-project** is a pivot: decision entry and the owner's yes
   (rules/scope-finishing.md).
8. **New dependencies:** exact version in `package.json`, permissive license, few of them;
   check the version on npm before adding.
