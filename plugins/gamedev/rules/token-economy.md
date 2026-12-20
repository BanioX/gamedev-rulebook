# Token economy

> **Kurz (Deutsch):** Dein Kontingent ist oft schon am Mittwoch leer. Der grösste Hebel sind
> kurze Sitzungen: Jede Nachricht liest den ganzen Verlauf mit, lange Sitzungen werden also
> immer teurer. Dazu kommt: Recherche, Ideen und Bewertungen machen deine anderen KIs, Claude
> baut nur. Bilder kosten viel, darum höchstens zehn pro Nachricht.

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
