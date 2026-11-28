// Wiring for Friday Finder: reads the controls, filters the deals,
// renders the board and the stats. No deal data lives in this file.
import { deals, discountPct, CHECKED_LABEL } from "./deals.js";
import { applyFilters, uniqueValues } from "./filters.js";
import { renderBoard } from "./render.js";

const board = document.getElementById("board");
const resultLine = document.getElementById("result-line");
const emptyBox = document.getElementById("empty");
const qInput = document.getElementById("q");
const storeSelect = document.getElementById("store");
const minSelect = document.getElementById("min-discount");
const sortSelect = document.getElementById("sort");
const chipsBox = document.getElementById("category-chips");
const statsBox = document.getElementById("stats");
const topCount = document.getElementById("top-count");

let category = "All";

function state() {
  return {
    query: qInput.value,
    category,
    store: storeSelect.value,
    minDiscount: minSelect.value,
    verdict: "All",
    sort: sortSelect.value,
  };
}

function renderStats() {
  const pcts = deals.map(discountPct);
  const avg = Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length);
  const best = Math.max(...pcts);
  const steals = deals.filter((d) => d.verdict === "steal").length;
  statsBox.innerHTML =
    `<div class="stat"><b>${deals.length}</b><span>verified deals</span></div>` +
    `<div class="stat"><b>${avg}%</b><span>average discount</span></div>` +
    `<div class="stat"><b>&minus;${best}%</b><span>deepest cut</span></div>` +
    `<div class="stat"><b>${steals}</b><span>genuine steals</span></div>`;
  topCount.textContent = `${deals.length} deals · checked ${CHECKED_LABEL}`;
}

function renderChips() {
  const cats = ["All", ...uniqueValues(deals, "category")];
  chipsBox.innerHTML = "";
  for (const c of cats) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = c;
    b.setAttribute("aria-pressed", String(c === category));
    b.addEventListener("click", () => {
      category = c;
      renderChips();
      render();
    });
    chipsBox.appendChild(b);
  }
}

function renderStores() {
  storeSelect.innerHTML =
    `<option value="All">All stores</option>` +
    uniqueValues(deals, "store").map((s) => `<option value="${s}">${s}</option>`).join("");
}

function render() {
  const list = applyFilters(deals, state());
  renderBoard(board, list);
  emptyBox.hidden = list.length > 0;
  board.hidden = list.length === 0;
  resultLine.textContent =
    list.length === deals.length
      ? `Showing all ${deals.length} deals, best discount first.`
      : `Showing ${list.length} of ${deals.length} deals.`;
}

function clearFilters() {
  qInput.value = "";
  category = "All";
  storeSelect.value = "All";
  minSelect.value = "0";
  sortSelect.value = "discount";
  renderChips();
  render();
}

[qInput, storeSelect, minSelect, sortSelect].forEach((el) =>
  el.addEventListener("input", render),
);
document.getElementById("clear-filters").addEventListener("click", clearFilters);

renderStats();
renderStores();
renderChips();
render();
