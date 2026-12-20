# Harness and efficiency

> **Kurz (Deutsch):** So arbeitet Claude schnell und ohne Leerlauf: kurze Regeldateien, harte
> Regeln als automatische Prüfung, Helfer für unabhängige Arbeit, Kurzbefehle für wiederkehrende
> Abläufe und geplante Aufgaben für alles, was regelmässig laufen soll.

Sources: <https://code.claude.com/docs/en/best-practices>, <https://code.claude.com/docs/en/plugin-marketplaces>.

## Instruction files

- `CLAUDE.md` of a game: under 200 lines, only what Claude cannot see in the code (commands,
  gates, traps, where things live). Generic rules come from this plugin, not copied in.
- Use `@path` imports for long references; path-scoped rules in `.claude/rules/` with `paths:`.
- One rule source per repository (`AGENTS.md`, with `CLAUDE.md` pointing to it) when several AI
  tools work there.
- Prune: when a line is never needed or contradicts another, remove it (log in knowledge/retired.md).

## Enforcement

- Prompts are requests; hooks and CI are guarantees. Every non-negotiable in rules/CORE.md
  should have a check in the game repository (types, tests, build, wiki in sync, i18n strict,
  repository checks for emojis and file size).
- Keep hooks few and fast; a slow Stop hook costs every turn.

## Skills, helpers, plugins

- Repeated procedures become skills (`/weiter`, `/sitzung-ende`, `/playtest`, `/trailer`).
  Skills that must only run on request: `disable-model-invocation: true`.
- Helpers (subagents) for independent work in parallel; each owns its files and its branch.
  At most three at once by default (usage limits); up to six only for a large planned push.
- Shared skills, helpers, hooks and rules live in this plugin; game repositories enable it in
  `.claude/settings.json` (`extraKnownMarketplaces` and `enabledPlugins`).

## Loops and scheduled tasks

- `/loop` for in-session repetition (watch CI, iterate on a look). Name the stop condition.
- Scheduled tasks for recurring work in fresh cloud sessions (rulebook radar, weekly review).
  First runs are watched; each run reports in German in a few lines.

## Context economy

- Read only the sections you need (`STATUS.md` parts, not whole archives).
- Delegate broad searches to an explore helper and keep only its conclusion.
- Generated files (wiki, DESIGN.md) are not read for understanding; read the data tables.
- Codebase maps (for example graphify, a knowledge graph over code and docs) are on the radar;
  adopt only when a measurement in a real game repository shows saved time.

## Speed in the cloud container

- No GPU: measure logic time per frame and object counts; render FPS only as a rough signal.
- Record trailers frame by frame with a fixed time step (reference: Chipstorm `scripts/trailer`).
- Previews through Cloudflare Workers; a single-file worker bundle when asset upload is blocked
  (reference: `scripts/cf-embed.mjs`).
