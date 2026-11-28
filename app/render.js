// Rendering for Friday Finder: turns a filtered deal list into cards.
// All money formatting lives here, so a price is never typed twice.
import { discountPct, saveAmount, VERDICT_LABEL, CHECKED_LABEL } from "./deals.js";

const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });

function pctClass(pct) {
  if (pct >= 50) return "";
  if (pct >= 30) return " mid";
  return " low";
}

export function cardHtml(d) {
  const pct = discountPct(d);
  const hot = pct >= 50 ? " hot" : "";
  return `<article class="card${hot}">
    <div class="card-head">
      <span class="meta">${escapeHtml(d.category)} &middot; ${escapeHtml(d.store)}</span>
      <span class="pct${pctClass(pct)}">&minus;${pct}%</span>
    </div>
    <h2>${escapeHtml(d.name)}</h2>
    <div class="prices">
      <span class="now">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="save">Save ${money(saveAmount(d))}</span>
    </div>
    <span class="verdict ${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>
    <p class="evidence">${escapeHtml(d.evidence)}</p>
    <p class="proof">Checked <b>${CHECKED_LABEL}</b> &middot; Source: ${escapeHtml(d.source)}</p>
    <div class="card-foot">
      <span class="store-tag">at ${escapeHtml(d.store)}</span>
      <a class="shop" href="${escapeAttr(d.url)}" target="_blank" rel="noopener">See it at the store &rarr;</a>
    </div>
  </article>`;
}

export function renderBoard(el, list) {
  el.innerHTML = list.map(cardHtml).join("");
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
export function escapeAttr(s) {
  return escapeHtml(s).replace(/"/g, "&quot;");
}
