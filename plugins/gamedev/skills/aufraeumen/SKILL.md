---
name: aufraeumen
description: Clean the current diff of typical AI filler, in code and in texts, without changing behavior. Use before a commit with many changes, or when the owner says "aufräumen", "unslop" or "deslop".
---

Do not change behavior, except for a clear bug (say so).

## Code (`git diff`)

- Remove comments that only repeat what the line does or do not fit the file's style.
- Remove defensive checks and `try/catch` on trusted paths.
- No `any` and no casts that only hide a type error.
- Flatten deep nesting with early `return`.
- Numbers and content belong in the data files, not in the game loop.

## Texts (UI, docs, commit messages)

- German with "du", short active sentences, no sharp s.
- No filler phrases, no "nicht nur ... sondern auch", no triples out of habit.
- Numbers instead of vague words ("+15 %" instead of "deutlich mehr").
- No dashes as sentence marks, no decorative emojis, no bold labels that repeat the line.
- One term per thing, as in the game's glossary.

At the end run the gate command, then 1 to 3 sentences on what changed.
