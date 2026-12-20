# Deployments

> **Kurz (Deutsch):** Jede Änderung bekommt einen Vorschau-Link zum Spielen. Öffentlich wird
> erst nach deinem Ja. Bei jeder neuen Version muss die Cache-Nummer hochgezählt werden,
> sonst sehen Spieler die alte Fassung.

## Evidence

- A1X commit `17ecdc6`: Workers Builds runs `npx wrangler preview`, which fails without a
  `previews` block in `wrangler.jsonc`; an empty block is enough. Forgotten twice
  (knowledge/lessons.md, Technical).
- Chipstorm `scripts/cf-embed.mjs`: packs `dist/` into one worker because the asset upload fails
  behind the proxy; `npm run deploy` in `package.json`.
- Chipstorm `public/sw.js` (`CACHE = 'chipstorm-v7'`) and A1X `docs/UPDATES.md` step 4: the cache
  version change is what makes a device fetch the new build.
- Studio `docs/DECISIONS.md` D-046: friends preview behind a signed link that expires.

## Rules

1. **Preview per change:** every game repo has a Cloudflare Worker with previews on
   (`previews: {}` or `preview_urls` in the wrangler config; check it in the first session).
   Bring the link to the owner in the chat. The sandbox may not open `workers.dev`: check the
   local build with screenshots and let the link comment prove the deploy.
2. **Blocked asset upload:** use the single-file worker bundle (`scripts/cf-embed.mjs`, then
   `wrangler deploy` in `.cf`). Keep each file served from memory to stay in the free CPU limit.
3. **Cache version:** raise `CACHE` in `public/sw.js` on every release. The service worker
   serves from cache first and refreshes in the background; show an "update available" card and
   never reload in the middle of a run (A1X `docs/UPDATES.md`).
4. **Gate first:** deploy only a build that passed typecheck, tests and build (CORE.md).
5. **Ship ladder** (rules/scope-finishing.md): preview, public web build (itch.io via `butler`),
   store page, store release. Web portals (Poki, CrazyGames) later, for reach.
6. **Targets:** Android through Capacitor (no Mac needed); iOS needs macOS (CI runner or cloud
   build); desktop through Electron (`dist:linux`, `dist:win`), output in `release/`, not in git.
7. **Test builds** use their own save key (rules/save-updates.md).
8. **Public release always needs the owner's yes**: stores, itch.io page, portals, social posts,
   and anything that costs money (rules/costs.md). Keep a rollback: the previous version stays
   deployable.
