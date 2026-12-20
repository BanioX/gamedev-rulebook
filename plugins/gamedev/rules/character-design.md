# Character design

> **Kurz (Deutsch):** Figuren müssen auf dem Handy auf einen Blick erkennbar sein, haben eigene
> Namen und eine echte Rolle im Spiel. Jeder Name wird gegen bekannte Spiele und Filme geprüft.

## Evidence

- Chipstorm `docs/ART_SPEC.md`: 24x24 figures, dark outline, one glowing accent per figure,
  facing right, no text in sprites, "no reference to known games or films".
- knowledge/lessons.md: weapon names too close to a well-known game had to be renamed (A1X log).
- Chipstorm `src/data/` characters: each of the 8 characters has an own start weapon and stat.
- Aschenmond `docs/ROSTER.md`: roster with role per enemy and hero.

## Rules

1. **Silhouette test:** fill the sprite with one color at real phone size (about 24 to 48 px on
   screen). Figures and enemy families must still differ. Fix the shape, not the color.
2. **One accent:** one bright accent color per character (crystal, LED, eye); the rest of the body
   stays in the muted palette (textures-art.md). Enemy accents differ from the hero's.
3. **Size classes:** small 12 to 16, medium 20 to 24, large 32, boss 64 to 96 px. Class tells
   threat; keep the table in `docs/STYLE-BIBLE.md`.
4. **Facing and layout:** face right, feet at the bottom with 1 px margin, outline last, light from
   the top left (same as the style bible).
5. **Own names:** every name of a character, weapon, enemy or place is checked against games and
   films before use (web search; record the check in `docs/DECISIONS.md`). The owner decides names
   of the game, the studio and main characters (CORE.md, legal-rights.md).
6. **Role in play:** each playable character has its own start weapon, one stat bias and a
   growing bonus; no pure re-skins. Enemies have one readable behaviour each (chase, shoot, swarm).
7. **Personality in motion:** idle bob and one signature effect (trail, spark) instead of extra art.

## Checklist

- [ ] Silhouette test passed for hero and the three most common enemies.
- [ ] Name search done and noted.
- [ ] Role written in the data file, not only in the story.
