/* =========================================================
   main.js – shared behaviour for every page
   - mobile navigation toggle
   - opening-hours data + "Open now / Closed" status
   - featured dishes on the home page
   - back-to-top button, footer year
   - reusable validation helpers (window.SR) used by
     booking.js and contact.js
   ========================================================= */
"use strict";

/* Opening hours, indexed by JavaScript day number (0 = Sunday).
   Times are minutes after midnight so they are easy to compare. */
const HOURS = [
  { day: "Sunday",    open: 10 * 60, close: 23 * 60 + 30 },
  { day: "Monday",    open: 11 * 60, close: 23 * 60 },
  { day: "Tuesday",   open: 11 * 60, close: 23 * 60 },
  { day: "Wednesday", open: 11 * 60, close: 23 * 60 },
  { day: "Thursday",  open: 11 * 60, close: 23 * 60 },
  { day: "Friday",    open: 11 * 60, close: 23 * 60 },
  { day: "Saturday",  open: 10 * 60, close: 23 * 60 + 30 }
];

/* ---------- helpers ---------- */
function toTimeLabel(mins) {
  const h = Math.floor(mins / 60), m = mins % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function isOpenAt(date) {
  const today = HOURS[date.getDay()];
  const now = date.getHours() * 60 + date.getMinutes();
  return now >= today.open && now < today.close;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- validation helpers shared by the forms ---------- */
const SR = {
  HOURS,
  toTimeLabel,
  escapeHTML,
  rules: {
    name: (v) => /^[A-Za-z][A-Za-z .'-]{1,49}$/.test(v.trim()) || "Please enter your full name (letters only, at least 2 characters).",
    phone: (v) => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "")) || "Enter a valid 10-digit Indian mobile number.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()) || "Enter a valid email address (e.g. name@domain.com).",
    required: (v) => v.trim() !== "" || "This field is required."
  },
  /* Show / clear an error message for one field. Returns true if valid. */
  setFieldState(input, result) {
    const field = input.closest(".field");
    const msg = field ? field.querySelector(".error-msg") : null;
    const ok = result === true;
    if (field) {
      field.classList.toggle("invalid", !ok);
      field.classList.toggle("valid", ok);
    }
    input.setAttribute("aria-invalid", String(!ok));
    if (msg) msg.textContent = ok ? "" : result;
    return ok;
  },
  showBanner(el, type, html) {
    el.className = `form-banner show ${type}`;
    el.innerHTML = html;
    el.focus();
  }
};
window.SR = SR;

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- mobile navigation ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    window.addEventListener("resize", () => { if (window.innerWidth >= 900) setOpen(false); });
  }

  /* ---------- footer year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- open / closed status ---------- */
  const now = new Date();
  const todayHours = HOURS[now.getDay()];
  document.querySelectorAll("[data-open-status]").forEach((el) => {
    const open = isOpenAt(now);
    el.classList.toggle("closed", !open);
    el.textContent = open
      ? `Open now · until ${toTimeLabel(todayHours.close)}`
      : `Closed now · opens ${toTimeLabel(HOURS[(now.getDay() + (now.getHours() * 60 >= todayHours.close ? 1 : 0)) % 7].open)}`;
  });

  /* ---------- opening hours table (contact page) ---------- */
  const hoursBody = document.getElementById("hours-body");
  if (hoursBody) {
    // start the week on Monday for display
    const order = [1, 2, 3, 4, 5, 6, 0];
    hoursBody.innerHTML = order.map((d) => {
      const h = HOURS[d];
      const isToday = d === now.getDay();
      return `<tr class="${isToday ? "today" : ""}"><th scope="row">${h.day}${isToday ? " (today)" : ""}</th><td>${toTimeLabel(h.open)} – ${toTimeLabel(h.close)}</td></tr>`;
    }).join("");
  }

  /* ---------- featured dishes (home page) ---------- */
  const featured = document.getElementById("featured-grid");
  if (featured && typeof MENU !== "undefined") {
    const picks = [];
    CATEGORIES.forEach((cat) => {
      MENU[cat.id].forEach((item) => {
        if (item.tags.includes("chef")) picks.push({ ...item, cat });
      });
    });
    featured.innerHTML = picks.map((p) => `
      <article class="card">
        <img src="${p.cat.image}" alt="" width="400" height="300" loading="lazy" decoding="async">
        <div class="card-body">
          <span class="eyebrow">${escapeHTML(p.cat.name)}</span>
          <h3>${escapeHTML(p.name)}</h3>
          <p>${escapeHTML(FEATURED_NOTES[p.name] || "")}</p>
          <div class="card-foot">
            <span class="price">₹${p.price}</span>
            <a class="btn btn-outline btn-small" href="menu.html#${p.cat.id}">View in menu</a>
          </div>
        </div>
      </article>`).join("");
  }

  /* ---------- back to top ---------- */
  const topBtn = document.querySelector(".back-to-top");
  if (topBtn) {
    window.addEventListener("scroll", () => topBtn.classList.toggle("show", window.scrollY > 500), { passive: true });
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0 }));
  }
});
