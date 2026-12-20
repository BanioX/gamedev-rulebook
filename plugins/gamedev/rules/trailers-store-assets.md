# Trailers and store assets

> **Kurz (Deutsch):** Trailer entstehen aus dem echten Spiel, Bild für Bild, mit Musik aus dem
> Spiel, auf Deutsch und Englisch.

Status: outline; full text follows in a later session (docs/FAHRPLAN.md).

## Rules

- Frame-by-frame capture with a fixed time step (smooth without GPU), offline-rendered game audio, chapters, DE and EN (Chipstorm `scripts/trailer/make.mjs`).
- Files under 50 MB for the repository; a 720p version.
- Store screenshots and icon from the game (scripts such as `manual-shots.mjs`, `icon.mjs`).
- Requires ffmpeg and Playwright (free).
