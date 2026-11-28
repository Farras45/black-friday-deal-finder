// Filtering and sorting for Friday Finder: pure functions over the deal
// list, so the page and the tests agree on what "best deals first" means.
import { discountPct } from "./deals.js";

export function applyFilters(deals, opts) {
  const q = (opts.query || "").trim().toLowerCase();
  const cat = opts.category || "All";
  const store = opts.store || "All";
  const minPct = Number(opts.minDiscount || 0);
  const verdict = opts.verdict || "All";
  let out = deals.filter((d) => {
    if (cat !== "All" && d.category !== cat) return false;
    if (store !== "All" && d.store !== store) return false;
    if (verdict !== "All" && d.verdict !== verdict) return false;
    if (discountPct(d) < minPct) return false;
    if (q) {
      const hay = `${d.name} ${d.store} ${d.category} ${d.evidence}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (opts.sort === "price-low") out = [...out].sort((a, b) => a.price - b.price);
  else if (opts.sort === "price-high") out = [...out].sort((a, b) => b.price - a.price);
  else if (opts.sort === "savings") out = [...out].sort((a, b) => (b.was - b.price) - (a.was - a.price));
  else out = [...out].sort((a, b) => discountPct(b) - discountPct(a) || a.price - b.price);
  return out;
}

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}
