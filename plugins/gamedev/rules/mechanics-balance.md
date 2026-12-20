# Mechanics and balance

> **Kurz (Deutsch):** Erst die Kernschleife, dann Inhalte. Werte werden mit einer Simulation
> geprüft, nicht geschätzt: Ein Bot spielt viele Läufe, und feste Zielwerte sagen, ob das Spiel
> stimmt. Gefühl bleibt deine Sache, Zahlen prüft die Simulation.

## Evidence

- Chipstorm: `scripts/sim.ts` (run `npm run sim -- --runs 8 --out docs/BALANCE.md`) with two bot
  profiles, `first` (unskilled) and `good`; targets in the header of `docs/BALANCE.md`.
- aschenmond: `docs/BALANCE.md` simulation showed boss HP far too low; it was raised 5 to 7 times
  (knowledge/lessons.md, section Technical).
- project-byte-ninja: `docs/DECISIONS.md` Q1 (game and simulation build runs with the same code,
  otherwise the simulation measures another game) and Q3 (measurable targets, bot completes the
  campaign in at least 75 % of runs, no weapon beyond +-35 % of the median).
- project-byte-ninja `docs/DECISIONS.md` T10, T11: fixed logic step of 1/60 s, one pure bot drives
  simulation, trailer and title demo.

## Rules

1. **Core loop first:** one complete loop (start, play, lose or win, reward, again) is fun on the
   phone before any content breadth (rules/scope-finishing.md, rule 1).
2. **Write targets before tuning**, as numbers in `docs/BALANCE.md`. Chipstorm: first run 8 to 12
   minutes, a good build survives 30 minutes, no weapon dominates.
3. **Headless logic:** logic runs without Phaser or DOM at a fixed step, so the simulation, tests
   and bot use the very code the player plays (Chipstorm `src/core`, bot in `src/core/bot.ts`).
4. **Simulation script** `npm run sim -- --runs 8 --out docs/BALANCE.md`: seeded runs per
   character, profile and stage; writes tables of time, wins and damage share per weapon.
5. **Two bot profiles:** `first` (low skill, no shop, no relics, start unlocks only) and `good`
   (high skill, mid upgrades, all weapons). The first run must feel fair, the good run must be
   able to win. Add a hard-mode run if the game has one.
6. **No dominating weapon:** flag any weapon far above the median damage share or survival time;
   tune the weapon, not the target.
7. **Run the simulation after every change to combat, loot or economy values**, and commit the
   regenerated `docs/BALANCE.md`. Never raise a number by feel alone.
8. **Bot limits are known:** note what the bot cannot do (stealth, dodging patterns) next to the
   result; ratings in those areas are biased and need a human check.
9. **Fix what the simulation exposes** with a unit test each (byte-ninja Q6: timers counted
   down wrongly, target flicker, wave counter reset).
10. **Design questions with precedents:** use the `gamegene:game-design-consult` skill when its
    server is reachable (rules/learning-from-others.md); otherwise say it was not available.
11. Final fun is judged by the owner on the phone; the simulation only guards against broken
    numbers.
