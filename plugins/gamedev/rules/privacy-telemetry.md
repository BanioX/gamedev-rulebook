# Privacy

> **Kurz (Deutsch):** Kein Tracking. Höchstens Zahlen auf dem Gerät des Spielers oder
> freiwilliges Feedback. Nichts geht ohne Not an Dritte, und ohne dein Ja wird nichts
> eingebaut, das Daten sammelt.

## Evidence

- Studio and rigel `AGENTS.md`, house rules: privacy is a product feature, no tracking, no
  analytics or ad SDKs, no advertising IDs, no accounts, nothing sent to third parties, game
  works fully offline; no personal data and no secrets in the repository.
- Chipstorm `src/platform/storage.ts`: save only in `localStorage` or Capacitor Preferences,
  export and import by the player; no external network calls in `src` (only its own atlas fetch).
- Studio `docs/DECISIONS.md` D-046: the friends preview uses a signed expiring link, no accounts.
- Store policies (Apple App Privacy labels, Google Play Data safety form) require a declaration
  of any data collected; collecting none is the simplest answer.

## Rules

1. **No analytics, crash-report or ad SDKs, no advertising IDs, no third-party scripts or fonts**
   (self-host everything). CSP allows only the game's own origin where the host permits.
2. **No accounts** unless a feature cannot work without one; that is the owner's decision
   (CORE.md) and needs a decision entry and a privacy text first.
3. **Local statistics are fine:** play time, best run, codex. They stay in the save and the
   player can export or delete them (rules/save-updates.md).
4. **Feedback only by choice:** a button "send feedback" opens the player's own mail or a
   form; the player sees what is sent. No hidden pings, no automatic error upload.
5. **Playtest data:** ask friends in person or by form; keep no names in the repository, use
   invented names in examples (Max Muster, Erika Beispiel).
6. **Secrets and personal data** never in the repository or in logs; tokens only in the
   environment or the CI secret store.
7. **Children:** no ads, no chat, no purchases that pressure; if a store marks the game for
   children, check the extra rules before release.
8. **Store forms:** answer "no data collected" truthfully; if a later feature collects data,
   update the policy, the forms and the in-game text before it ships; the owner decides
   (rules/legal-rights.md, rules/release-checklist.md).
