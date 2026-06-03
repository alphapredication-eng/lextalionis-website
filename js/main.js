/**
 * Lex Talionis — Main JavaScript
 * Navigation, animations, contact form, and music interactions
 */

(function () {
  "use strict";

  /* ---- Navigation ---- */

  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navOverlay = document.querySelector(".nav-overlay");

  function closeMobileNav() {
    navToggle?.classList.remove("active");
    navLinks?.classList.remove("open");
    navOverlay?.classList.remove("active");
    document.body.style.overflow = "";
  }

  function openMobileNav() {
    navToggle?.classList.add("active");
    navLinks?.classList.add("open");
    navOverlay?.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  navToggle?.addEventListener("click", () => {
    if (navLinks?.classList.contains("open")) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  });

  navOverlay?.addEventListener("click", closeMobileNav);

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }
  });

  /* ---- Scroll reveal ---- */

  const revealElements = document.querySelectorAll(".reveal");

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ---- Active nav link ---- */

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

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

  /* ---- Contact form ---- */

  const contactForm = document.getElementById("contact-form");
  const formMessage = document.getElementById("form-message");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const subject = formData.get("subject")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name || !email || !subject || !message) {
      showFormMessage("Please fill in all required fields.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showFormMessage("Please enter a valid email address.", "error");
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending…";
    submitBtn.disabled = true;

    setTimeout(() => {
      showFormMessage(
        "Thank you for reaching out! Your message has been received. We'll get back to you soon.",
        "success"
      );
      contactForm.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1200);
  });

  function showFormMessage(text, type) {
    if (!formMessage) return;
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
    formMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* ---- Music player simulation ---- */

  let currentlyPlaying = null;

  document.querySelectorAll(".track-play, .play-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlay(btn);
    });
  });

  document.querySelectorAll(".track-item").forEach((item) => {
    item.addEventListener("click", () => {
      const playBtn = item.querySelector(".track-play");
      if (playBtn) togglePlay(playBtn);
    });
  });

  function togglePlay(btn) {
    if (currentlyPlaying && currentlyPlaying !== btn) {
      currentlyPlaying.classList.remove("playing");
      currentlyPlaying.innerHTML = "&#9654;";
    }

    if (btn.classList.contains("playing")) {
      btn.classList.remove("playing");
      btn.innerHTML = "&#9654;";
      currentlyPlaying = null;
    } else {
      btn.classList.add("playing");
      btn.innerHTML = "&#9646;&#9646;";
      currentlyPlaying = btn;
    }
  }

  /* ---- Smooth scroll for anchor links ---- */

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = navbar ? navbar.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
})();
