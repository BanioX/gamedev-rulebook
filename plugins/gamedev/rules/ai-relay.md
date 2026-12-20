# AI relay: the owner's other AIs as a team

> **Kurz (Deutsch):** Du hast fast unbegrenzt andere KIs (ChatGPT, Gemini, Kimi, DeepSeek,
> Meta und mehr). Sie werden dein Team: Eine sammelt Ideen, eine zweite bewertet sie kritisch,
> eine dritte fasst das Wichtigste kurz zusammen. Das Ergebnis bringst du mir als «Paket».
> Claude schreibt dir die fertigen Prompts zum Kopieren. Claude spart so sein Kontingent fürs Bauen.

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

## Chat apps and multi-agent bots

Setups where agents answer in WhatsApp or Telegram add accounts, servers and security risk. The
owner already reaches Claude from the iPhone app. Not now (radar: rejected, overlap).
