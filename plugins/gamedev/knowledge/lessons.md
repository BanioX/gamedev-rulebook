# Lessons from our own projects

> **Kurz (Deutsch):** Fehler, die wir schon einmal gemacht haben, mit Beleg und der Regel, die
> daraus wurde. Neue Lehren kommen zuerst in die Inbox, die wöchentliche Auswertung sortiert sie ein.

Format: **Lesson** - evidence - rule it produced.

## Process

- **Night sessions with ten stacked changes overflow the context.** A session ran from 03:00 to
  noon and had to be summarized (private project, decision D-036). - rules/working-rules.md:
  one goal per session, `/sitzung-ende`, recommend a new session when long.
- **Chains of pull requests plus squash merge conflict.** Nine stacked pull requests had to be
  re-checked, about 40 minutes each (private project, D-056). - rules/working-rules.md.
- **Free CI minutes ran out in four days.** Browser tests took about 25 minutes per pull request
  (private project, D-050). - rules/costs.md: path filters, full tests once.
- **Flaky tests on slow runners led to raised timeouts and one merge without green CI.** -
  rules/testing-qa.md: make slow tests faster before raising limits.
- **A general "do everything" consent was not accepted by the session safety layer; merging
  needs a concrete yes that names the change** (private project, D-012 replaced by D-013). -
  rules/working-rules.md.
- **Two agents built the same rulebook in parallel without knowing of each other** (Hermes
  locally, Claude on GitHub, December 2026; docs/DECISIONS.md D-008). - rules/ai-relay.md: one
  source per topic; other agents deliver files, Claude sorts them in.

## Scope

- **Many games started, none shipped to a store yet** (all repositories, December 2026). -
  rules/scope-finishing.md: one game in focus, ship ladder.
- **A whole genre pivot threw away about ten commits of an homage feature and needed three save
  migrations** (A1X `docs/log.md`, 2026-12-09). - rules/scope-finishing.md: pivot gate;
  rules/legal-rights.md: no homage builds.
- **A project was closed and restarted from scratch** (private project, status of 2026-11-01). -
  same rules.

## Technical

- **Cloudflare previews need `preview_urls` / a `previews` block; it was forgotten twice**
  (private project D-015, A1X commit 17ecdc6). - rules/deploy.md.
- **The cloud container has no GPU: SwiftShader gives 10 to 14 FPS and a full-screen sky took
  50 ms per frame** (aschenmond DECISIONS, private project). - rules/performance.md: measure
  logic time; paint static layers once.
- **Renaming a game leaves old identifiers in code** (A1X -> Space Explorer X, Aschenmond ->
  Moonsworn). Acceptable: keep the old short code as an internal id and document it in CLAUDE.md.
- **Balance simulation found boss HP far too low (raised 5 to 7 times)** (aschenmond
  `docs/BALANCE.md`). - rules/mechanics-balance.md: simulate, do not guess.

## Names and rights

- **Weapon names were too close to a well-known game and had to be renamed** (A1X log). -
  rules/character-design.md: check names before use.

## What worked (keep doing)

- Logic separated from rendering with an event ring buffer; the same logic runs headless for
  simulation and tests (Chipstorm, see knowledge/reference-chipstorm.md).
- Wiki and design document generated from data and checked in CI (A1X, aschenmond, Chipstorm).
- Trailer recorded frame by frame from the real game, in two languages (Chipstorm).
- One rule source (`AGENTS.md`) with short pointers from other tool files (private project).
- Grilling rounds for open decisions with one recommendation per question (A1X skill `befragen`).

- **One master sheet keeps a figure consistent, and timing carries the motion, not many
  drawings.** About 5 key poses per move, each sheet made with the master sheet as reference
  (streamer clip shared by the owner, December 2026; image model not stated). - skills/brett:
  order of work; rules/animation.md: rules 2, 10 and 11.
- **Icons, menus and figures must come from one mould, and an owner without design terms
  cannot order a style by name** (a project of the owner, December 2026). - skills/brett:
  style ladder before production.

## Inbox

New lessons from game sessions land here; the weekly review sorts them into the sections above.

- **Sessions kept open for days hit the weekly limit** (one game session stopped at the weekly
  limit after days in the same chat, 2026-12-20). - rules/token-economy.md; `sitzung-ende` now
  says the old session can be archived.
- **Design research from a cloud session read search snippets only.** No original page could
  be opened and the design database did not connect, so no maker's statement was read in the
  original (three research helpers, 2026-12-20). - rules/learning-from-others.md, rule 5:
  label how each precedent was read; `agents/researcher.md` reports it per source.

## Art

- **Averaging an AI picture down to a fixed size makes it soft.** Bit cut to 32 px lost the face
  and the owner saw it at once; sampling the picture's own pixel grid (35 x 58) kept it sharp
  (Chipstorm commit `4ed1d34`). - skills/brett: `--native` by default.
- **A colour picker without limits turns teal into green.** The mix of a dark screen and teal
  light was nearest to a palette green (gamedev-rulebook F6). - skills/brett: `--use`.
