---
name: inspiration
description: Judge inspiration the owner uploads - screenshots, videos, links from TikTok, Instagram, YouTube, X, Reddit - like a curated mood board, keep the useful idea or technique and drop the rest. Use when the owner sends pictures or links "als Inspiration", "gefällt mir", "schau mal", or wants a mood board.
---

The owner collects a lot and cannot judge what is useful. You curate. Less is more.

1. Batch size: at most ten pictures per message (tokens, rules/token-economy.md). For larger
   collections, give the owner the first-pass prompt from rules/ai-relay.md for another AI and
   ask only for the top ten.
2. Per item, one line each:
   - **Was:** what it shows, plainly.
   - **Kern:** the transferable idea or technique (not the look of that game).
   - **Passt zu:** the focus game, a rule, or nothing.
   - **Urteil:** `übernehmen` (technique we adopt), `beobachten` (later), `verwerfen` (with reason).
3. Ask one question about taste when it helps ("Was gefällt dir daran: die Farben, das Licht,
   die Perspektive?"). Record answers in `knowledge/taste.md`.
4. Store: techniques with `übernehmen` or `beobachten` go to `knowledge/inspiration.md` (text
   only, credit the source, no copied images, nothing copied from other games). The pictures
   themselves belong in the owner's private inspiration repository, never in this public one.
5. Products and tools in the pictures go through `/einschaetzen`.
