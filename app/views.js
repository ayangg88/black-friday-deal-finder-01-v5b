// DealLedger Noir — rendering. Turns deals into HTML strings; main.js
// owns the DOM and the hash. Every card carries the full facts: product,
// store, sale price, usual price, discount %, dollars saved, verdict,
// check time, and a store link. Nothing is rendered half-empty.

import { DEALS, CHECK_DAY, VERDICT_WHY, storeLink, dealId, pctOff, dollarsSaved } from "./deals.js";
import { topTen, showdowns, countByVerdict } from "./filters.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
export function money(n) { return "$" + n.toLocaleString("en-US"); }
function verdictClass(v) { return "v-" + v.toLowerCase().replace(/ /g, "-"); }

// One deal card. Verdict first, then the big discount numeral, then price.
export function cardHTML(d) {
  const pct = pctOff(d);
  return `<article class="card">
    <div class="card-top"><span class="badge ${verdictClass(d.verdict)}">${esc(d.verdict)}</span><span class="card-cat">${esc(d.cat)}</span></div>
    <h3 class="card-title"><a href="#/deal/${dealId(d)}">${esc(d.title)}</a></h3>
    <p class="card-store">${esc(d.store)}</p>
    <div class="card-deal"><span class="pct">−${pct}%</span><span class="prices"><span class="sale">${money(d.sale)}</span><span class="was">was ${money(d.was)}</span></span></div>
    <p class="card-save">You save ${money(dollarsSaved(d))} · checked ${esc(d.at)} WIB, ${esc(CHECK_DAY)}</p>
    <div class="card-actions"><a class="btn-shop" href="${esc(storeLink(d))}" target="_blank" rel="noopener">Shop at ${esc(d.store)} →</a><a class="btn-detail" href="#/deal/${dealId(d)}">Why this verdict?</a></div>
  </article>`;
}

// Hero rail: the ten best verified deals, ranked, one strip across the top.
export function railHTML() {
  const top = topTen(DEALS);
  const items = top.map((d, i) => `<a class="rail-item" href="#/deal/${dealId(d)}">
      <span class="rail-rank">#${i + 1}</span>
      <span class="rail-pct">−${pctOff(d)}%</span>
      <span class="rail-title">${esc(d.title)}</span>
      <span class="rail-price">${money(d.sale)} <s>${money(d.was)}</s></span>
      <span class="rail-store">${esc(d.store)} · ${esc(d.verdict)}</span>
    </a>`).join("");
  return `<section class="rail" aria-label="Top 10 verified deals">
    <h2>Top 10 verified deals <span class="rail-note">ranked by real discount, checked ${esc(CHECK_DAY)}</span></h2>
    <div class="rail-row">${items}</div>
  </section>`;
}

// Category rails: one compact strip per category, best deal first.
export function categoryRailsHTML() {
  const cats = [...new Set(DEALS.map((d) => d.cat))];
  return cats.map((cat) => {
    const rows = DEALS.filter((d) => d.cat === cat).slice().sort((a, b) => pctOff(b) - pctOff(a)).slice(0, 6);
    const items = rows.map((d) => `<a class="mini" href="#/deal/${dealId(d)}"><span class="mini-pct">−${pctOff(d)}%</span><span class="mini-title">${esc(d.title)}</span><span class="mini-price">${money(d.sale)} <s>${money(d.was)}</s> · ${esc(d.store)}</span></a>`).join("");
    return `<section class="catrail"><h3>${esc(cat)} <a class="catrail-more" href="#/?cat=${encodeURIComponent(cat)}&sort=discount">See all →</a></h3><div class="catrail-row">${items}</div></section>`;
  }).join("");
}

export function listHTML(deals, total) {
  const counts = countByVerdict(DEALS);
  const head = `<p class="results-line"><strong>${deals.length}</strong> of ${total} checked deals · ${counts["NEW LOW"]} new lows · ${counts["STRONG"]} strong · ${counts["GOOD"]} good · ${counts["WAIT"]} wait · ${counts["FAKE SALE"]} fake sale</p>`;
  if (!deals.length) {
    return head + `<p class="empty">No deals match that search. Try a wider word — “TV”, “headphones”, “Ninja” — or clear a filter.</p>`;
  }
  return head + `<div class="grid">${deals.map(cardHTML).join("")}</div>`;
}

export function showdownsHTML() {
  const list = showdowns(DEALS);
  const blocks = list.map((s) => {
    const max = Math.max(...s.rows.map((r) => r.sale));
    const bars = s.rows.map((r) => {
      const w = Math.max(8, Math.round((r.sale / max) * 100));
      const best = r === s.best ? " best" : "";
      return `<div class="bar-row${best}"><span class="bar-store">${esc(r.store)}</span><span class="bar-track"><span class="bar-fill" style="width:${w}%"></span></span><span class="bar-price">${money(r.sale)}</span><span class="bar-verdict">${esc(r.verdict)}</span><a class="bar-link" href="${esc(storeLink(r))}" target="_blank" rel="noopener">Shop →</a></div>`;
    }).join("");
    return `<article class="showdown"><div class="showdown-head"><h3><a href="#/deal/${dealId(s.best)}">${esc(s.title)}</a></h3><span class="showdown-spread">Best price beats the worst by ${money(s.spread)}</span></div><p class="showdown-cat">${esc(s.cat)} · ${s.rows.length} stores · checked ${esc(CHECK_DAY)}</p>${bars}</article>`;
  }).join("");
  return `<section class="showdowns"><h2>Showdowns — same product, every store, side by side</h2>
    <p class="showdowns-intro">16 products are sold at more than one store. The bar is the sale price: shorter bar, cheaper store. The cheapest row is marked BEST.</p>
    ${blocks}</section>`;
}

// Detail page for one deal, with verdict evidence and the cross-store
// comparison when another store sells the same product.
export function detailHTML(d) {
  const pct = pctOff(d);
  const siblings = DEALS.filter((x) => x.key === d.key && dealId(x) !== dealId(d));
  const compare = siblings.length ? (() => {
    const max = Math.max(d.sale, ...siblings.map((x) => x.sale));
    const rows = [d, ...siblings].slice().sort((a, b) => a.sale - b.sale).map((r) => {
      const w = Math.max(8, Math.round((r.sale / max) * 100));
      const tag = r.sale === Math.min(d.sale, ...siblings.map((x) => x.sale)) ? " <span class='bar-best-tag'>CHEAPEST</span>" : "";
      return `<div class="bar-row"><span class="bar-store">${esc(r.store)}</span><span class="bar-track"><span class="bar-fill" style="width:${w}%"></span></span><span class="bar-price">${money(r.sale)}</span><span class="bar-verdict">${esc(r.verdict)}</span><a class="bar-link" href="${esc(storeLink(r))}" target="_blank" rel="noopener">Shop →</a>${tag}</div>`;
    }).join("");
    return `<section class="detail-compare"><h2>Same product at other stores</h2>${rows}<p class="detail-note">All prices checked ${esc(CHECK_DAY)}. The cheapest store wins — the rest are shown so you can see the gap, not guess it.</p></section>`;
  })() : `<p class="detail-note">Only one store on this board carries this product at a checked Black Friday price.</p>`;
  return `<article class="detail">
    <p class="detail-back"><a href="#/">← Back to all deals</a> · <a href="#/showdowns">Showdowns</a></p>
    <span class="badge big ${verdictClass(d.verdict)}">${esc(d.verdict)}</span>
    <h1>${esc(d.title)}</h1>
    <p class="detail-store">${esc(d.store)} · ${esc(d.cat)}</p>
    <div class="detail-prices"><span class="detail-pct">−${pct}%</span><span class="detail-sale">${money(d.sale)}</span><span class="detail-was">usual ${money(d.was)}</span></div>
    <p class="detail-save">You save ${money(dollarsSaved(d))} off the usual price.</p>
    <section class="detail-verdict"><h2>Is it really a deal?</h2><p><strong>${esc(d.verdict)}.</strong> ${esc(VERDICT_WHY[d.verdict])}</p>
    <p class="detail-evidence">Evidence: sale ${money(d.sale)} against a usual price of ${money(d.was)} — a ${pct}% cut, ${money(dollarsSaved(d))} off. Price read from ${esc(d.via)} and checked at ${esc(d.at)} WIB on ${esc(CHECK_DAY)}.</p></section>
    <a class="btn-shop big" href="${esc(storeLink(d))}" target="_blank" rel="noopener">Shop at ${esc(d.store)} →</a>
    <p class="detail-meta">Checked ${esc(d.at)} WIB, ${esc(CHECK_DAY)} · Source: ${esc(d.via)} · Store link goes to ${esc(d.store)}’s own search for this exact product. Prices move fast on Black Friday — confirm at checkout.</p>
    ${compare}
  </article>`;
}
