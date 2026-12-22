# Textures and art

> **Kurz (Deutsch):** Böden, Teilchen, Oberfläche und Icons entstehen aus Code, mit fester
> Farbpalette. Figuren, Bosse und Effekte dürfen aus Bild-KIs kommen (D-009): zwei Versuche auf
> dem Brett, du wählst, Herkunft in RIGHTS.md.

## Evidence

- Chipstorm `src/art/` (`pix.ts`, `palette.ts`, `characters.ts`, `floors.ts`): pixel painter on
  palette indexes; `npm run art` builds `public/assets/atlas.png/json` via `scripts/build-art.ts`.
- Chipstorm `scripts/preview-art.ts`, `scripts/preview-floors.ts`: render any sprite or floor to PNG.
- Chipstorm `src/art/floors.ts`: 256x256 tileable floors, own muted colour table per sector.
- Aschenmond `docs/DECISIONS.md`: voxel models baked into 8 directions at load; light, ambient
  occlusion, rim light and outline computed in code (no sprite sheets). A1X `docs/RELEASE.md`:
  all images made from the game itself.
- Project Byte-Ninja `CLAUDE.md`: atlas cached by hash; `npm run brand` builds logo, icons, splash.
- Owner, 2026-12-20 (D-009): AI pictures are the way for characters, because code art reaches
  its limits there and the owner does not draw. knowledge/radar.md: nb3-pixel-character-craft.

## Rules

1. **Code or AI, by kind:** floors, particles, UI and icons are generated from `src/art`;
   characters, bosses and effect sheets may come from image models (D-009). AI sheets sit in
   `art/ai/<name>/` with the prompt file; a script cuts them (chroma key, fixed slots, mirrored
   directions) into the atlas, which stays a build output. Both kinds follow one style, picked
   on the style ladder (skills/brett).
2. **One palette:** drawing functions accept palette indexes only. Add a colour to the palette file
   first, then use it. Darker and lighter variants come from helper functions, not new hex values.
3. **Pixel painter order:** fill, shade (light top left), then outline last, so contours stay clean.
4. **Floors:** seamless tiles (wrap coordinates), a calm colour table per area so figures stand out;
   living parts (LEDs, fans, pulses) animate over 4 frames only.
5. **Iso or stacked styles:** when a game uses isometric or voxel models, models are data, lighting
   is computed in code, and directions are baked once at load (not per frame).
6. **Preview before commit:** render the changed sprites to PNG with the preview script and look
   at them at real size and at 2x.
7. **Atlas budget:** one atlas per game, power-of-two size, check memory on a mid phone.
8. **External assets:** only with an entry in `docs/RIGHTS.md` (source, licence, date). Fonts follow
   the same rule (OFL or similar). Default is no external asset (legal-rights.md).
9. **Icons are drawn, not emojis:** SVG or atlas icons only.

## Checklist

- [ ] `npm run art` is reproducible from a clean checkout.
- [ ] Preview PNG of every new sprite looked at.
- [ ] RIGHTS.md updated if anything external or AI-made came in.
- [ ] AI sheet: two tries shown, the owner picked one, palette and size checked in the game.
