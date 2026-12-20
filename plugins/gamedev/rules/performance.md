# Performance

> **Kurz (Deutsch):** Ziel sind 60 Bilder pro Sekunde auf einem mittleren Handy.

Status: outline; full text follows in a later session (docs/FAHRPLAN.md).

## Rules

- Fixed time step 1/60 s; typed arrays in pools; no allocation in the loop; spatial grid for collisions (Chipstorm README).
- Stress mode with hundreds of enemies; debug overlay (F3) with frame time and object counts.
- Without GPU in the container: measure logic time; one-hour soak test for leaks.
