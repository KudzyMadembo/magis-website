/* MAGIS USA — site interactions */

(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const yearEl = document.getElementById("year");
  const newsletterForm = document.getElementById("newsletter-form");
  const formMessage = document.getElementById("form-message");
  const revealItems = document.querySelectorAll("[data-reveal]");
  const watchStoryBtn = document.querySelector("[data-watch-story]");

  /* --------------------------------------------------------------
   * 1. Sticky header — switch to "scrolled" state past the hero
   * ------------------------------------------------------------ */
  if (header) {
    const updateHeader = () => {
      const scrolled = window.scrollY > 80;
      header.classList.toggle("is-scrolled", scrolled);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* --------------------------------------------------------------
   * 2. Mobile navigation toggle
   * ------------------------------------------------------------ */
  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* --------------------------------------------------------------
   * 3. Footer year
   * ------------------------------------------------------------ */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------
   * 4. "Watch Our Story" — gentle inline message until video lands
   * ------------------------------------------------------------ */
  if (watchStoryBtn) {
    watchStoryBtn.addEventListener("click", (event) => {
      // Smooth-scroll to about by default. When the real video is ready,
      // swap this for a lightbox/modal that plays the embedded film.
      const target = document.getElementById("about");
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  /* --------------------------------------------------------------
   * 5. Newsletter form — friendly placeholder until wired to a
   *    provider (Mailchimp, ConvertKit, Buttondown, etc.)
   * ------------------------------------------------------------ */
  if (newsletterForm && formMessage) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const emailField = newsletterForm.querySelector('input[type="email"]');
      const value =
        emailField instanceof HTMLInputElement ? emailField.value.trim() : "";

      if (!value) {
        formMessage.textContent =
          "Please enter an email address before signing up.";
        return;
      }

      const looksLikeEmail = /.+@.+\..+/.test(value);
      if (!looksLikeEmail) {
        formMessage.textContent =
          "That doesn't look like a valid email — please check and try again.";
        return;
      }

      formMessage.textContent =
        "Thank you. You're on the list — we'll be in touch with prayer, service, and gathering invitations soon.";
      newsletterForm.reset();
    });
  }

  /* --------------------------------------------------------------
   * 6. Scroll-reveal animations
   *    Adds a small staggered delay to siblings so groups feel
   *    cinematic rather than popping in all at once.
   * ------------------------------------------------------------ */
  if (revealItems.length) {
    const supportsObserver = "IntersectionObserver" in window;

    if (!supportsObserver) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            const parent = target.parentElement;
            if (parent) {
              const siblings = Array.from(
                parent.querySelectorAll(":scope > [data-reveal]")
              );
              const index = siblings.indexOf(target);
              if (index >= 0) {
                target.style.setProperty(
                  "--reveal-delay",
                  `${Math.min(index * 90, 540)}ms`
                );
              }
            }
            target.classList.add("is-visible");
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
  }
})();
