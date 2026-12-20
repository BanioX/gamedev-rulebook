# Token economy

> **Kurz (Deutsch):** Dein Kontingent ist oft schon am Mittwoch leer. Der grösste Hebel sind
> kurze Sitzungen: Jede Nachricht liest den ganzen Verlauf mit, lange Sitzungen werden also
> immer teurer. Dazu kommt: Recherche, Ideen und Bewertungen machen deine anderen KIs, Claude
> baut nur. Bilder kosten viel, darum höchstens zehn pro Nachricht. Modell der Sitzung: Opus
> für Werkstatt, Planung und schwere Fehler, Sonnet für klare Aufträge, Haiku für Kleinkram,
> Fable nur, wenn Opus scheitert. Kleines gibt Claude an günstigere Helfer ab. Modelle kommen
> und gehen laufend: Namen gelten mit Datum, ein neues Modell muss erst den festen Test bestehen.

## Where the tokens go (biggest first)

1. **Long sessions.** Every turn re-reads the whole conversation. A session that grows to many
   hours costs many times more per message than a fresh one. One goal per session, then
   `/sitzung-ende` and a new session (rules/working-rules.md).
2. **Parallel helpers.** Every helper loads its own context. Default one, at most three.
3. **Images and videos.** A screenshot costs about as much as a page of text. Batches of at most
   ten; let another AI do the first pass on large collections (rules/ai-relay.md).
4. **Research and brainstorming in Claude.** Web research reads many pages. Do it in the
   owner's other AIs and bring back only the result.
5. **Scheduled tasks.** Each run is a full session. Keep them short; skip a run when there is
   nothing to do.
6. **Reading whole files and logs.** Read sections, use search, keep command output short.

## Which model for a session (owner's question, 20.12.2026)

The owner picks the model when starting a session (the model picker in the app, `/model` in a
running Claude Code session). Claude says which one fits when it recommends a new session.

| Model | When | Usage |
|---|---|---|
| Opus | building the workflow, planning, hard bugs, judging art; the default | high |
| Sonnet | clear orders after a plan: one feature, tests, translations | medium |
| Haiku | small edits: status, an idea, typos | low |
| Fable | only when Opus fails at the same task twice | highest |

- In an Opus session the owner switches nothing: Claude hands small work to the helpers with
  their fixed models (rules/skills-agents.md).
- When the owner says the plan's limit is near, Claude hands more to Sonnet and Haiku helpers
  and keeps only judgement and integration itself.
- Pictures come from image models, not from Claude: which one for what is in the skill `brett`
  ("Which image model").

## Models change all the time (owner, 20.12.2026)

Claude, Gemini, ChatGPT and the image models get new versions every few weeks. So:

- The tables name roles first (strongest, middle, smallest; sharpest image model). A model
  name is a snapshot with its date, never a rule by itself.
- A new model the owner or the radar names goes into `knowledge/radar.md` as `new`, with the
  date and who named it. Nothing switches on a name alone.
- Switch only after the fixed test: the same task, old and new model side by side. For image
  models the test is prompt A of the art board with the same reference picture (skill `brett`,
  "Fixed test"), like the well-known clip that shows how fast video models improve. For Claude
  models: the same three tasks of the measured trial above.
- Once a month (or when the owner names a new model), check the tables of this file and of
  `brett` against the radar and update the dates.
- Build for a much stronger successor (owner: "wenn morgen AGI kommt"): the lasting value is
  the owner's decisions, plans, style bibles, tests and game data in plain files; tools and
  models are plugs. Any new model, however strong, takes over through the same files and passes
  the same fixed tests first.

## Rules

- At the start of a session, read only what the task needs (STATUS sections, one rule file).
- Say early when a session gets long and recommend a new one with the exact start sentence.
- Do not paste large outputs back to the owner; summarize.
- Use the smallest helper model that can do the job (rules/skills-agents.md).
- Codebase maps such as graphify only after a measured trial: same three questions in one game
  repository with and without the map, tokens and answer quality compared. Claims on social
  media are not a measurement. Result 2026-12-20 (Chipstorm): graphify saved 12 % tokens and
  half the search steps on orientation questions; use it on demand (below), not installed.
- graphify on demand: for orientation in a large repository, `pip install graphifyy`, then
  `graphify update .` in a scratch worktree (local, no AI cost, seconds), then `graphify query`.
  No hook, no CLAUDE.md section, never commit `graphify-out/`.
