# Wiki

> **Kurz (Deutsch):** Das Wiki für Spieler entsteht aus den Spieldaten, auf Deutsch und
> Englisch. Die Prüfung schlägt fehl, wenn es nicht mehr passt. So veraltet es nie.

## Evidence

- Chipstorm `scripts/wiki.ts` (`--check` only reports), `package.json` (`wiki`, `wiki:check`),
  `.github/workflows/ci.yml` step `npm run wiki:check`; CLAUDE.md "after data changes".
- Chipstorm `scripts/design-doc.ts`: `npm run docs` writes `docs/DESIGN.md` with all values.
- A1X `CLAUDE.md`: wiki in `wiki/` (de) and `wiki/en/`, English sentences in `scripts/wiki-en.ts`,
  `--strict` for the release, pictures by `npm run wiki:img`.
- aschenmond `CLAUDE.md`: same pair `npm run wiki` and `npm run docs`, checked in CI.
- knowledge/lessons.md, "What worked": wiki and design document generated from data.

## Rules

1. **Source is `src/data` and `src/i18n`**, never hand-written numbers in the wiki.
2. **`npm run wiki`** writes `wiki/` (German) and `wiki/en/`; **`npm run docs`** writes
   `docs/DESIGN.md`. Commit the output in the same change as the data.
3. **CI runs `wiki:check`** (generate to memory, compare, fail when stale); the gate before a
   commit stays typecheck, tests, build (rules/testing-qa.md).
4. **Both languages:** the script lists missing English text; `--strict` fails the release
   (rules/languages.md). Sentences that are not data live in a small table next to the script.
5. **Pages:** one per item type (characters, weapons, enemies, bosses, sectors, items), an index,
   and cross-links by id. Hidden or spoiler content marked in the data stays out.
6. **Pictures come from the running game** (sprite atlas or a screenshot script such as
   `npm run wiki:img`), never from foreign sources (rules/legal-rights.md).
7. **Plain words for players:** the wiki explains what things do, not how the code works;
   tuning values may appear, formulas stay in `docs/DESIGN.md`.
8. **Manual and store text** are written by hand but reuse wiki names and numbers; change both
   languages together (Chipstorm `docs/Anleitung.md` and `docs/Manual.md`).
