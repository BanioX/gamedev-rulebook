---
name: befragen
description: Settle open decisions with the owner in rounds, one recommendation per question. Use when a feature, a release step or a design question is unclear, or when the owner says "frag mich" or "grill mich".
---

Based on the grilling pattern by Matt Pocock (MIT), adapted.

1. Find facts yourself (repository, docs, web). Ask the owner only for decisions.
2. Order the decisions as a tree: which depends on which.
3. A round holds all questions whose preconditions are settled.
4. Format per question, in German with "du":
   `**F1 Titel.** Frage mit Optionen.` then `Empfehlung: ... Grund: ...`.
   Phrase it so that "ja" accepts the recommendation.
5. After each answer: record decisions in `docs/DECISIONS.md`, compute the next round.
6. Done when no question is open and nothing was silently assumed. Only then build.
