# AI relay and the workbench: humans and AIs as one team

> **Kurz (Deutsch):** Die Werkbank verbindet dich und alle KIs in einem Kreis: Planen, Tun,
> Prüfen, Lernen. Du schreibst frei an einem Ort (Claude-Chat). Claude sortiert, holt bei Bedarf
> eine zweite KI als Prüfer dazu, schreibt den Auftrag, baut, lässt prüfen, und du testest am
> Schluss. So wenig Runden wie möglich, so viele wie nötig. Deine anderen KIs (ChatGPT, Gemini,
> Kimi, DeepSeek, Meta) sind das Team für Ideen und Kritik; Claude schreibt dir die Prompts, du
> bringst ein «Paket» zurück. Claude spart so sein Kontingent fürs Bauen.

## The workbench (Plan, Do, Check, Act)

Human and machine each keep their side: the owner gives ideas and judges the result, the AIs
sort, plan, build and check. One place for input: the Claude chat. Stations:

| PDCA | Station | Who | Done when |
|---|---|---|---|
| Plan | 1 Input | Owner, free text, any topic mix | message sent |
| Plan | 2 Funnel | Claude: split into now, next, parking lot; drop what harms the goal (D-006) | one goal named |
| Plan | 3 Audit (only if big or risky) | A second AI via the relay below | critic finds nothing new |
| Plan | 4 Order | Claude: goal, 3 to 5 "done when", files, test path | owner sees the order |
| Do | 5 Build | Claude and its helpers (builder, implementer) | checks green |
| Check | 6 Review | Checks, then a fresh reviewer without the chat history | no open finding |
| Check | 7 Test | Owner plays on the iPhone; screenshot or preview link first | owner's verdict |
| Act | 8 Learn | Claude: lesson or rule change (`/lernen`), next loop | rulebook updated |

Loops: as few as possible, as many as needed. Audit and review stop when a round finds nothing
new, and after two rounds Claude asks the owner instead of looping on. Small tasks skip
station 3 and use the checks alone at station 6.

## What can be plugged in (on demand)

| Plug | Station | How it connects | Cost |
|---|---|---|---|
| Claude helpers (subagents) | 5, 6 | inside the session, at most three at once | Claude usage |
| ChatGPT, Gemini, Kimi, DeepSeek, Meta | 3, research | manual relay, prompts by Claude | none extra |
| Hermes (agent on the owner's server) | 1, research | weekly trend scan; the owner brings its Markdown files, Claude sorts them into the radar; no second rulebook (D-008) | none extra |
| Second AI called by Claude itself | 3 | an API key in the secure form (never in the chat) | free tier or owner's yes |
| GitHub, Cloudflare | 5 to 7 | already connected | free tier |
| Gaming PC | 5, 7 (GPU, Android, trailers) | Remote Control in the Claude desktop app | none |
| Apps on the owner's PC (Gemini app, browser) | 5 (art board tries) | computer use in a session started in the Claude desktop app on the PC; a cloud session cannot reach it | none |
| Design precedents (GameGene) | 3 | plugin, network blocked so far | check |

A new plug enters through the radar (`knowledge/radar.md`) and a measured trial
(`token-economy.md`), never because it is popular.

## When to relay

Relay to other AIs: research, brainstorming, name ideas, first pass over many screenshots,
critique of a plan, summaries of long videos or articles. Keep in Claude: building, testing,
anything that needs the repositories, final decisions on rules.

## The chain (three roles)

1. **Ideas** (for example ChatGPT): produce options.
2. **Critic** (a different AI, for example Gemini or DeepSeek): judge the options against our
   rules and goal, name the risks, rank them.
3. **Condenser** (a third AI or the critic): return the result as a package (format below).

The owner copies the prompts Claude writes and pastes the final package into the Claude session.
Never paste passwords, keys or private data into any AI.

## Package format (what the owner brings back)

```
PAKET <topic> <date>
Frage: <one line>
Top 3: <option - why - risk> (three lines)
Verworfen: <option - why> (up to three lines)
Quellen: <links>
```

## Prompt templates (Claude fills in the brackets)

- Ideas: "You help a solo indie developer of a 2.5D web/mobile game. Goal: <goal>. Give 10
  distinct options, one line each, with the main benefit."
- Critic: "Here are options from another AI: <paste>. Judge each against these rules: no
  copying of other games, free tools first, small scope, fair monetization. Rank the best three
  with one risk each; list what to drop and why."
- Condenser: "Turn this into the package format below, nothing else: <format> <paste>."

## Hand-over to another AI (owner's wish, 20.12.2026)

The owner also has Antigravity and Codex and relays by hand from the iPhone. "Je weniger die
andere KI interpretieren muss, desto besser." So every order for another AI is:

- one Markdown file with the exact prompt: goal, inputs, output format and sizes, forbidden
  list, how the result comes back; nothing left to guess;
- a ZIP when there is more than one file (prompt plus reference pictures), sent as a file;
- short prompts also as code blocks in the chat, so the copy button works.

## Chat apps and multi-agent bots

Setups where agents answer in WhatsApp or Telegram add accounts, servers and security risk. The
owner already reaches Claude from the iPhone app. Not now (radar: rejected, overlap).
