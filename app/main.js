// DealLedger Noir — boot and hash routing.
// Routes: "#/" the board (query in the hash drives the filters),
// "#/deal/<id>" one deal's detail page, "#/showdowns" the comparison view.
// The list route reads its preset from the hash query, e.g.
// "#/?q=headphones&store=Amazon&min=50&sort=discount", and the controls
// always mirror whatever the hash says, so a shared link shows the
// same board it was copied from.

import { DEALS, STORES, CATS, CHECK_DAY, dealId } from "./deals.js";
import { applyFilters, SORTS } from "./filters.js";
import { listHTML, railHTML, categoryRailsHTML, showdownsHTML, detailHTML } from "./views.js";

const root = document.getElementById("app");

function readHash() {
  const raw = location.hash || "#/";
  const [pathPart, queryPart] = raw.slice(1).split("?");
  const params = new URLSearchParams(queryPart || "");
  return {
    path: pathPart || "/",
    state: {
      q: params.get("q") || "",
      cat: params.get("cat") || "All",
      store: params.get("store") || "All",
      min: Number(params.get("min") || 0),
      sort: params.get("sort") || "discount"
    }
  };
}

function writeHash(state) {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.cat && state.cat !== "All") p.set("cat", state.cat);
  if (state.store && state.store !== "All") p.set("store", state.store);
  if (state.min) p.set("min", String(state.min));
  if (state.sort && state.sort !== "discount") p.set("sort", state.sort);
  const qs = p.toString();
  location.hash = "#/" + (qs ? "?" + qs : "");
}

function controlsHTML(state) {
  const catOpts = ["All", ...CATS].map((c) => `<option value="${c}"${c === state.cat ? " selected" : ""}>${c}</option>`).join("");
  const storeOpts = ["All", ...STORES].map((s) => `<option value="${s}"${s === state.store ? " selected" : ""}>${s}</option>`).join("");
  const sortOpts = SORTS.map((s) => `<option value="${s.id}"${s.id === state.sort ? " selected" : ""}>${s.label}</option>`).join("");
  const minOpts = [0, 30, 40, 50, 60].map((m) => `<option value="${m}"${m === state.min ? " selected" : ""}>${m === 0 ? "Any discount" : m + "% off or more"}</option>`).join("");
  return `<div class="controls" role="search">
    <input id="q" type="search" placeholder="Search deals — try “headphones”, “TV”, “Ninja”…" value="${state.q.replace(/"/g, "&quot;")}" aria-label="Search deals">
    <select id="cat" aria-label="Category">${catOpts}</select>
    <select id="store" aria-label="Store">${storeOpts}</select>
    <select id="min" aria-label="Minimum discount">${minOpts}</select>
    <select id="sort" aria-label="Sort by">${sortOpts}</select>
    <a class="btn-showdowns" href="#/showdowns">Showdowns (${16}) →</a>
  </div>`;
}

function render() {
  const { path, state } = readHash();
  document.title = "DealLedger Noir — Black Friday deals, checked";
  if (path.startsWith("/deal/")) {
    const id = decodeURIComponent(path.slice(6));
    const deal = DEALS.find((d) => dealId(d) === id);
    root.innerHTML = deal ? detailHTML(deal) : `<p class="empty">That deal isn’t on the board. <a href="#/">Back to all deals</a></p>`;
    window.scrollTo(0, 0);
    return;
  }
  if (path === "/showdowns") {
    root.innerHTML = `<p class="detail-back"><a href="#/">← Back to all deals</a></p>` + showdownsHTML();
    window.scrollTo(0, 0);
    return;
  }
  const filtered = applyFilters(DEALS, state);
  // The hero rail and category rails are the unfiltered front door: once
  // the shopper searches or filters, the matching deals take the whole page.
  const plain = !state.q && state.cat === "All" && state.store === "All" && !state.min;
  root.innerHTML = (plain ? railHTML() : "") + controlsHTML(state) + listHTML(filtered, DEALS.length) + (plain ? categoryRailsHTML() : "");
  bindControls(state);
}

function bindControls(state) {
  const q = document.getElementById("q");
  const cat = document.getElementById("cat");
  const store = document.getElementById("store");
  const min = document.getElementById("min");
  const sort = document.getElementById("sort");
  let timer = null;
  q.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => writeHash({ ...state, q: q.value }), 250);
  });
  const onChange = () => writeHash({ q: q.value, cat: cat.value, store: store.value, min: Number(min.value), sort: sort.value });
  cat.addEventListener("change", onChange);
  store.addEventListener("change", onChange);
  min.addEventListener("change", onChange);
  sort.addEventListener("change", onChange);
}

document.getElementById("checked-line").textContent = `All ${DEALS.length} prices checked ${CHECK_DAY} · 8 stores · 16 products compared across stores`;
window.addEventListener("hashchange", render);
render();
