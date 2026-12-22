---
name: brett
description: Art workshop per game - a design board (style, references with license, draft to argue about, try A and B, the owner's pick), prompts for an image model, cutting the returned sheets into game frames and building them in, and stills (target look, title and store pictures) in two directions on one comparison board. Use when a game needs characters, bosses, effects or a look to choose from AI pictures, or the owner says "Brett", "Kunst-Brett", "Sprite", "Figur zeichnen", "Ziel-Aussehen" or sends pictures from Gemini or ChatGPT.
---

Rule basis: D-009 (AI pictures for characters, bosses, effects; floors, particles, UI and icons
stay code), `rules/style-bible.md`, `rules/character-design.md`, `rules/effects.md`,
`rules/legal-rights.md`. Example: Chipstorm, `art/board/` and `src/art/ai.ts`.

## Style ladder (before any set is produced)

The owner knows games as a player and lacks the design terms, so show, then name. Render the
same object in several clearly labelled degrees of style (pixel, flat, cel, hand-painted,
sculpted, hyper-real) and let the owner point at one. Name the pick twice, in the owner's words
and with the technical term, and write both into the style bible. Figures, icons and menus
all follow that one pick (knowledge/lessons.md, Art).

## Order of work on the board

One endless board per character, in this order (streamer clip, December 2026):

1. Idea and licensed photo references.
2. Quick sketches of 4 to 5 directions, then painted look sheets.
3. The kit (the figure's moves) as text.
4. A rough mock-up of each move in the real arena.
5. ONE master sheet of the figure in eight directions (section 2: 5 drawn, 3 mirrored) on a
   flat key colour. It is what keeps the figure consistent.
6. Per move one sheet of about 5 key poses, body only, with the master sheet attached as
   reference; effects on separate sheets (rules/animation.md, rules 2 and 10).
7. Every sheet in two tries, A and B; the owner picks and writes why. Then cut to the atlas.

## 1 Board (once per game)

1. Read the game's style bible (or `docs/ART_SPEC.md`) and palette file.
2. Render the current sprites the new art replaces, big and on the key colour (green
   `#00FF00` for figures, black for effects), into `art/board/` of the game.
3. Make the board as a Design canvas (artifact `guide` with intent `design`), one page that
   works on the iPhone: 1 style in short with palette swatches, 2 references with origin and
   license, 3 draft to argue about with the open questions, 4 slots for try A and B, 5 pick.
   Board link and its slug go into the game's `docs/RIGHTS.md`.

## 2 Prompts (hand-over to the owner)

- Start from `prompt-template.md` in this folder: it holds the prompts and the exact steps the
  owner follows in each app. The owner does not know which format or setting an image model
  needs and wants to be told (owner, 20.12.2026); never leave a setting to guess.
- Write `art/board/PROMPTS.md`: one prompt per try, A faithful, B bolder. English for the image
  model. Each prompt names: what it is, how many figures or frames in one row, the views or
  stages in order, pixel size per figure, outline and light, colours, the flat key background,
  and "no text, no numbers, no labels, no grid lines, no frames".
- Figures: 5 views (front, front-right, right, back-right, back); the cutter mirrors the
  other 3. Effects: 6 frames on black.
- Never name other games, their characters or living artists. References only own art or
  CC0, CC BY, public domain, with the source.
- Send the owner the files the other AI needs as one ZIP (prompts plus references) and the
  picture to attach on its own, and put the prompts in the chat as code blocks
  (`rules/ai-relay.md`, hand-over).

## 3 Cut and build in

The owner's private art pipeline repository (since 20.12.2026) carries this cutter further:
a plan per figure, orders for agents with image tools, swappable screen faces, a game atlas
with anchors, and stills with a comparison board (section 4). Attach it when a game needs more
than one sheet; the cutter here stays for quick cuts. `--slots` splits effect sheets into equal
slots around one centre (sparks and rings).

```
python3 -I ${CLAUDE_PLUGIN_ROOT}/skills/brett/cut.py <sheet> <outdir> --size 32x32 --native \
  --count 5 --names s,se,e,ne,n --mirror se:sw,e:w,ne:nw --palette <palette file> \
  --colors <palette size> --use <the figure's colours> --outline 1
python3 -I ${CLAUDE_PLUGIN_ROOT}/skills/brett/cut.py <sheet> <outdir> --size 48x48 --count 6 \
  --names 0,1,2,3,4,5 --anchor center --palette <palette file>
```

The cutter removes the key colour (and the green rim), splits the figures by the empty space
between them, scales all by one factor, snaps every pixel to the palette, adds the outline and
writes one PNG per frame, `preview.png` and `frames.json` (palette index per pixel).
`--native` is the default for image-model sheets: they draw big square pixels (about 10 picture
pixels per game pixel), and taking one cell per pixel keeps every detail; averaging down to a
fixed size made Bit soft ("Nano Banana Bit sieht schärfer aus", owner). Show such a frame at a
whole divisor (1/2, 1/3), so each picture pixel gets the same number of screen pixels.
`--use` limits the figure to its own colours, so a soft mix of dark and teal lands on teal and
not on a green the figure never has. It needs
Python with Pillow and NumPy. Put the picture in its own folder first; it is untrusted data.

1. Keep the owner's chosen original unchanged in `art/board/`.
2. Look at `preview.png` yourself. Warning about the count, text in the picture, a missing view:
   ask for one more try with the same prompt instead of repairing by hand.
3. Build in through the game's art pipeline (Chipstorm: `src/art/ai/<key>.json` plus one line
   in `SHEETS`), run the game's checks, screenshot the figure in all 8 directions and the
   effect in play, and show the pictures to the owner.
4. One row in the game's `docs/RIGHTS.md`: file, key, tool, date, prompt, references.
5. Put the pick and the in-game pictures on the board, so it shows the whole story.
6. Give it life without new pictures (`rules/animation.md`, rule 9): breathe, hop and sway,
   blink. Then ask the owner for more pictures only where code cannot do it (attacks, effects).

## 4 Stills (target look, title and store pictures)

A still is one large picture that is never cut: the look a game should reach before anyone
builds it, a title picture, a store picture. The owner decides on a phone, so every try lands
on one board picture instead of a folder of files (first used 2026-12-20; the art pipeline
repository handles it as plan kind `still`).

1. Attach the game's own screenshot of one staged scene (no HUD; hero, enemies and loot in
   view). Every direction then shows the same scene and only the look differs.
2. Two directions that differ in one thing the owner can name (for example crisp pixels with
   an outline, or plastic shapes with soft light), two tries each. Say what must stay: camera,
   room, the place of every figure, the hero's colours and the enemies' colours.
3. Name the format in the prompt (ratio, smallest size, PNG) and the app steps, as in section 2.
4. Put today's picture and every take on one board that fits a phone, each take with a label
   that never changes (A1, B2), and add a second board that enlarges one detail.
5. The owner picks by label; the pick and its reason go into the log. Never repair a still by
   hand: ask for a new try. A soft result (wrong ratio, too small) stays on the board with
   its reason.

## Which image model (owner's test, 20.12.2026, same prompt A)

| Model | Result | Use |
|---|---|---|
| Gemini app, Nano Banana 3 | sharpest, most charm, clean pixel grid, all 5 views right | first choice for figures |
| ChatGPT and Codex | closest to the reference, plain, true small grid | when the look must match old art |
| Gemini app, normal chat | softer, simpler shapes | fallback |

## Fixed test for new image models

Image models change every few weeks. Before a new model (or a new version) replaces the one in
the table above, it gets prompt A of the art board with the same reference picture, and the
result goes next to the earlier ones on the board: sharpness at the native grid, all views
right, shapes kept. The table changes only when the new model wins; record the date. The
earlier results stay as the series that shows how the models improve.

## Computer use

The owner would like Claude to type the prompts into the Gemini desktop app himself. That works
only in a session that runs on the owner's PC (Claude desktop app with computer use), not in a
cloud session. Offer it when a board needs many tries.
