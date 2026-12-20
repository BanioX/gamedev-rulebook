---
name: veroeffentlichen
description: Publish a new test version of a game for the owner and invited testers (artifact, Cloudflare worker or another place the game names). Use when the owner wants a new version to play or says "veröffentlichen" or "hochladen". Public releases and stores need the owner's yes first.
---

Rules: rules/deploy.md and rules/release-checklist.md.

1. Where to: the game's `CLAUDE.md` names the target (artifact id, worker name). A new public
   place (store, itch.io, public website, social media) is the owner's decision: ask first
   with one recommendation and stop.
2. Bump the cache version of the service worker, else installed apps show the old version.
3. Run the gate command; continue only when green.
4. Publish:
   - Artifact: `get_artifact` and `list_files` for the current version and old file names,
     then `publish_files` with all files of `dist/` except `*.map`, old asset names in `remove`.
   - Cloudflare worker: the game's deploy command.
5. Verify: file list again, or the deployed version string. Then commit and push.
6. Tell the owner in German: link, version, 3 points of what is new.

Done when the new version is verified live and no old assets are served.
