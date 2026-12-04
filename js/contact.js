/* =========================================================
   contact.js – contact form validation (contact.html)
   Two-stage validation: live (after a field is touched)
   and on submit. No backend: on success the message is
   shown back to the user and the form is reset.
   ========================================================= */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const { rules, setFieldState, showBanner, escapeHTML: esc } = window.SR;
  const banner = document.getElementById("contact-banner");
  const counter = document.getElementById("message-count");
  const f = {
    name: form.elements.name,
    email: form.elements.email,
    phone: form.elements.phone,
    subject: form.elements.subject,
    message: form.elements.message
  };

  const validators = {
    name: () => rules.name(f.name.value),
    email: () => rules.email(f.email.value),
    // phone is optional – only validated when something is typed
    phone: () => (f.phone.value.trim() === "" ? true : rules.phone(f.phone.value)),
    subject: () => (f.subject.value ? true : "Please choose a subject."),
    message: () => {
      const len = f.message.value.trim().length;
      if (len < 15) return `Message must be at least 15 characters (currently ${len}).`;
      if (len > 500) return "Message must be under 500 characters.";
      return true;
    }
  };
  const check = (key) => setFieldState(f[key], validators[key]());

  Object.keys(validators).forEach((key) => {
    const el = f[key];
    el.addEventListener("blur", () => { el.dataset.touched = "1"; check(key); });
    el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => { if (el.dataset.touched) check(key); });
  });
  f.message.addEventListener("input", () => { counter.textContent = `${f.message.value.length} / 500`; });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const results = Object.keys(validators).map((key) => { f[key].dataset.touched = "1"; return check(key); });
    if (results.includes(false)) {
      showBanner(banner, "error", "Please correct the highlighted fields and try again.");
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    const firstName = f.name.value.trim().split(" ")[0];
    showBanner(banner, "success", `<strong>Thank you, ${esc(firstName)}!</strong> Your message about “${esc(f.subject.options[f.subject.selectedIndex].text)}” has been received. We usually reply within 24 hours.`);
    form.reset();
    counter.textContent = "0 / 500";
    Object.values(f).forEach((el) => { delete el.dataset.touched; el.removeAttribute("aria-invalid"); el.closest(".field").classList.remove("valid", "invalid"); });
  });
});
