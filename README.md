# DealLedger Noir — Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ayangg88/black-friday-deal-finder-01-v5b/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A dark editorial board of real Black Friday / Cyber Monday deals: 91 checked prices across 8 named stores, each with sale price, usual price, discount, an honest verdict (NEW LOW, STRONG, GOOD, WAIT, or FAKE SALE), check time and source. Verdict-first cards, a Top 10 verified-deals rail, category rails, and a Showdowns view that puts the same product's price at every store side by side as price bars.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8081 — the board, the showdowns, and every deal detail page work from static files. Search, category, store, minimum-discount and sort controls all live in the URL hash, so a filtered board can be shared as a link.

## How the deals were checked

Every price was read from a live store listing or Black Friday roundup on 28 Nov 2026 (times on each card, WIB) and written down exactly as seen — no invented prices, no rounded-up "was" prices. Where the "was" price looked inflated, the verdict says FAKE SALE instead of celebrating the cut.

## Entry

Built for the make.fun bounty [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) — entry: https://make.fun/?ref=ye9vf8mj
