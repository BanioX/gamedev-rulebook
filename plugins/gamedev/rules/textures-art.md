# Textures and art

> **Kurz (Deutsch):** Grafik entsteht aus Code, mit fester Farbpalette. So gibt es keine
> Rechte-Probleme und alles lässt sich per Skript neu bauen und ansehen.

## Evidence

- Chipstorm `src/art/` (`pix.ts`, `palette.ts`, `characters.ts`, `floors.ts`): pixel painter on
  palette indexes; `npm run art` builds `public/assets/atlas.png/json` via `scripts/build-art.ts`.
- Chipstorm `scripts/preview-art.ts`, `scripts/preview-floors.ts`: render any sprite or floor to PNG.
- Chipstorm `src/art/floors.ts`: 256x256 tileable floors, own muted colour table per sector.
- Aschenmond `docs/DECISIONS.md`: voxel models baked into 8 directions at load; light, ambient
  occlusion, rim light and outline computed in code (no sprite sheets). A1X `docs/RELEASE.md`:
  all images made from the game itself.
- Project Byte-Ninja `CLAUDE.md`: atlas cached by hash; `npm run brand` builds logo, icons, splash.

## Rules

1. **Art is code:** sprites, floors, icons and logos are generated from `src/art`; the atlas is a
   build output (not committed when large; the hash cache avoids rebuilds).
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
- [ ] RIGHTS.md updated if anything external came in.
