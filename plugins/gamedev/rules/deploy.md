# Deployments

> **Kurz (Deutsch):** Jede Änderung bekommt einen Vorschau-Link zum Spielen. Öffentlich wird
> erst nach deinem Ja.

Status: outline; full text follows in a later session (docs/FAHRPLAN.md).

## Rules

- Preview per change on Cloudflare Workers (`preview_urls` in wrangler config; lesson: it was missing twice).
- Single-file worker bundle when asset upload is blocked by the proxy (`scripts/cf-embed.mjs`, Chipstorm).
- Bump the service worker cache version on every release.
- Public web: itch.io (butler), later web portals (Poki, CrazyGames) for reach.
- Stores: Android via Capacitor (no Mac needed), iOS needs macOS (CI runner or cloud build), desktop via Electron and Steam.
- Publishing to the public always needs the owner's yes.
