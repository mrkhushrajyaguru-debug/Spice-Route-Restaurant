/* =========================================================
   menu.js – interactive menu (menu.html)
   Algorithm: every time a control changes, the full data set
   is filtered (group -> tag -> search text), optionally sorted,
   then re-rendered grouped by category. 70+ items, so a simple
   linear filter is instant.
   ========================================================= */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const listEl = document.getElementById("menu-results");
  const countEl = document.getElementById("result-count");
  const searchEl = document.getElementById("menu-search");
  const tagEl = document.getElementById("menu-tag");
  const sortEl = document.getElementById("menu-sort");
  const chips = document.querySelectorAll(".chip[data-group]");
  if (!listEl) return;

  const esc = window.SR.escapeHTML;
  const TOTAL = CATEGORIES.reduce((n, c) => n + MENU[c.id].length, 0);
  const state = { group: "all", tag: "all", query: "", sort: "default" };

  /* read #dosa / #pav-bhaji / #pulav from the URL so other pages can deep-link */
  const hash = location.hash.replace("#", "");
  const groupFromHash = { dosa: "dosa", "pav-bhaji": "pavbhaji", pulav: "pulav" }[hash];
  if (groupFromHash) state.group = groupFromHash;

  function getFiltered() {
    const q = state.query.trim().toLowerCase();
    return CATEGORIES
      .filter((cat) => state.group === "all" || cat.group === state.group)
      .map((cat) => {
        let items = MENU[cat.id].filter((item) =>
          (state.tag === "all" || item.tags.includes(state.tag)) &&
          (q === "" || item.name.toLowerCase().includes(q))
        );
        if (state.sort === "low") items = [...items].sort((a, b) => a.price - b.price);
        if (state.sort === "high") items = [...items].sort((a, b) => b.price - a.price);
        if (state.sort === "az") items = [...items].sort((a, b) => a.name.localeCompare(b.name));
        return { cat, items };
      })
      .filter((g) => g.items.length > 0);
  }

  function render() {
    const groups = getFiltered();
    const shown = groups.reduce((n, g) => n + g.items.length, 0);
    countEl.textContent = `Showing ${shown} of ${TOTAL} dishes`;

    if (shown === 0) {
      listEl.innerHTML = `<div class="empty-state"><p><strong>No dishes found.</strong></p><p>Try a different search word or clear the filters.</p><button type="button" class="btn btn-outline btn-small" id="clear-filters">Clear filters</button></div>`;
      document.getElementById("clear-filters").addEventListener("click", reset);
      return;
    }

    listEl.innerHTML = groups.map(({ cat, items }) => `
      <section class="menu-group" id="${cat.id}" aria-labelledby="h-${cat.id}">
        <h2 id="h-${cat.id}"><img src="${cat.image}" alt="" width="52" height="39" loading="lazy" decoding="async">${esc(cat.name)}</h2>
        <ul class="menu-list">
          ${items.map((item) => `
            <li class="menu-item">
              <span class="name">${esc(item.name)}${item.tags.map((t) => `<span class="tag ${t}">${TAG_LABELS[t]}</span>`).join("")}</span>
              <span class="dots" aria-hidden="true"></span>
              <span class="price">₹${item.price}</span>
            </li>`).join("")}
        </ul>
      </section>`).join("");
  }

  function setGroup(group) {
    state.group = group;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.group === group)));
    render();
  }

  function reset() {
    state.tag = "all"; state.query = ""; state.sort = "default";
    searchEl.value = ""; tagEl.value = "all"; sortEl.value = "default";
    setGroup("all");
  }

  chips.forEach((chip) => chip.addEventListener("click", () => setGroup(chip.dataset.group)));
  searchEl.addEventListener("input", () => { state.query = searchEl.value; render(); });
  tagEl.addEventListener("change", () => { state.tag = tagEl.value; render(); });
  sortEl.addEventListener("change", () => { state.sort = sortEl.value; render(); });

  setGroup(state.group);

  /* links like menu.html#pulav clicked while already on the menu page */
  window.addEventListener("hashchange", () => {
    const g = { dosa: "dosa", "pav-bhaji": "pavbhaji", pulav: "pulav" }[location.hash.replace("#", "")];
    if (g) { setGroup(g); listEl.scrollIntoView(); }
  });

  /* deep link to a single category, e.g. menu.html#masala-dosa */
  if (hash && !groupFromHash) {
    const target = document.getElementById(hash);
    if (target) target.scrollIntoView();
  }
});
