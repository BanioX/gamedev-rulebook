# AGENTS.md: working on the gamedev rulebook

This repository is the shared, project-neutral brain for all game repositories of one solo
indie developer (the owner). It is a Claude Code plugin marketplace: the plugin `gamedev` in
`plugins/gamedev/` brings rules, skills, helpers and knowledge into every game session.

## Layout

| Path | Content |
|---|---|
| `.claude-plugin/marketplace.json` | Marketplace with the plugin `gamedev` |
| `plugins/gamedev/rules/` | One topic per file, English, a German box "Kurz (Deutsch)" on top; `CORE.md` is loaded at every session start by a hook |
| `plugins/gamedev/skills/` | Skills (`/weiter`, `/sitzung-ende`, `/lotse`, `/einschaetzen`, `/lernen`, ...) |
| `plugins/gamedev/agents/` | Helper profiles with fixed models (builder, artist, checker, researcher, fact-checker, docs-keeper) |
| `plugins/gamedev/knowledge/` | Lessons with evidence, postmortems, radar of new tools, reference game, retired rules |
| `plugins/gamedev/templates/` | Templates for new games |
| `docs/` | German docs of this repository: status, roadmap, decisions |
| `tools/checks/run.mjs` | Repository checks (CI) |

## Rules

- Rules in English, short and concrete; every rule file starts with the German box.
- Keep `rules/CORE.md` under 100 lines and every other file under 200; split instead.
- German texts without the sharp s (write "ss"); no emojis anywhere.
- This repository is public: no personal data (refer to "the owner"), no secrets, no unpublished
  plans. Games only by their public repository name.
- Every rule needs a reason or evidence; lessons need a source (commit, decision, file, link).
- Less is more: adding a rule should remove or merge another where possible.
- Bump `version` in `plugins/gamedev/.claude-plugin/plugin.json` and in the marketplace entry:
  patch for text, minor for new skills or rules.
- Gate before every commit: `node tools/checks/run.mjs` and `claude plugin validate .` if the CLI is there.
- Merging: decision D-001 in `docs/DECISIONS.md`.
- How the rulebook improves itself: `plugins/gamedev/rules/self-improvement.md`, skill `regelbuch-pflege`.
- Answers to the owner in German with "du".
