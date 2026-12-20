---
name: weiter
description: Start of a work session in a game repository - read status and roadmap, pick the numbered task (for example "/weiter F3") and carry on. Use when the owner says "weiter", "mach weiter", "mach bei F... weiter" or opens a new session.
---

1. Read `docs/STATUS.md` (only "In Arbeit", "Für den Besitzer zu tun", "Nächster Schritt") and
   `docs/FAHRPLAN.md`. If the repository has neither, offer to create them from
   `${CLAUDE_PLUGIN_ROOT}/templates/new-game/docs/` and stop until the owner agrees.
2. Pick the task: the number the owner named, else the first task marked "bereit".
3. Read the topic rules for the task from `${CLAUDE_PLUGIN_ROOT}/rules/` (for example
   `effects.md` for a juice task) and the matching lines of `knowledge/lessons.md`.
4. Answer in German, at most 6 lines: which task, done when (3 to 5 points), which helpers.
5. Work in small visible steps; send a picture or short video after each visible step.
6. At the end run `/sitzung-ende`.
