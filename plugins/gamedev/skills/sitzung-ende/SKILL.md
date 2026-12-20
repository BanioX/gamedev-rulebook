---
name: sitzung-ende
description: Close a work session cleanly - status, roadmap, decisions, one lesson for the rulebook, one German summary. Use when the goal is reached, the session got long, or the owner says "Schluss" or "Feierabend".
---

1. Update `docs/STATUS.md` (state, open points, exactly one next step) and the status column
   in `docs/FAHRPLAN.md`.
2. Ideas into `docs/IDEAS.md` (date, "Idee von: Besitzer" or "Idee von: Claude"), decisions
   into `docs/DECISIONS.md` (number, date, reason, what it replaces).
3. Run the `lernen` skill.
4. Run the repository's gate, then commit and push the session branch.
5. Answer in German, at most 8 lines: "Was habe ich heute gemacht?" in 3 to 5 plain points,
   the preview link, and the exact sentence for the next session:
   "Geh ins Repo <owner/repo> und mach /weiter F<n>."
6. Say that this session can now be archived: the work lives in the repository, not in the chat.
   Days in one session cost the most tokens (rules/token-economy.md).
