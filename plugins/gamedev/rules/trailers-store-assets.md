# Trailers and store assets

> **Kurz (Deutsch):** Trailer entstehen aus dem echten Spiel, Bild für Bild, mit Musik aus dem
> Spiel, auf Deutsch und Englisch. Screenshots und Icon kommen ebenfalls aus dem Spiel.
> So braucht es weder Grafikkarte noch fremde Programme ausser gratis ffmpeg und Playwright.

## Evidence

- Chipstorm `scripts/trailer/make.mjs`: frame by frame capture at 30 FPS from the real game,
  game audio rendered offline, chapters with title cards, DE and EN, 1080p plus a 720p copy under
  50 MB; results in `media/` (`chipstorm-trailer-de.mp4`, `-en.mp4`, `trailer-poster.jpg`).
- Chipstorm `scripts/manual-shots.mjs`, `scripts/look.mjs`: screenshots from the running game
  for the manual and for look reviews.
- Chipstorm `CLAUDE.md` (publishing): keep every file under 50 MB (GitHub limit).
- A1X `docs/RELEASE.md`: list of Steam capsule sizes and "no foreign assets, no ratings on
  images"; A1X `scripts/icon.mjs` draws the app icon from the game itself.
- knowledge/lessons.md: the cloud container has no GPU, so real-time capture runs at 10 to 14
  FPS; a fixed time step avoids that.
- project-byte-ninja `docs/DECISIONS.md` T11: the same bot drives simulation, trailer and title demo.

## Rules

1. **Capture with a fixed time step:** advance the game by 1/FPS per frame, take a screenshot,
   pipe frames into ffmpeg. Smooth output without GPU or real time (Chipstorm).
2. **Bot plays the trailer** (the same pure bot as the simulation), with a fixed seed, so the
   scenes can be repeated after a change.
3. **Audio is rendered offline** from the game's own synthesizer and cut to the chapters.
4. **Chapters with title cards and captions in DE and EN**, no spoken text, so both languages
   come from one run. Keep the trailer under about 90 seconds; the first 10 show the best.
5. **Show real gameplay**, no mock-ups, no foreign music or footage (rules/legal-rights.md).
6. **Files under 50 MB** in the repository: encode a 720p copy with a higher CRF; keep the
   1080p original outside the repo or in `media/` only if it fits.
7. **Store images from the game:** capsule and header images, at least five screenshots in the
   store's size, app icon (`scripts/icon.mjs` pattern), poster frame. Sizes change: take them
   from the store's current page, not from memory. Logo readable at the smallest capsule.
8. **Screenshots on phone and desktop sizes**, in both languages if text shows.
9. **Look at every picture and clip yourself** before the owner sees it (rigel `AGENTS.md`).
10. **Tools:** ffmpeg and Playwright, both free (rules/costs.md). Run `npm run trailer` from the
    game's `package.json`; the owner does not need to install anything.
