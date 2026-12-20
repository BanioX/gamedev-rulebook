# Languages (de/en)

> **Kurz (Deutsch):** Deutsch und Englisch ab dem ersten Tag. Jeder Text läuft über eine
> Übersetzungs-Funktion, ein Prüfskript findet Lücken.

Status: outline; full text follows in a later session (docs/FAHRPLAN.md).

## Rules

- All UI texts through `t('key')`; `src/i18n/de.ts` and `en.ts` (Chipstorm) or pairs `[de, en]` in data.
- Language from device, switch on the title screen and in settings.
- Check script lists missing translations; `--strict` fails the release build.
- German variant per game noted in its CLAUDE.md; owner docs are German without the sharp s.
