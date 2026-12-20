# __GAME_NAME__: Regeln für die Arbeit an diesem Repo

Angelegt am __DATE__ aus der Vorlage `neues-spiel` des Regelbuchs (Plugin `gamedev`, Vorbild Chipstorm).
Phaser 4, TypeScript strict, Vite, PWA. Stand und nächster Schritt: `docs/STATUS.md`, Aufgaben: `docs/FAHRPLAN.md`.

## Immer

- Vor jedem Commit: `npm run gate` (typecheck, test, build). Nur committen, wenn alles grün ist.
- Nach Änderungen an Spieldaten (`src/data/*`, Texte in `src/i18n/*`): `npm run wiki`, dann `wiki/` und `docs/DESIGN.md` mitcommitten. Die CI prüft das.
- Nach Änderungen an Balance-Werten: `npm run sim -- --runs 8 --out docs/BALANCE.md` und die Ziele dort prüfen.
- Texte nur über `t('…')`, immer in `src/i18n/de.ts` und `src/i18n/en.ts`. Deutsch der Spieler: mit «ss» statt scharfem S.
- Spielstand nie brechen: neues Feld mit Standardwert in `fresh()`, Umzug in `migrate()` (`src/core/save.ts`), `SAVE_VERSION` hochzählen, Test in `tests/unit/save.test.ts`.
- Logik (`src/core`) kennt weder Phaser noch DOM. Inhalte stehen als Daten in `src/data`.
- Grafik und Ton entstehen aus Code. Keine fremden Assets, Namen oder Figuren.
- Antworten an den Besitzer auf Deutsch, mit «du».

## Aufbau

| Ordner | Inhalt |
|---|---|
| `src/core` | Spielwelt ohne Grafik: `world.ts` (fester Takt, Zufall mit Seed), `save.ts`, `bot.ts`, `rng.ts` |
| `src/data` | Gegner, Waffen, Werte (`tuning.ts`) |
| `src/render` | Phaser-Szene: liest die Welt und zeichnet sie |
| `src/ui` | DOM-Bildschirme (Titel, HUD, Ende), Eingabe (Tastatur, Gamepad, Touch) |
| `src/i18n` | `t()`, Tabellen Deutsch und Englisch |
| `src/platform` | Speichern, Geräte-Einstellungen, Sicherung als Datei |
| `scripts` | `wiki.ts` (Wiki und DESIGN.md), `sim.ts` (Balance), `look.mjs` (Bilder) |

## Neuer Inhalt

Ein Gegner: ein Eintrag in `src/data/enemies.ts`, zwei Texte (`enemy.<id>.name`, `.desc`) in beiden Sprachen, `npm run wiki`. Fertig.

## Testen

- `npm run dev` (Port __DEV_PORT__) oder `npm run build && npm run preview` (Port __PREVIEW_PORT__).
- Bilder: Vorschau starten, dann `npm run look -- shots`. Browser-Test: `npm run test:e2e`.
- URL-Schalter: `?bot`, `?stress`, `?seed=<n>`. F3 zeigt die FPS. Im Browser: `window.__GAME_ID__` (`save`, `world()`, `fast(sekunden)`).
- Eigener Spielstand für Tests: `VITE_SAVE_KEY=<name> npm run dev`.

## Veröffentlichen

Erst wenn der Besitzer Ja sagt (Regelbuch `rules/deploy.md`). Vorher `CACHE` in `public/sw.js` hochzählen.
