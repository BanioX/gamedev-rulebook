---
name: uebernehmen
description: Prepare taking over finished changes into main - open the pull requests, wait for green checks, then show the owner one list to approve. Use for "/uebernehmen" or before the end of a session with finished work.
---

Rules: rules/working-rules.md (git and pull requests).

1. List the finished branches. Open missing pull requests: title in English (Conventional
   Commits), text starting with a short German summary, the repository's template filled in.
2. Wait for green checks on each (read check runs, never poll in a loop; subscribe to the pull
   request instead). Fix what is red; never skip or disable a test.
3. Show the owner: 3 to 5 plain points "Was habe ich gemacht?", the preview link, one line per
   pull request (number, one plain sentence).
4. Ask with the exact sentence to copy, for example: "Übernimm PR 12 und 13." Merge only after
   the owner's sentence that names the pull requests, and only with green checks. The
   rulebook repository follows its own decision D-001.
5. After merging: compare `main` with the checked branch, update `docs/STATUS.md`.
