# Radar: new tools, skills, effects and projects

> **Kurz (Deutsch):** Hier sammelt das tägliche Radar neue Funde aus dem Netz. Sammeln ist nicht
> Übernehmen: Erst die wöchentliche Auswertung probiert die besten aus und baut sie ein.

Status values: `new`, `trial`, `adopted`, `rejected (reason)`.
Columns: date | name and link | license | use for us | status

| Date | Find | License | Use for us | Status |
|---|---|---|---|---|
| 2026-12-20 | graphify, knowledge graph over code and docs <https://github.com/safishamsi/graphify> | check | Faster orientation in large game repositories; adds a CLAUDE.md section and a hook | new |
| 2026-12-20 | GameGene plugin (design precedents from shipped games) | check | Design questions with sourced precedents; server blocked by the container network so far | trial |
| 2026-12-20 | frontend-design plugin (Anthropic) | check | Better menus and HUD | new |
| 2026-12-20 | Claude Code plugin marketplaces <https://code.claude.com/docs/en/plugin-marketplaces> | docs | Share this rulebook to all game repositories | adopted |
| 2026-12-20 | Godot 4 mobile update <https://godotengine.org/article/godot-mobile-update-apr-2026/> | MIT | Alternative engine for 3D or native performance | new |
| 2026-12-20 | Blender MCP (drive Blender from Claude for 3D models and renders) | check | 3D assets or store renders if a game goes 3D; needs Blender in the container | new |
| 2026-12-20 | CLI-Anything (makes command-line interfaces for desktop software so agents can drive it) | check | Headless control of tools like Blender or audio editors | new |
| 2026-12-20 | Matt Pocock skills (grilling, planning skills for Claude Code) | MIT | Our `befragen` skill already follows his grilling pattern; check his newer skills | trial |
| 2026-12-20 | High-star GitHub repositories on game dev and Claude skills (weekly scan) | varies | Source for the radar; stars are a hint, not proof | adopted |
| 2026-12-20 | Further chatbots (for example Grok) and AI companion apps | various | No new ability beside Claude, ChatGPT and Gemini | rejected (overlap) |
| 2026-12-20 | AI coding extensions for editors (for example Copilot, Cline, Cursor) | various | Need a code editor; the owner does not code, Claude builds in the cloud | rejected (no fit) |
| 2026-12-20 | graphify (repeat): measured on Chipstorm, 3 questions, one run each | Apache-2.0 | 76k instead of 86k tokens, 5 instead of 10 steps, 26 instead of 41 s; the run without the map made one wrong claim. Use on demand (rules/token-economy.md) | adopted (on demand) |
| 2026-12-20 | Agent chat bots in WhatsApp or Telegram (multi-agent setups) | various | Owner already reaches Claude from the iPhone app; extra servers and risk | rejected (overlap) |
| 2026-12-20 | Kimi, DeepSeek, Meta AI, ChatGPT, Gemini as relay team | various | Ideas, critique and summaries outside Claude's usage limit (rules/ai-relay.md) | adopted |
| 2026-12-20 | ludo.ai (AI game art generator) | paid | Concept and style exploration only | new |
| 2026-12-20 | Stefan 3D (YouTube creator, owner's role model) | - | Watch for techniques and workflows | new |
| 2026-12-20 | Ponytail, "lazy senior dev" skill: simplicity ladder, review, audit, task-to-PR with review rounds <https://github.com/DietrichGebert/ponytail> | MIT | Fits "less is more": less code and fewer tokens (its own benchmark claims -45 % tokens); its review loop is station 6 of the workbench. Measured on Chipstorm (one settings task, one run each): 122k instead of 117k tokens, 10 instead of 14 changed lines, both correct. No gain; our "less is more" rules and lean code already cover it | rejected (no gain measured) |
| 2026-12-20 | graphify (report by Hermes, not checked by us): on aschenmond 17.7 times fewer tokens for questions about code logic, up to 44.7 times | Apache-2.0 | Gain grows with repository size and question type; on Chipstorm we measured 12 %. Stays "on demand", try the large repositories first | adopted (on demand) |
| 2026-12-20 | Repomix and Gitingest (whole repository as one text file) | check | Hand a whole game repository to a relay AI with a large context (Gemini, Kimi) for an audit, without Claude usage (rules/ai-relay.md); installed by Hermes | new |
| 2026-12-20 | Agent Skills shipped with Phaser 4.3 (report by Hermes, week 51) | check | The template `neues-spiel` uses Phaser 4.3; check whether its skills help Claude with the engine | new |
| 2026-12-20 | More coding agents (Pi, OpenCode, Kilo, Junie Local, Aura; reports by Hermes, week 52) | various | Same work as Claude Code; a second building agent splits the rules | rejected (overlap) |
| 2026-12-20 | Hermes (agent on the owner's server) with a weekly trend scan | - | Delivers its findings as Markdown; Claude sorts them in (D-008) | adopted |
| 2026-12-20 | Claude Code Game Studios (Donchitos): 49 agents, about 75 skills, 15 hooks, web, Godot, Unity, Unreal <https://github.com/Donchitos/Claude-Code-Game-Studios> | MIT | Too big to install for one person with a weekly limit; overlaps our plugin (/start = /lotse, light path = one goal per session). Ideas to try: a hook that answers a whole-file read of a large design doc with its headings; /playtest-report and /balance-check as models for ours | rejected (install), ideas new |
| 2026-12-20 | Prompt list "100 prompts" (social media, December 2026) | - | Four checks taken into rules/prompting.md (argue against it, assumption list, evidence for done, A/B test a rule); the rest is covered or not about games | adopted (4 of 100) |
| 2026-12-20 | cinetic, skill for launch films from code <https://github.com/Leonxlnx/cinetic> | check | Store trailer and launch clip (rules/trailers-store-assets.md); try against the Chipstorm trailer script at the first release | new |
| 2026-12-20 | Jolt Physics for the web (JoltPhysics.js, WebAssembly) <https://github.com/jrouwe/JoltPhysics.js> | MIT | 3D rigid bodies, also in Godot 4; our 2D Phaser games use simple own collision. Only for a 3D game | new |
| 2026-12-20 | Rapier physics (Rust, WebAssembly, 2D and 3D) <https://rapier.rs> | Apache-2.0 | Named the fastest physics for web games in a January 2026 comparison; first pick if a 2D game needs real physics (ropes, stacking) | new |
| 2026-12-20 | GitHub top 10 of 19.12.2026: deepseek-harness, gemini-skills, DeskDive (desktop control), hermes-agent and others | various | Agent harnesses and desktop control overlap Claude Code and computer use; Hermes is already in use (D-008) | rejected (overlap) |
| 2026-12-20 | Video explainer by thehypekevin on a streamer building a Roblox game with an agent swarm (December 2026) | - | Confirms what we already do: each subagent has its own context, a lead checks each part before it goes up (27 designs checked by one agent), three subagent slots per session, a handoff between tools. The streamer's "just work faster and swarm it" is the rage prompting in rules/prompting.md | adopted (already covered) |
| 2026-12-20 | Concept board for a character (sketch variants on a canvas, each with mechanic, risk and public domain references with license) | - | Good form for character design with the owner: three variants side by side, one line of risk each (rules/character-design.md, `/inspiration`) | new |
| 2026-12-20 | Low-poly trick for 2.5D isometric props (beakman.studios): a painted texture on a few flat faces instead of modelled detail | - | Fits the owner's taste for isometric games; keeps phones at 60 FPS (rules/textures-art.md) | new |
| 2026-12-20 | tinyrenderer, software rendering course in 500 lines of C++ <https://github.com/ssloy/tinyrenderer> | free | Learning material on how 3D rendering works; no use for building, the owner does not code | rejected (no fit) |
| 2026-12-20 | Repositories trending on 20.12.2026: clash-verge-rev (proxy client), prism-download-manager, trueforge (agent harness) | various | Not about games, or overlap with Claude Code | rejected (no fit) |
| 2026-12-20 | Seven finance prompts for Claude (income, debt, savings, salary) | - | Personal finance, not game development; for an ordinary Claude chat, not for this rulebook | rejected (off topic) |
| 2026-12-20 | Jev by TypeSafe AI, a closed "decision model" (typed answers with probabilities in 70 to 500 ms, not chat) and Kev, a reported self-hosted Apache-2.0 alternative on Qwen (0.8B to 27B; one source only) | closed / Apache-2.0 | Thinkable for enemy or companion decisions, but our games run offline on phones with no data sent anywhere; a server call or a model of 0.8B and more does not fit. Look again only for a game with AI characters | rejected (no fit now) |
| 2026-12-20 | AI for voices, sounds and pictures (voice generators, Black Forest Labs FLUX and similar), offered by the owner | various | Our sound and art come from code (rules/audio.md). Candidates for spoken trailer lines or concept pictures; before any use the rights of AI output need a rule, which needs the owner's yes (D-001). Claude asks the owner when a game needs it | new (on demand) |
