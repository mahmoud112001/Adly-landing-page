const WHATSAPP_NUMBER = "201001234567";

function buildWhatsAppLink(juiceName) {
  const message = encodeURIComponent(`طلب: ${juiceName}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

function findJuiceById(id) {
  return JUICES.find(juice => juice.id === id) || null;
}

function buildIngredientPills(ingredients) {
  return ingredients
    .map(ing => `<span class="ingredient-pill">${ing}</span>`)
    .join("");
}

function populateModal(juice) {
  document.getElementById("modal-emoji").textContent = juice.gif_placeholder;
  document.getElementById("modal-emoji").style.background = juice.color + "22";
  document.getElementById("modal-name-ar").textContent = juice.name_ar;
  document.getElementById("modal-name-en").textContent = juice.name_en;
  document.getElementById("modal-tagline").textContent = juice.tagline;
  document.getElementById("modal-description").textContent = juice.description_ar;
  document.getElementById("modal-price").textContent = `${juice.price_egp} جنيه`;
  document.getElementById("modal-category").textContent = juice.category;
  document.getElementById("modal-ingredients").innerHTML = buildIngredientPills(juice.ingredients);
  document.getElementById("modal-whatsapp").href = buildWhatsAppLink(juice.name_ar);
}

function openJuiceModal(id) {
  const juice = findJuiceById(id);
  if (!juice) return;
  populateModal(juice);
  document.getElementById("juice-modal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("juice-modal").classList.remove("active");
  document.body.style.overflow = "";
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || "0ms";
        entry.target.style.transitionDelay = delay;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
}

function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    toggle.classList.toggle("open");
  });
}

function initModalClose() {
  document.getElementById("modal-overlay").addEventListener("click", closeModal);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initNavbarScroll();
  initMobileMenu();
  initModalClose();
});
