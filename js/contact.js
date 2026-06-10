"use strict";

/* ══════════════════════════════════════════
   js/contact.js — Adly Juice Bar contact page
   All functions ≤20 lines, single responsibility
══════════════════════════════════════════ */

const WHATSAPP_BASE = "https://wa.me/201001234567";
const MAPS_QUERY    = "https://maps.google.com/?q=30.0444,31.2357";
const MAP_CENTER    = [30.0444, 31.2357];
const MAP_ZOOM      = 15;
const PHONE_REGEX   = /^01[0-2,5]\d{8}$/;

/* ── MAP ── */
function initMap() {
  const mapEl = document.getElementById("leaflet-map");
  if (!mapEl || typeof L === "undefined") return;

  const map = L.map("leaflet-map", {
    zoomControl: window.innerWidth > 600,
  }).setView(MAP_CENTER, MAP_ZOOM);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map);

  const icon = L.divIcon({
    className: "juice-marker",
    html: "🍊",
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -24],
  });

  L.marker(MAP_CENTER, { icon })
    .addTo(map)
    .bindPopup("محل عدلي للعصائر 🍊<br>وسط البلد - القاهرة")
    .openPopup();
}

/* ── VALIDATION ── */
function validatePhone(phoneStr) {
  return PHONE_REGEX.test(phoneStr.trim());
}

function validateField(input) {
  const isEmpty = input.value.trim() === "";
  const isPhoneField = input.id === "field-phone";
  const isPhoneInvalid = isPhoneField && !isEmpty && !validatePhone(input.value);

  const shouldShowError = isEmpty || isPhoneInvalid;
  const errorEl = document.getElementById(`${input.id}-error`);

  input.classList.toggle("invalid", shouldShowError);
  if (errorEl) {
    errorEl.classList.toggle("visible", shouldShowError);
    if (isEmpty)         errorEl.textContent = "هذا الحقل مطلوب";
    else if (isPhoneInvalid) errorEl.textContent = "رقم تليفون مصري غير صحيح";
  }
  return !shouldShowError;
}

/* ── WHATSAPP ── */
function buildWhatsAppMessage(formData) {
  const lines = [
    `الاسم: ${formData.name}`,
    `التليفون: ${formData.phone}`,
    `نوع الطلب: ${formData.orderType}`,
    `الرسالة: ${formData.message}`,
  ];
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/* ── COUNTER ANIMATION ── */
function animateCounter(el, target, durationMs) {
  const startTime = performance.now();
  const suffix = el.dataset.suffix || "";
  const prefix = el.dataset.prefix || "";

  function tick(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); /* ease-out cubic */
    el.textContent = prefix + Math.round(eased * target).toLocaleString("ar-EG") + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function initCounters() {
  const counterEls = document.querySelectorAll("[data-count]");
  if (!counterEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.count, 10);
      animateCounter(el, target, 1600);
      observer.unobserve(el);
    }),
    { threshold: 0.5 }
  );

  counterEls.forEach((el) => observer.observe(el));
}

/* ── FORM ── */
function collectFormData() {
  return {
    name:      document.getElementById("field-name").value.trim(),
    phone:     document.getElementById("field-phone").value.trim(),
    orderType: document.getElementById("field-type").value,
    message:   document.getElementById("field-message").value.trim(),
  };
}

function validateAllFields() {
  const ids = ["field-name", "field-phone", "field-type", "field-message"];
  return ids
    .map((id) => validateField(document.getElementById(id)))
    .every(Boolean);
}

function showSuccessState() {
  document.getElementById("contact-form-el").style.display = "none";
  const success = document.getElementById("form-success");
  success.classList.add("visible");
}

function handleFormSubmit(e) {
  e.preventDefault();
  if (!validateAllFields()) return;

  const data = collectFormData();
  const url  = buildWhatsAppMessage(data);

  window.open(url, "_blank", "noopener");
  showSuccessState();
}

function initForm() {
  const form = document.getElementById("contact-form-el");
  if (!form) return;

  form.addEventListener("submit", handleFormSubmit);

  /* live validation on blur for each field */
  ["field-name", "field-phone", "field-type", "field-message"].forEach((id) => {
    document.getElementById(id).addEventListener("blur", function () {
      validateField(this);
    });
  });
}

/* ── MAP SCROLL BUTTON ── */
function initMapScrollBtn() {
  const btn = document.getElementById("btn-scroll-to-map");
  if (!btn) return;
  btn.addEventListener("click", () => {
    document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
  });
}

/* ── INIT ── */
document.addEventListener("DOMContentLoaded", () => {
  initMap();
  initForm();
  initCounters();
  initMapScrollBtn();
});
