/**
 * Lex Talionis — Official Artist Website
 * Main JavaScript: navigation, mobile menu, scroll effects, contact form
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollEffects();
  initContactForm();
  setActiveNavLink();
});

/**
 * Mobile navigation toggle and link close behavior
 */
function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    navLinks.classList.toggle("open");
    document.body.style.overflow = navLinks.classList.contains("open")
      ? "hidden"
      : "";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.classList.remove("active");
      navLinks.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
}

/**
 * Header background on scroll
 */
function initScrollEffects() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/**
 * Highlight current page in navigation
 */
function setActiveNavLink() {
  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (
      href === currentPage ||
      (currentPage === "" && href === "index.html") ||
      (currentPage === "index.html" && href === "index.html")
    ) {
      link.classList.add("active");
    }
  });
}

/**
 * Contact form validation and submission handling
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const messageEl = document.getElementById("form-message");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const subject = form.querySelector("#subject").value;
    const message = form.querySelector("#message").value.trim();

    if (!name || !email || !subject || !message) {
      showFormMessage(messageEl, "Please fill in all required fields.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showFormMessage(messageEl, "Please enter a valid email address.", "error");
      return;
    }

    showFormMessage(
      messageEl,
      "Thank you for reaching out! Your message has been received. We'll get back to you soon.",
      "success"
    );

    form.reset();
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormMessage(element, text, type) {
  if (!element) return;
  element.textContent = text;
  element.className = `form-message ${type}`;
  element.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
