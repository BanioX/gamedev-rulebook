# Style bible

> **Kurz (Deutsch):** Jedes Spiel hat eine Stil-Bibel: Farben, Formen, Licht, Schrift, Ton und
> was verboten ist. Sie hält das Spiel einheitlich, auch wenn viele Sitzungen daran arbeiten.

## Evidence

- Chipstorm `docs/ART_SPEC.md`: style, outline, light from top left, size keys, 4-frame cycles.
- Chipstorm `src/art/palette.ts`: fixed 32-colour palette; comment "deliberately not garish".
- Aschenmond `docs/DECISIONS.md` (perspective row): iso 2:1 tile 64x32, voxel figures baked into
  8 directions, light and outline in code.
- Chipstorm `scripts/look.mjs`: screenshots per area from the running game as references.
- Template `templates/new-game/docs/STYLE-BIBLE.md` in this plugin.

## Rules

1. **Create it early:** copy the template to `docs/STYLE-BIBLE.md` before the first sprite. Without
   a bible, assets drift after about three sessions.
2. **Sections (all required):** world and mood in three words; palette with names and hex values;
   outline and light direction; sprite size classes; animation frames; typography; UI tone; sound
   palette; forbidden list.
3. **Palette is data:** one `palette` file with named colours; sprites use names or indexes, never
   raw hex in feature code. A muted base with few bright accents.
4. **Forbidden list is concrete:** no look, names or figures of known games or films; no text in
   sprites except the logo; no more than 3 flashes per second; no emojis in UI (icons instead).
5. **Reference pictures from the game itself:** run a look script (`scripts/look.mjs`) and keep the
   screenshots in `docs/img/`. Never paste screenshots of other games as references. Genre
   mood words are fine ("late 90s isometric action RPG"), copied looks are not (legal-rights.md).
6. **Change by decision:** a change of palette, perspective or art technique is a `docs/DECISIONS.md`
   entry with the reason; the bible changes in the same commit.
7. **Sessions read it:** CLAUDE.md of the game links the bible; art tasks start by reading it.

## Checklist

- [ ] Every section filled, no placeholder left.
- [ ] Three screenshots from the real game are stored as the current reference.
