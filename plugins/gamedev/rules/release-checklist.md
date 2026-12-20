# Release checklist

> **Kurz (Deutsch):** Was vor einem Start fertig sein muss: Konten, Gebühren, Builds, Texte,
> Bilder, Datenschutz. Konten, Gebühren, Preise und das Veröffentlichen entscheidest du;
> vor jeder Zahlung prüfen wir die aktuellen Bedingungen.

## Evidence

- A1X `docs/RELEASE.md`: launch checklist (name check, builds, gamepad, save file, i18n and wiki
  `--strict`, admin tools removed, music rights, store page, demo, price), Steam and itch.io facts.
- Chipstorm `README.md` (Android section): signed `.aab`, privacy policy, age questionnaire,
  internal test first; Chipstorm `public/sw.js` (cache name to bump on each web release).
- Chipstorm `CLAUDE.md`: gate `npm run typecheck && npm test && npm run build`, CI `wiki:check`.
- knowledge/postmortems.md, patterns 4 and 5: store page and price decide sales; outside
  players found the bugs too late.
- rules/costs.md for fees. Store fees and test requirements below come from the owner's notes
  of December 2026 and change over time.

## Store gates (check current terms before paying; the owner decides)

| Store | Gate |
|---|---|
| Google Play | 25 USD once. A new personal account must run a closed test with 12 testers for 14 days before production access |
| Apple App Store | Developer Program 99 USD per year; iOS builds need macOS |
| Steam | 100 USD per game (recoupable after sales) |
| itch.io | free |

Plan the Google closed test early: 14 days of waiting and 12 real testers are the longest
lead time of all gates.

## Rules

1. **Accounts and fees:** the owner decides and pays. Claude lists gate, amount, date needed
   and the free alternative (web build, itch.io) in `docs/COSTS.md` first (rules/costs.md).
2. **Gate green:** types, tests, build, simulation (rules/mechanics-balance.md), wiki and docs
   generated and committed, e2e on the pre-release build.
3. **Builds:** signed `.aab` (Android), signed and notarized builds where needed, version
   bumped, service worker cache name bumped for web (Chipstorm `public/sw.js`).
4. **Saves:** migration from every earlier version tested (rules/save-updates.md).
5. **Languages:** German and English complete; i18n and wiki checks run in strict mode.
6. **Release build clean:** admin and test tools removed, debug overlays off, no test keys.
7. **Store texts DE and EN:** title, short and long description, tags, what is new.
8. **Images:** icon, screenshots for each store size, capsules, trailer (rules/trailers-store-assets.md).
9. **Legal:** privacy policy online, age rating answered, imprint where required, `docs/RIGHTS.md`
   complete (rules/legal-rights.md). Name checked; the owner decides names.
10. **Fair money checked** against rules/monetization.md; price entered by the owner.
11. **Outside testers** played the final build on real phones (friends link or closed test);
    FPS measured on a mid-range phone (rules/performance.md).
12. **Rollback plan:** previous version kept; know how to unpublish or hotfix.
13. **Publishing** the store page or the game is the owner's explicit yes, given in the chat for
    that exact release.
14. After release: write a lesson in `knowledge/lessons.md` (skill `lernen`).
