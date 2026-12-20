# Save and updates

> **Kurz (Deutsch):** Ein Update darf nie einen Spielstand kaputt machen. Neue Felder bekommen
> Standardwerte, alte Stände werden beim Laden angehoben, und ein Test beweist es. Werte dürfen
> sich ändern, aber dem Spieler wird nie etwas weggenommen.

## Evidence

- Chipstorm `src/core/save.ts`: `SAVE_VERSION = 3`, `fresh()`, `migrate(raw)` fills from
  `fresh()`; `tests/unit/save.test.ts` has a test per version (v1 to v3, broken data).
- Chipstorm `README.md` (Spielstand): migrates step by step, JSON export and import in settings,
  old key `siliziumnacht-save` adopted at first start after a rename.
- A1X `docs/UPDATES.md`: never delete or reinterpret a field without a migration; one-time
  recount for bosses already beaten; language and FPS are device settings, not save data.
- A1X `src/meta.ts` and aschenmond `src/platform/storage.ts`: `VITE_SAVE_KEY` gives previews
  their own save.
- knowledge/lessons.md: a genre pivot needed three save migrations.

## Rules

1. **`fresh()`** gives every field a default; **`migrate(raw)`** takes anything (empty, broken,
   old) and returns a valid current save, never throws.
2. **Version bump** with every shape change (`SAVE_VERSION`), one migration step per version,
   chained from old to new.
3. **Unit test per migration** (old sample in, expected out) plus tests for empty and broken
   data, in `tests/unit/save.test.ts`.
4. **Nothing taken from the player:** prices and damage may change; owned items, progress and
   currency stay. A renamed item maps to the new id with its level.
5. **Rename keeps the old key:** read the new storage key first, then the old one, and write to
   the new one. Internal ids stay (rules/working-rules.md on renames).
6. **Storage:** `localStorage` on web and desktop, Capacitor Preferences on mobile
   (`src/platform/storage.ts`); write on meaningful events (end of run, purchase), not each frame.
7. **Own save key for test builds** (`VITE_SAVE_KEY=<name>`), so previews and tests never touch
   the real save. Demo builds use their own key too.
8. **Export and import** of the save as a JSON file in settings, validated through `migrate()`.
9. **Device settings** (language, FPS overlay, controls) are stored apart from the save.
10. **Update flow on the device:** new service worker version shows a card "update available";
    never reload during a run (rules/deploy.md). A pivot with save impact needs a decision entry
    first (rules/scope-finishing.md).
