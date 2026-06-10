"use strict";

/* ────────────────────────────────────────────────
   CONSTANTS
──────────────────────────────────────────────── */
const MAPS_URL = "https://maps.google.com/?q=Cairo+Juice+Bar+Egypt";
const STAGGER_MS = 80;

/* ────────────────────────────────────────────────
   DOM HELPERS
──────────────────────────────────────────────── */
function juiceGrid()    { return document.getElementById("juice-grid"); }
function emptyState()   { return document.getElementById("empty-state"); }
function filterBar()    { return document.getElementById("filter-bar"); }

/* ────────────────────────────────────────────────
   CARD BUILDING
──────────────────────────────────────────────── */
function buildJuiceCard(juice, index) {
  const tpl = document.getElementById("juice-card-tpl");
  const card = tpl.content.cloneNode(true).querySelector(".juice-card");

  card.dataset.category = juice.category;
  card.dataset.id       = juice.id;
  card.dataset.delay    = `${index * STAGGER_MS}ms`;

  const top = card.querySelector(".card-top");
  top.style.background = juice.color + "22";
  top.style.borderBottom = `3px solid ${juice.color}`;

  setCardEmoji(top.querySelector(".card-emoji"), juice);

  card.querySelector(".card-name-ar").textContent  = juice.name_ar;
  card.querySelector(".card-name-en").textContent  = juice.name_en;
  card.querySelector(".card-tagline").textContent  = juice.tagline;
  card.querySelector(".card-price").textContent    = `${juice.price_egp} جنيه`;

  card.querySelector(".card-detail-btn")
      .addEventListener("click", (e) => {
        e.stopPropagation();
        openJuiceModal(juice.id);
      });

  card.addEventListener("click", () => openJuiceModal(juice.id));

  return card;
}

function setCardEmoji(el, juice) {
  if (juice.gif_placeholder.startsWith("assets/")) {
    const img = document.createElement("img");
    img.src = juice.gif_placeholder;
    img.alt = juice.name_ar;
    img.style.cssText = "width:80px;height:80px;object-fit:contain;";
    el.appendChild(img);
  } else {
    el.textContent = juice.gif_placeholder;
    el.style.fontSize = "3.5rem";
  }
}

/* ────────────────────────────────────────────────
   GRID RENDERING
──────────────────────────────────────────────── */
function renderGrid(juices) {
  const grid = juiceGrid();
  grid.innerHTML = "";

  if (juices.length === 0) {
    emptyState().classList.remove("hidden");
    return;
  }

  emptyState().classList.add("hidden");

  const fragment = document.createDocumentFragment();
  juices.forEach((juice, i) => fragment.appendChild(buildJuiceCard(juice, i)));
  grid.appendChild(fragment);

  initScrollReveal();
}

/* ────────────────────────────────────────────────
   FILTERING
──────────────────────────────────────────────── */
function filterByCategory(cat) {
  const filtered = (cat === "الكل")
    ? JUICES
    : JUICES.filter(j => j.category === cat);

  renderGrid(filtered);
  updateActiveTab(cat);
}

function updateActiveTab(cat) {
  filterBar().querySelectorAll(".filter-tab").forEach(btn => {
    const isActive = btn.dataset.cat === cat;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

/* ────────────────────────────────────────────────
   MODAL OPEN / CLOSE
──────────────────────────────────────────────── */
function openJuiceModal(id) {
  const juice = findJuiceById(id);
  if (!juice) return;

  const existing = document.querySelector(".modal-overlay");
  if (existing) existing.remove();

  const tpl = document.getElementById("juice-modal-tpl");
  const node = tpl.content.cloneNode(true);
  const overlay = node.querySelector(".modal-overlay");

  populateModalNode(overlay, juice);

  overlay.querySelector("#modal-close-btn")
         .addEventListener("click", () => dismissModal(overlay));

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) dismissModal(overlay);
  });

  document.body.appendChild(overlay);
  document.body.style.overflow = "hidden";
}

function dismissModal(overlay) {
  overlay.classList.add("closing");
  overlay.addEventListener("animationend", () => {
    overlay.remove();
    document.body.style.overflow = "";
  }, { once: true });
}

/* ────────────────────────────────────────────────
   MODAL POPULATION
──────────────────────────────────────────────── */
function populateModalNode(overlay, juice) {
  setModalGif(overlay.querySelector("#modal-gif-area"), juice);

  overlay.querySelector("#modal-name-ar").textContent     = juice.name_ar;
  overlay.querySelector("#modal-name-en").textContent     = juice.name_en;
  overlay.querySelector("#modal-tagline").textContent     = juice.tagline;
  overlay.querySelector("#modal-description").textContent = juice.description_ar;
  overlay.querySelector("#modal-price").textContent       = `${juice.price_egp} جنيه`;

  overlay.querySelector("#modal-ingredients").innerHTML =
    buildIngredientPills(juice.ingredients);

  overlay.querySelector("#modal-whatsapp").href = buildWhatsAppLink(juice.name_ar);
  overlay.querySelector("#modal-maps").href     = MAPS_URL;
}

function setModalGif(area, juice) {
  area.style.background = juice.color + "33";
  if (juice.gif_placeholder.startsWith("assets/")) {
    const img = document.createElement("img");
    img.src     = juice.gif_placeholder;
    img.alt     = juice.name_ar;
    img.className = "modal-gif-area";
    area.replaceWith(img);
  } else {
    area.textContent = juice.gif_placeholder;
  }
}

/* ────────────────────────────────────────────────
   HASH ROUTER
──────────────────────────────────────────────── */
function hashRouter() {
  const raw = decodeURIComponent(window.location.hash.slice(1));
  const categories = ["عصائر طازجة", "سموذي", "ميلك شيك", "مزيج خاص"];
  const cat = categories.includes(raw) ? raw : "الكل";
  filterByCategory(cat);
}

function updateHash(cat) {
  const hash = (cat === "الكل") ? "" : `#${encodeURIComponent(cat)}`;
  history.replaceState(null, "", window.location.pathname + hash);
}

/* ────────────────────────────────────────────────
   EVENT WIRING
──────────────────────────────────────────────── */
function initFilterBar() {
  filterBar().addEventListener("click", (e) => {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    const cat = tab.dataset.cat;
    filterByCategory(cat);
    updateHash(cat);
  });
}

function initEmptyReset() {
  document.getElementById("empty-reset")
          .addEventListener("click", () => {
            filterByCategory("الكل");
            updateHash("الكل");
          });
}

function initKeyboardModal() {
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const overlay = document.querySelector(".modal-overlay");
    if (overlay) dismissModal(overlay);
  });
}

/* ────────────────────────────────────────────────
   INIT
──────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initFilterBar();
  initEmptyReset();
  initKeyboardModal();
  hashRouter();
  window.addEventListener("hashchange", hashRouter);
});
