# Prompt template for the art board

Claude copies this file to `art/board/PROMPTS.md` of the game, fills every `<...>` and writes
the owner's part in German. The owner copies, never edits. English prompts for the image model.

## Steps for the owner (German, copy into PROMPTS.md)

1. Gemini-App öffnen, neuer Chat, unten «Bild erstellen» antippen.
2. Modell oben: «Nano Banana 3» (sonst das neueste Bildmodell). Bei ChatGPT: neuer Chat,
   «Bild erstellen».
3. Bei Figuren das Bild `<vorlage>.png` anhängen, bei Effekten keines.
4. Den Prompt aus dem grauen Kasten ganz kopieren und senden.
5. Bild antippen, «Herunterladen», als PNG behalten (nicht als Bildschirmfoto). Breites Format
   ist richtig: alle Figuren in einer Reihe.
6. Alle Bilder an Claude schicken, dazu «Figur A oder B, Effekt A oder B».

## Repair sentences (same chat, send as is)

| What went wrong | Send this |
|---|---|
| Text, numbers or a grid in the picture | `Same picture again, but with no text, no numbers, no grid lines and no frames.` |
| Wrong number of figures | `Same picture again, with exactly <n> figures in one row and wide empty space between them.` |
| Background not flat green | `Same picture again on a flat pure green #00FF00 background, no gradient, no shadow.` |
| Blurry, not pixel art | `Same picture again as clean pixel art with sharp square pixels, no anti-aliasing, no blur.` |
| A view is missing or twice | `Same picture again; the views in order must be: front, down-right, right, up-right, back.` |
| Figures touch or overlap | `Same picture again with the figures further apart; no part may touch another figure.` |

## Figure, try A faithful (attach `<vorlage>.png`)

```
Pixel art character sheet for a top-down action game. Use the attached picture as the exact character: <one sentence: what it is, head, body, colours, one detail>. Keep its shapes, proportions and colours.
Draw the same character 5 times in one horizontal row, all the same size, feet on the same line, with wide empty space between them: 1 front view facing the viewer, 2 facing down-right, 3 side view facing right, 4 facing up-right, 5 back view facing away.
Camera from above at about 45 degrees.
Style: clean pixel art, <32> x <32> pixels per figure, enlarged with sharp square pixels, 1 pixel dark outline, light from the top left, <palette words>, one glowing <accent> accent. No anti-aliasing, no blur, no shadow on the ground.
Background: flat pure green #00FF00 everywhere. No text, no numbers, no labels, no grid lines, no frames.
```

## Figure, try B bolder

Same as A; the first paragraph says "Use the attached picture as the base character ... and make
it bolder: <two changes>".

## Effect (no picture)

```
Pixel art sprite sheet of <effect> for a top-down action game.
6 frames in one horizontal row, all the same size, centred on the same point, with wide empty space between the frames: 1 <stage>, 2 <stage>, 3 <stage>, 4 <stage>, 5 <stage>, 6 <stage>.
Style: clean pixel art, <48> x <48> pixels per frame, enlarged with sharp square pixels. No anti-aliasing, no blur, no glow haze. Colours only: <list>.
Background: pure black #000000 everywhere. No text, no numbers, no labels, no grid lines, no frames.
```

Never name other games, their characters or living artists in a prompt.
