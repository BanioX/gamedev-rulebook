# Toolbox: which tool does what

> **Kurz (Deutsch):** Jedes Werkzeug hat genau eine Aufgabe. Claude baut, die anderen KIs
> geben eine zweite Meinung oder recherchieren. Der Gaming-PC ist der stärkste Hebel: echte
> Grafikkarte, Android-Builds, Trailer. Das iPhone ist das Testgerät. Neue Werkzeuge kommen nur
> dazu, wenn sie ein aktuelles Problem lösen. Weniger ist mehr.

The owner's current tools (December 2026). Update this file when a tool is added or dropped.

## Availability

The iPhone is always there (about 90 % of the owner's messages). The gaming PC and the laptop are
not on all the time: ask at session start and when a task needs them (rules/CORE.md, device check).
Claude may request any new tool or a computer folder when a task needs it.

## The owner as supporter

The owner wants to help: sign up for a service, install an app on the PC, approve a request,
switch a device on, paste a link or a screenshot, test on the phone. When a tool would make a
task faster or better, ask the owner in one line: what, why, cost, what the owner has to do
(click by click). Never ask for passwords or keys in the chat; use the secure credential form.

## Roles

| Tool | Role | Not for |
|---|---|---|
| Claude (Claude Code, cloud sessions) | The one builder: code, tests, docs, previews, trailers, rulebook | - |
| ChatGPT | Second opinion on a plan or a design; concept sketches and mood boards for marketing | Game code; in-game art (rules/textures-art.md) |
| Google Gemini (with NotebookLM) | Deep research with sources; NotebookLM turns postmortems or talks into audio summaries for the owner | Game code |
| GitHub | Code, pull requests, CI, issues as task board | - |
| Cloudflare Workers | Preview links per change, public web builds | - |
| OpenCode | Backup builder when Claude limits are reached; not in parallel with Claude on the same repository | Daily work |
| Hermes Agent | Parked (overlaps with Claude Code skills and memory) | - |
| Gaming PC (RTX 3080, Windows) | Real GPU measurements, Android builds, Electron and Steam tests, trailer capture at 60 FPS, Blender and local image models if ever needed; connect it to cloud sessions with Remote Control | - |
| Laptop (Windows on ARM) | Chat and reviews on the go; ARM test device for Windows builds | Builds |
| iPhone 14 Pro Max | Main playtest device: preview links, PWA on the home screen, FPS overlay in the pause menu | - |

## Rules

1. One builder per repository at a time (Claude). A second agent only reviews, or takes over when
   Claude is unavailable, on its own branch.
2. Second opinion: for big decisions (engine, monetization, pivot), ask ChatGPT or Gemini the
   same question with the same context and compare. Claude summarizes the differences.
3. AI images from ChatGPT or Gemini are only for concept and marketing drafts, recorded in
   `docs/RIGHTS.md`; in-game art stays code-made.
4. The gaming PC is attached to a cloud session only when a task needs it (GPU numbers, Android
   build, trailer); the session asks for the folder, the owner approves on the PC.
5. Every playtest on the iPhone ends with one line of impression from the owner; Claude turns it
   into a task.

## Recommended additions (free first)

- **itch.io account** (free): first public home for web builds.
- **Codemagic** (500 free macOS minutes per month for individuals, per its pricing docs): iOS
  builds without a Mac, later, together with the Apple Developer Program.
- **GitHub Education** (only if the owner is a student): more Actions minutes per month.
- **Android Studio on the gaming PC** (free): Android builds and device tests.
- **Google Play developer account** (25 USD once): the first store, when the first game is ready.
  Cost decision of the owner.
- On the radar, not now: OBS and DaVinci Resolve (our trailer pipeline is code), Blender MCP
  (only if a game goes 3D).

## Other AI tools (chatbots, coding extensions)

There are many more (other chatbots, AI companions, coding extensions for editors). We already
have three AI subscriptions; another chatbot adds no new ability. Coding extensions live inside
a code editor, and the owner does not use one. Default verdict: ignore, unless `/einschaetzen`
shows a concrete gain for a current task.

## Store order

Web (itch.io, then web portals) -> Android -> iOS -> Steam. Cheapest and fastest first; each step
proves interest before the next fee.
