# Engine

> **Kurz (Deutsch):** Die Engine wird je Spiel gewählt, nach festen Kriterien. Standard ist Web-
> Technik, weil Claude damit alles ohne Bildschirm bauen und testen kann.

Status: outline; full text follows in a later session (docs/FAHRPLAN.md).

## Rules

- Criteria in order: Claude can build, run and test it headless in a Linux container; free license; exports to web, Android, iOS, desktop; 60 FPS on a mid-range phone; owner can play a preview link.
- Default: TypeScript strict, Vite, Phaser 3 or Canvas 2D, PWA, Capacitor for Android/iOS, Electron for desktop (reference: Chipstorm).
- Godot 4 (MIT) when a game needs 3D or native performance; headless export works in CI, iOS still needs macOS.
- Unity only with a written reason (editor is hard to drive headless).
- Record the choice as decision D-001 of the game with the criteria.
