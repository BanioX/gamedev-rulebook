---
name: playtest
description: Play the game in the browser, take screenshots of menus and play, measure frame time and write a short playtest report for the owner. Use after visible changes to HUD, menus, renderer, levels or characters, and before every release.
---

If the game has its own `playtest` skill or script, use that; this is the general version.

1. Build and start the preview in the background (the game's `CLAUDE.md` names the commands
   and the port). Use the pre-installed Chromium.
2. With Playwright: open the game, pass the title screen, play about 60 seconds (bot or URL
   switch such as `?bot` if the game has one, else simple inputs). Screenshots at 390 x 844,
   844 x 390 and 1280 x 800 into the scratchpad. Collect console errors.
3. Measure frame time of the logic (no GPU in the cloud; FPS there is pessimistic,
   rules/performance.md). Note the 95th percentile.
4. Look at every screenshot: overlapping or cut text, text under 12 px, missing icons, wrong
   language, unclear goal, touch targets under 44 px.
5. Report in German, at most 10 lines: first minute (goal clear? controls clear?), what works,
   pain points with severity (hoch, mittel, niedrig), errors, frame time, top 3 fixes sorted
   into design, balance, bugs, polish. Send the 3 best pictures.

Done when the run has no console errors, frame time fits the budget and every picture is checked.
