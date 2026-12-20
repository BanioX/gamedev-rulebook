---
name: balance
description: Check combat values, economy, progression and loot of a game against target ranges, with the real numbers from the data files and the game's simulation. Use after changes to weapons, enemies, loot, upgrades or prices, or when the owner asks whether something is too strong, too cheap or too slow.
---

If the game has its own `balance` skill, use that. Rules: rules/mechanics-balance.md.

1. Run the game's simulation if it has one (Chipstorm: `npm run sim -- --runs 8 --out
   docs/BALANCE.md`) and read the targets in `docs/BALANCE.md`.
2. Pick the domains that changed and compute with the real values from the data files:
   - **Combat:** damage per second per weapon at level 1, mid and max; time to kill normal,
     elite and boss enemies early, middle and late. Which weapon dominates? Any state where
     the player cannot die?
   - **Economy:** every source and sink of each currency per run; runs until the next useful
     purchase; what is left to buy when everything is bought.
   - **Progression:** dead zones without anything new, power jumps.
   - **Loot:** expected runs to the first rare drop; rates of one table sum to 100 %.
3. Every value is judged against a target range. No target: write "nicht beurteilt", never a
   green mark.
4. Change nothing without the owner's yes. Proposals as a table: file, old value, new value,
   reason. Accepted changes: rerun the simulation and commit `docs/BALANCE.md`.

Report in German: outlier table, dominant strategies, recommendations by priority.
