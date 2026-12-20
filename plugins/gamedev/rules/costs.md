# Costs: free first

> **Kurz (Deutsch):** Alles zuerst gratis. Jede mögliche Ausgabe fragt dich vorher, mit Betrag
> und Alternative. GitHub-Prüfminuten sind knapp, darum laufen Browser-Tests nur, wenn Code
> geändert wurde. Bekannte Fixkosten: Google Play 25 USD einmalig, Apple 99 USD pro Jahr.

## Rules

1. Ask the owner before anything that costs or may cost money: subscriptions, paid plans, usage
   beyond free limits, store fees, paid assets, ads. Give amount, benefit and a free alternative.
2. Keep `docs/COSTS.md` per game: one line per cost with date, amount, decision.
3. Set spending limits to zero where a service allows it (for example GitHub Actions budget 0 USD).

## Free stack (default)

- Code: TypeScript, Vite, Phaser or Canvas, Vitest, Playwright (all free).
- Hosting: Cloudflare Workers free tier for previews and web builds; itch.io for public web builds.
- Art and sound: made from code (no license cost, no rights risk).
- CI: GitHub Actions free minutes (private repositories: 2000 per month; public: free on standard runners).

## Save CI minutes (lesson studio D-050: the free minutes were used up in four days)

- Docs-only changes skip browser tests (path filters).
- Full browser tests once before the pull request, not on every push.
- Cache dependencies; skip downloads that tests do not need (for example `ELECTRON_SKIP_BINARY_DOWNLOAD=1`).
- Raise timeouts only with a reason; prefer making a slow test faster.

## Known costs (check current prices before deciding)

- Google Play developer account: 25 USD once.
- Apple Developer Program: 99 USD per year; iOS builds need macOS (own Mac, macOS CI runner or paid cloud build).
- Steam: 100 USD per game (recoupable after sales).
- Web portals (Poki, CrazyGames): revenue share, no fee.
