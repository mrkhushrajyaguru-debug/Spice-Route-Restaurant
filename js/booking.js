/* =========================================================
   booking.js – table booking & party order form (booking.html)
   - time slots are generated from the opening hours of the
     chosen day (every 30 min, last slot 1 hour before closing;
     for today, only slots at least 1 hour from now)
   - live + submit validation with inline errors
   - bookings saved in localStorage (array of objects) and
     listed under "Your bookings" with a cancel button
   ========================================================= */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const { rules, setFieldState, showBanner, toTimeLabel, HOURS, escapeHTML: esc } = window.SR;
  const STORAGE_KEY = "spiceRoute_bookings";
  const MAX_DAYS_AHEAD = 60;

  const f = {
    name: form.elements.name,
    phone: form.elements.phone,
    email: form.elements.email,
    date: form.elements.date,
    time: form.elements.time,
    guests: form.elements.guests,
    seating: form.elements.seating,
    occasion: form.elements.occasion,
    requests: form.elements.requests
  };
  const banner = document.getElementById("booking-banner");
  const counter = document.getElementById("requests-count");
  const guestsHint = document.getElementById("guests-hint");
  const seatingField = document.getElementById("seating-field");
  const listEl = document.getElementById("booking-list");

  /* ---------- date helpers ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const maxDate = new Date(today); maxDate.setDate(maxDate.getDate() + MAX_DAYS_AHEAD);
  f.date.min = toISO(today);
  f.date.max = toISO(maxDate);

  const bookingType = () => form.elements.type.value; // "table" | "party"
  const guestLimits = () => (bookingType() === "party" ? { min: 20, max: 200 } : { min: 1, max: 20 });

  /* ---------- time slot generation ---------- */
  function buildTimeSlots() {
    const previous = f.time.value;
    f.time.innerHTML = '<option value="">Select a time</option>';
    if (!f.date.value) { f.time.disabled = true; return; }
    const day = parseISO(f.date.value);
    const hours = HOURS[day.getDay()];
    const now = new Date();
    const isToday = day.getTime() === today.getTime();
    const earliest = isToday ? now.getHours() * 60 + now.getMinutes() + 60 : 0;
    let count = 0;
    for (let t = hours.open; t <= hours.close - 60; t += 30) {
      if (t < earliest) continue;
      const value = `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
      f.time.insertAdjacentHTML("beforeend", `<option value="${value}">${toTimeLabel(t)}</option>`);
      count++;
    }
    f.time.disabled = count === 0;
    if (count === 0) f.time.innerHTML = '<option value="">No slots left today – choose another date</option>';
    if ([...f.time.options].some((o) => o.value === previous)) f.time.value = previous;
  }

  /* ---------- validators ---------- */
  const validators = {
    name: () => rules.name(f.name.value),
    phone: () => rules.phone(f.phone.value),
    email: () => rules.email(f.email.value),
    date: () => {
      if (!f.date.value) return "Please choose a date.";
      const d = parseISO(f.date.value);
      if (d < today) return "The date cannot be in the past.";
      if (d > maxDate) return `Bookings are open up to ${MAX_DAYS_AHEAD} days ahead.`;
      return true;
    },
    time: () => (f.time.value ? true : "Please choose a time slot."),
    guests: () => {
      const n = Number(f.guests.value);
      const { min, max } = guestLimits();
      if (!f.guests.value || !Number.isInteger(n)) return "Enter the number of guests.";
      if (n < min || n > max) return bookingType() === "party"
        ? `Party orders are for ${min} to ${max} people.`
        : `Table bookings are for ${min} to ${max} guests. For more, choose Party order.`;
      return true;
    },
    requests: () => (f.requests.value.length <= 200 ? true : "Please keep special requests under 200 characters.")
  };

  const check = (key) => setFieldState(f[key], validators[key]());

  /* live validation: validate a field once the user has left it, then on every change */
  Object.keys(validators).forEach((key) => {
    const el = f[key];
    el.addEventListener("blur", () => { el.dataset.touched = "1"; check(key); });
    el.addEventListener(el.tagName === "SELECT" || el.type === "date" ? "change" : "input", () => { if (el.dataset.touched) check(key); });
  });

  f.date.addEventListener("change", () => { buildTimeSlots(); if (f.time.dataset.touched) check("time"); });

  form.querySelectorAll('input[name="type"]').forEach((r) => r.addEventListener("change", () => {
    const party = bookingType() === "party";
    const { min, max } = guestLimits();
    f.guests.min = min; f.guests.max = max;
    guestsHint.textContent = party ? "Party orders: 20 to 200 people." : "Table bookings: 1 to 20 guests.";
    seatingField.hidden = party;
    if (f.guests.dataset.touched) check("guests");
  }));

  f.requests.addEventListener("input", () => { counter.textContent = `${f.requests.value.length} / 200`; });

  /* ---------- localStorage (create / read / delete) ---------- */
  function loadBookings() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch (e) { return []; }
  }
  function saveBookings(list) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable: keep working without saving */ }
  }
  function makeId(dateStr) {
    return `SR-${dateStr.replace(/-/g, "").slice(2)}-${Math.floor(1000 + Math.random() * 9000)}`;
  }
  function formatDate(iso) {
    return parseISO(iso).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }
  function formatTime(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return toTimeLabel(h * 60 + m);
  }

  function renderBookings() {
    const list = loadBookings();
    if (list.length === 0) {
      listEl.innerHTML = '<li class="hint">No bookings yet. Your confirmed bookings will appear here.</li>';
      return;
    }
    listEl.innerHTML = list.map((b) => `
      <li class="booking-item">
        <div>
          <strong>${esc(b.id)}</strong> · ${b.type === "party" ? "Party order" : "Table"}
          <small>${esc(formatDate(b.date))}, ${esc(formatTime(b.time))} · ${b.guests} ${b.guests === 1 ? "guest" : "guests"} · ${esc(b.name)}</small>
        </div>
        <button type="button" class="btn btn-outline btn-small" data-cancel="${esc(b.id)}" aria-label="Cancel booking ${esc(b.id)}">Cancel</button>
      </li>`).join("");
  }

  listEl.addEventListener("click", (e) => {
    const id = e.target.dataset.cancel;
    if (!id) return;
    saveBookings(loadBookings().filter((b) => b.id !== id));
    renderBookings();
    showBanner(banner, "success", `Booking <strong>${esc(id)}</strong> has been cancelled.`);
  });

  /* ---------- submit ---------- */
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const results = Object.keys(validators).map((key) => { f[key].dataset.touched = "1"; return check(key); });
    if (results.includes(false)) {
      showBanner(banner, "error", "Please correct the highlighted fields and try again.");
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    const booking = {
      id: makeId(f.date.value),
      type: bookingType(),
      name: f.name.value.trim(),
      phone: f.phone.value.trim(),
      email: f.email.value.trim(),
      date: f.date.value,
      time: f.time.value,
      guests: Number(f.guests.value),
      seating: bookingType() === "party" ? "-" : f.seating.value,
      occasion: f.occasion.value,
      requests: f.requests.value.trim(),
      createdAt: new Date().toISOString()
    };
    const list = loadBookings();
    list.unshift(booking);
    saveBookings(list);
    renderBookings();

    showBanner(banner, "success", `
      <strong>Thank you, ${esc(booking.name.split(" ")[0])}! Your ${booking.type === "party" ? "party order request" : "table"} is booked.</strong><br>
      Booking ID: <strong>${esc(booking.id)}</strong><br>
      ${esc(formatDate(booking.date))} at ${esc(formatTime(booking.time))} · ${booking.guests} ${booking.guests === 1 ? "guest" : "guests"}<br>
      We will confirm on ${esc(booking.phone)} shortly.`);

    form.reset();
    Object.values(f).forEach((el) => { delete el.dataset.touched; el.removeAttribute("aria-invalid"); el.closest(".field")?.classList.remove("valid", "invalid"); });
    counter.textContent = "0 / 200";
    seatingField.hidden = false;
    f.guests.min = 1; f.guests.max = 20;
    guestsHint.textContent = "Table bookings: 1 to 20 guests.";
    buildTimeSlots();
  });

  buildTimeSlots();
  renderBookings();
});
