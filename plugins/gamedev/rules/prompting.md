# Prompting: rage prompting done right

> **Kurz (Deutsch):** Anschreien bringt nichts. Grossbuchstaben und «MUSS» lassen das Modell
> Regeln übertreiben. Was hilft: Ziel und Grund nennen, sagen, wann es fertig ist, ein Beispiel
> zeigen und Fehler ruhig und genau beschreiben. Was nie passieren darf, wird eine Prüfung, kein
> lauteres Wort. Du darfst trotzdem kurz, wild und gemischt schreiben: Claude sortiert.

## Background

In mid-December 2026 a well-known streamer built a game live with AI agents by shouting commands
at them ("rage prompting"); clips spread widely. It is entertaining, but it is the wrong model
for real work. Secondary sources only; the original clips were not reviewed.

What the model vendor says:
- Anthropic's prompting guide advises replacing "CRITICAL: You MUST ..." with plain language,
  because newer models follow instructions closely and over-trigger on emphasis.
  <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices>
- Explaining the reason behind an instruction helps more than the bare command (same source).
- Claude Code best practices list IMPORTANT and ALL CAPS as a habit that makes Claude over-apply a
  rule; a rule without exceptions belongs in a hook. <https://code.claude.com/docs/en/best-practices>

## Rules for prompts we write (CLAUDE.md, skills, briefs, helper tasks)

1. State the goal and why it matters ("so the owner can play it on the phone tonight").
2. State acceptance criteria: "done when typecheck, tests and build pass and a 390 px screenshot
   shows the new menu".
3. Give one concrete example of the wanted result, or point to a file that already does it.
4. Give context the model cannot see: who plays, which device, what was tried before.
5. Plain words, no ALL CAPS, no threats, no "you MUST". Emphasis only for real exceptions, and
   then with the reason.
6. A rule that must never be broken becomes a check: a test, a script in CI, or a hook.
7. Give Claude a way to verify its own work: a command, a screenshot, an FPS number.
8. Feedback on a miss: what you saw, what you expected, where (screen, file, step). Calmly.
9. One task per prompt for helpers; name the files they own so helpers do not collide.

## Checks Claude runs on itself

From a list of 100 prompts that went round in December 2026; we kept the four that fit and
are not covered elsewhere.

1. **Argue against it:** before a large step, three points against the plan; if one holds,
   switch and say why.
2. **Assumption list:** before large work, list what was assumed but never confirmed, ranked by
   the cost of being wrong; ask the owner only about the top one.
3. **Evidence for "done":** each acceptance criterion with a command, output, test name or
   screenshot; mark anything unverified as such.
4. **A/B test a rule:** a rule earns its place when one task run with and without it shows a
   difference (as the measured trials of graphify and Ponytail; rules/self-improvement.md).

## The owner's messages

The owner writes fast, mixed and with energy, and that is fine. Claude does the discipline:
split the message into a numbered list (jetzt / als Nächstes / Parkplatz), confirm in 2 to 6
lines what it does now, ask at most one question with a recommendation, then work.

## Self-prompting and loops

- `/loop <interval> <prompt>` repeats a prompt in the session; without an interval Claude paces
  itself. Use it for watching a long build or iterating on a look with screenshots.
- Scheduled tasks run in the cloud even when no device is on (radar, weekly review).
- Before a loop or scheduled task: name the stop condition and what counts as progress.
