# Monetization

> **Kurz (Deutsch):** Faires Geld: kein Pay-to-Win, keine bezahlten Lootboxen, keine
> Spielwährung für Geld. Bezahlt oder gratis wird früh entschieden, bevor viele Inhalte
> entstehen. Preise und Bezahlmodell entscheidest du.

## Evidence

- A1X `CLAUDE.md` (section purchases) and `docs/MONETARISIERUNG.md`: six written rules, a
  product catalog as data (`src/store.ts`), ownership reported by the platform (`src/platform.ts`).
- rigel `AGENTS.md` (house rules, fair play): no ads, no loot boxes, no energy timers, no
  punishment for missed days, no "come back" notifications.
- knowledge/postmortems.md, pattern 6: switching to free-to-play late hurt downloads.
- A1X `docs/MONETARISIERUNG.md`: the draft EU Digital Fairness Act (November 2026) targets paid
  loot boxes, pay-to-win for minors and paid in-game currency. Check the current text.
- Steam rules as summarized in A1X `docs/RELEASE.md`: no ads in the game, purchases through the
  Steam wallet, no season passes for content that does not exist yet. Check current terms.

## Rules

1. **Nothing purchasable makes the player stronger.** Upgrades, workshop and modules are earned
   by playing; purchases are cosmetic or extra content (DLC).
2. **No currency for real money.** Soft currencies come only from play.
3. **No paid random boxes, no energy or wait timers, no forced ads.**
4. **No season pass for content that does not exist yet.** Sell finished content only.
5. **Decide the model before content production:** premium, free demo plus one-time unlock, or
   free. Write the decision with reason in `docs/DECISIONS.md`; the owner decides. Do not
   switch the model late (postmortem 6).
6. **Ownership comes from the platform, never from the save file.** The platform reports
   entitlements at each start; systems ask `has('id')`, not the platform (A1X `src/store.ts`).
   Otherwise a changed save would grant purchases.
7. **Product catalog as data:** id, what it grants, platform ids, `live: false` until a store
   handles real purchases.
8. **Web build without a seller** sells nothing; sales need a store or a merchant account,
   which costs time and sometimes money (rules/costs.md): the owner decides.
9. **Check consumer-protection rules** (draft EU Digital Fairness Act, store policies) before
   each release; show the real price clearly, no dark patterns.
10. **Prices, discounts, taxes, and whether to sell as a person or a company** are the owner's
    decisions (rules/legal-rights.md). Claude lists options with a default.
