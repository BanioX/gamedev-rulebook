# Testing and QA

> **Kurz (Deutsch):** Tests prüfen Logik und Abläufe. Fremde Menschen spielen früh, nicht erst
> nach dem Start. Eine Prüfung wird schneller gemacht, bevor man ihre Grenzen erhöht.
> Bildfehler wie ein Viereck, das um die Figur mitläuft, sind nie «gut genug»: Claude sucht
> sie selbst, bevor der Besitzer spielt, und ein Test fängt sie danach automatisch.

## Evidence

- Chipstorm `tests/unit/` (`damage`, `upgrades`, `save`, `status`, `revive`, `fab`) and
  `tests/e2e/` (`game.spec.ts`, `stress.spec.ts`); `.github/workflows/ci.yml` runs typecheck,
  test, build, `wiki:check`.
- Chipstorm `scripts/sim.ts` and `docs/BALANCE.md`: headless bot simulation with explicit goals.
- Chipstorm `scripts/look.mjs`: screenshots per sector from the running game.
- aschenmond `tests/e2e/` (`boot`, `combat`, `save`) and rigel `AGENTS.md`: use `expect.poll`
  for browser events, freeze the clock before measuring, run the three sizes locally.
- chrome-reaver `docs/DECISIONS.md` E-077 and the owner's playtest of 2026-12-21: a grey square ran with the hero
  (light map sampled in blocks, then a second cause on iPhone), and an x-ray silhouette was
  drawn at twice the size. Enemies had neither; the owner found both, not the checks.
- knowledge/lessons.md: flaky tests on slow runners led to raised timeouts and a merge without
  green CI; CI minutes ran out in four days.

## Rules

1. **Gate:** `typecheck && test && build` before every commit (CORE.md); CI adds the wiki check.
2. **Unit tests for rules:** damage, upgrades, status effects, drops, save migration, i18n keys.
   Logic is testable because it knows no Phaser or DOM.
3. **Browser tests (Playwright):** boot, start a run, level-up, pause, game over, shop, settings
   switches (each visible switch must change the picture), stress mode with memory check.
4. **Test hooks:** `?stress`, `?bot`, `?seed=`, `window.<short>.fast(seconds)`, so tests are
   reproducible; seeded randomness and injected time.
5. **Waiting:** poll for conditions (`expect.poll`), never fixed sleeps; fix slow tests before
   raising timeouts; a red CI is never merged on a hunch.
6. **Balance:** `npm run sim` with written goals after every change to combat or loot values
   (rules/mechanics-balance.md).
7. **Screenshots** per area from the running game (`scripts/look.mjs`) on a phone portrait size
   (390 x 844) and desktop; look at them yourself before the owner does.
8. **Cost control:** one browser size in CI, three sizes locally before the change goes out
   (rules/costs.md).
9. **Outside players early:** a friends link at the vertical slice, 3 to 5 people. Write the
   questions down before they play ("do you start another run?", "where did you get stuck?");
   watch rather than explain; log findings in `docs/STATUS.md` or `docs/IDEAS.md`.
10. **Real device:** FPS, touch feel and sound are checked on the owner's phone, not claimed
    from the container (rules/performance.md).
11. **No render artifacts, ever** (owner, 2026-12-21: "das ist für mich selbstverständlich"):
    no box or seam around a sprite, no halo, no wrongly scaled overlay, no banding from blocky
    sampling, on every quality level. Before the owner sees a build, zoom into the player and
    one enemy at the phone size on each quality level, raise the contrast, and compare the two:
    whatever only the player has is suspect. Keep one browser test per game that fails on a
    straight brightness edge around the player. Mobile Safari (mediump, premultiplied alpha)
    is the usual culprit; test its settings, not only desktop Chromium.
