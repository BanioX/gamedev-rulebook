# Save and updates

> **Kurz (Deutsch):** Ein Update darf nie einen Spielstand kaputt machen.

Status: outline; full text follows in a later session (docs/FAHRPLAN.md).

## Rules

- Defaults in `fresh()`, upgrades in `migrate()`, version bump, unit test (Chipstorm `src/core/save.ts`).
- Values may change, nothing may be taken away from the player.
- Test builds use their own save key (`VITE_SAVE_KEY`).
- Export and import of the save for the player.
