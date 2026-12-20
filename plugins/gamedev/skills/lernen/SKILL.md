---
name: lernen
description: Turn what this session taught into at most three lessons with evidence and send them to the shared gamedev rulebook. Use at the end of every session (called by sitzung-ende), after a mistake was found, or when the owner says "lern daraus".
---

1. Find at most three lessons of this session. A lesson needs evidence: a commit, a decision
   number, a file, a measurement or a quote of the owner. No evidence, no lesson.
2. For each: one line "lesson - evidence - proposed rule change (file in rules/)".
3. Deliver:
   - If the rulebook repository `BanioX/gamedev-rulebook` can be attached with push access, add
     the lines under "Inbox" in `plugins/gamedev/knowledge/lessons.md` on a branch and open a
     small pull request with a German summary.
   - Otherwise append them to `docs/LESSONS-INBOX.md` in the game repository; the weekly
     rulebook review collects them.
4. Never write personal data, secrets or unpublished plans of the owner into the rulebook (it is
   public). Name games only by their public repository name.
5. Report in one German line what was sent where.
