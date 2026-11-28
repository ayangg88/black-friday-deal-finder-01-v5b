// DealLedger Noir — pure filtering and sorting. No DOM here, so the
// rules can be reasoned about (and tested) on their own.

import { pctOff, dollarsSaved } from "./deals.js";

// Verdict strength, strongest first. Used by the "new lows first" sort.
export const VERDICT_RANK = { "NEW LOW": 0, "STRONG": 1, "GOOD": 2, "WAIT": 3, "FAKE SALE": 4 };

export const SORTS = [
  { id: "discount", label: "Best discount" },
  { id: "saving", label: "Biggest saving ($)" },
  { id: "price", label: "Lowest price" },
  { id: "newlow", label: "New lows first" }
];

// state: { q, cat, store, min, sort } — all strings except min (number).
// q matches product title (case-insensitive, any word). cat/store are exact
// names or "All". min is a minimum discount percentage, 0 = no floor.
export function applyFilters(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  const words = q ? q.split(/\s+/) : [];
  let out = deals.filter((d) => {
    if (state.cat && state.cat !== "All" && d.cat !== state.cat) return false;
    if (state.store && state.store !== "All" && d.store !== state.store) return false;
    if (state.min && pctOff(d) < state.min) return false;
    if (words.length) {
      const hay = (d.title + " " + d.store + " " + d.cat).toLowerCase();
      if (!words.every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  return sortDeals(out, state.sort || "discount");
}

export function sortDeals(deals, sort) {
  const rows = deals.slice();
  if (sort === "saving") rows.sort((a, b) => dollarsSaved(b) - dollarsSaved(a) || pctOff(b) - pctOff(a));
  else if (sort === "price") rows.sort((a, b) => a.sale - b.sale || pctOff(b) - pctOff(a));
  else if (sort === "newlow") rows.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || pctOff(b) - pctOff(a));
  else rows.sort((a, b) => pctOff(b) - pctOff(a) || dollarsSaved(b) - dollarsSaved(a));
  return rows;
}

// The hero rail: the ten best deals, one per product, by discount %.
export function topTen(deals) {
  const bestByKey = new Map();
  for (const d of deals) {
    const cur = bestByKey.get(d.key);
    if (!cur || pctOff(d) > pctOff(cur)) bestByKey.set(d.key, d);
  }
  return sortDeals([...bestByKey.values()], "discount").slice(0, 10);
}

// Showdowns: every product sold at two or more stores, each with its
// store prices side by side, cheapest first.
export function showdowns(deals) {
  const byKey = new Map();
  for (const d of deals) {
    if (!byKey.has(d.key)) byKey.set(d.key, []);
    byKey.get(d.key).push(d);
  }
  const out = [];
  for (const [key, rows] of byKey) {
    if (rows.length < 2) continue;
    const sorted = rows.slice().sort((a, b) => a.sale - b.sale);
    out.push({ key, title: rows[0].title, cat: rows[0].cat, rows: sorted, best: sorted[0], spread: sorted[sorted.length - 1].sale - sorted[0].sale });
  }
  out.sort((a, b) => b.spread - a.spread);
  return out;
}

export function countByVerdict(deals) {
  const c = { "NEW LOW": 0, "STRONG": 0, "GOOD": 0, "WAIT": 0, "FAKE SALE": 0 };
  for (const d of deals) c[d.verdict]++;
  return c;
}
