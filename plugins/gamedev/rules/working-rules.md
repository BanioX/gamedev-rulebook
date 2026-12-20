# Working rules: an owner who does not code, Claude who builds

> **Kurz (Deutsch):** Du entscheidest, Claude baut und prüft. Pro Sitzung ein Ziel, am Anfang
> steht, wann es fertig ist, am Ende eine Zusammenfassung und höchstens eine Frage. Du bekommst
> immer etwas zum Anschauen oder Spielen. Übernommen wird mit einem klaren Ja von dir.

## Roles

- **Owner:** vision, taste, decisions on money, names, publishing; plays and gives impressions.
- **Claude (lead session):** plans, builds, tests, documents, keeps the rulebook current.
- **Helpers (subagents):** one task, own files, fixed model profile (rules/skills-agents.md).

## Session rhythm

1. Start with `/weiter` (reads `docs/STATUS.md` and `docs/FAHRPLAN.md`, picks the task).
2. Answer in 2 to 6 lines: task, 3 to 5 acceptance criteria, helpers.
3. Work in small visible steps; send a picture or short video after each visible step.
4. Unit tests and one browser size while iterating; full checks once before the pull request.
5. End with `/sitzung-ende`: status, one next step, lesson to the rulebook, summary
   ("Was habe ich heute gemacht?" in 3 to 5 plain points), at most one question.

## Git and pull requests

- One task = one branch = one pull request. Never push to `main` directly.
- Avoid chains of pull requests that build on each other; with squash merge they conflict
  (lesson studio D-056). If unavoidable, at most two.
- Small pull requests (aim under 400 changed lines without generated files).
- Pull request text: a short German summary for the owner first, then English details.
- Merging a game repository needs the owner's concrete yes in the chat ("Übernimm").
  Rulebook repository: see `docs/DECISIONS.md` D-001 there.
- Commit messages in English, Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).

## Documents every game repository keeps (template: templates/new-game)

`docs/STATUS.md` (read first, write last), `docs/FAHRPLAN.md` (numbered tasks F1, F2 ...),
`docs/DECISIONS.md` (numbered, dated, with reason and what it replaces), `docs/IDEAS.md`
(parking lot, with date and author), `docs/STYLE-BIBLE.md`, `docs/RIGHTS.md` (origin and
license of every asset), `docs/COSTS.md`, `docs/DESIGN.md` (generated from data).

## Language

- Code, identifiers, comments, commits, technical docs: English.
- Everything the owner reads to decide: German. Product UI: German and English from day one.

## Limits of the cloud container

No GPU (Chromium renders with SwiftShader, so FPS numbers are pessimistic: measure logic time),
no Xcode, no store accounts, network through an allowlist. Say early and plainly when a limit
slows the work, and what would be faster.
