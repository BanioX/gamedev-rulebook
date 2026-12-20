# Languages (de/en)

> **Kurz (Deutsch):** Deutsch und Englisch ab dem ersten Tag. Jeder Text läuft über eine
> Übersetzungs-Funktion, ein Prüfskript findet Lücken. Vor dem Release darf keine Lücke mehr
> offen sein.

## Evidence

- Chipstorm `src/i18n/index.ts` (`t()`, `detectLang()`), `src/i18n/de.ts`, `en.ts`; CLAUDE.md:
  new texts only through `t('...')`, always in both files.
- A1X `scripts/i18n.mjs` (`--strict` exits with 1 when something is missing) and
  `docs/UPDATES.md` section "Sprachen": German is the source key, English in `src/lang/en.ts`.
- aschenmond `CLAUDE.md`: table entries as `[de, en]` pairs, `tx(['...', '...'])` in data.
- knowledge/reference-chipstorm.md, gaps: emojis and sharp s are decided per game.

## Rules

1. **All UI text through `t('key')`**; never a literal string in a screen. Data tables carry
   text as `[de, en]` pairs or keys (`src/data`), so wiki and game read the same source.
2. **Two files per language** (`src/i18n/de.ts`, `en.ts`), or German as key plus `en.ts` (A1X).
   Pick one style per game and write it into its CLAUDE.md.
3. **Fallback:** a missing English text shows German, a missing key shows the key itself, so it
   stands out in tests. Placeholders as `{n}`, never string concatenation of sentences.
4. **Language choice:** detect from the device (`navigator.languages`, German for `de*`,
   English otherwise), switch on the title screen and in settings, stored as device setting.
5. **Check script** (`i18n` or `check-i18n`) lists missing keys in code and data; `--strict`
   fails the release build and CI.
6. **Text length:** English and German differ in length; check the longest strings on
   a 390 px wide screen (German compounds break layouts first).
7. **Owner-facing docs are German without the sharp s** (write "ss", "du" form); code, commits
   and technical docs are English. The player's German variant (with or without sharp s, Swiss
   or standard) is noted in the game's CLAUDE.md. A check in CI enforces the choice.
8. **Wiki, store text and trailer** follow both languages (rules/wiki.md,
   rules/trailers-store-assets.md).
9. **More languages later** only when both main languages are complete; add as a new table,
   never as a branch in code.
