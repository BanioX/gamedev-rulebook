# Skills and helpers

> **Kurz (Deutsch):** Kurzbefehle (Skills) sind feste Abläufe, die du mit `/name` startest.
> Helfer sind zusätzliche Claude-Arbeiter für eine einzelne Aufgabe. Jeder Helfer kostet
> Kontingent, darum meist einer, höchstens drei, und immer das kleinste Modell, das reicht.

## Evidence

- Six helper profiles with fixed models worked in the studio repository (`studio/.claude/agents/`);
  six helpers at once hit the five-hour and the weekly limit (rigel `AGENTS.md`, workflow 10).
- Game-specific skills in A1X (`.claude/skills/playtest`, `balance`, `veroeffentlichen`) made
  recurring work repeatable; the general versions here come from them.
- Every helper loads its own context; parallel helpers are the second biggest token cost
  (rules/token-economy.md).

## Skills of the plugin (`skills/`)

| Skill | When |
|---|---|
| `weiter` | start of a session: status, roadmap, task |
| `sitzung-ende` | end: status, next step, lesson, summary |
| `status`, `lotse`, `einschaetzen` | state of things, what to do today, judge a tool or link |
| `idee`, `befragen` | park an idea; clarify a decision in rounds |
| `lernen`, `regelbuch-pflege` | lessons to the rulebook; keep the rulebook healthy |
| `inspiration` | judge inspiration pictures |
| `playtest`, `balance` | play and look; check values against targets |
| `vorschau`, `uebernehmen`, `veroeffentlichen` | preview link; merge with the owner's yes; publish a test version |
| `aufraeumen` | clean AI filler from a diff |
| `neues-spiel` | new runnable game from the template (model Chipstorm) |

Planned (FAHRPLAN): `postmortem`, `trailer`, `store-seite`.

## Helpers of the plugin (`agents/`)

| Helper | Model | Job |
|---|---|---|
| `builder` | opus | game code across modules, hard bugs, merges |
| `artist` | sonnet | effects, animation, art and sound from code, prompts and cutting of AI sheets (D-009), inside the style bible |
| `checker` | sonnet | gate, browser tests, pictures; changes no code |
| `researcher` | sonnet | web research in German with sources |
| `fact-checker` | sonnet | second check of texts, facts and names |
| `docs-keeper` | haiku | small docs edits on instruction |

## Rules

1. A game repository's own skill or helper with the same name wins; the plugin's version is the
   fallback (plugin skills are called as `gamedev:<name>`).
2. Default one helper; at most three at once. Use none for a handful of tool calls.
3. Pick the smallest model that can do the job; only `builder` uses the strongest.
4. Each helper gets a written brief: goal, files it owns, acceptance criteria, pictures to
   deliver, how to report. No two helpers touch the same files.
5. Only the lead session writes `docs/STATUS.md`, `docs/DECISIONS.md` and `docs/IDEAS.md`.
6. Review every helper result before it goes to the owner: read the diff, look at the pictures.
7. A new skill is worth it when the same steps were done three times; write it in the game
   repository first, move it here when a second game needs it.
