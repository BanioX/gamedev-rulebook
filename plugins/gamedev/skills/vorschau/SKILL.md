---
name: vorschau
description: Build or refresh the preview link the owner plays on the phone, with all finished changes, and send the link and three pictures. Use for "/vorschau" or when the owner wants to try the latest state.
---

Rules: rules/deploy.md.

1. Find the preview of the game in its `CLAUDE.md` (Cloudflare preview per branch, a fixed
   preview link of `main`, or an artifact). Prefer one stable link the owner can bookmark.
2. Run the gate command; only a green state goes out.
3. Bump the service worker cache version if the game has one, else installed apps keep the
   old version.
4. Deploy or push, then verify: a check run "success", or the published file list. If the
   container cannot open the link (workers.dev is blocked here), say so and verify with the
   local build instead.
5. Send the owner the link, three pictures (390 x 844, 844 x 390, desktop) and at most 5 lines
   of what is new. Never call it live before it was verified.
