document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () =>
      navLinks.classList.toggle("is-open"),
    );
  }

  // Header: switch from dark (on hero) to light (past hero)
  const header = document.querySelector(".header");
  const hero = document.querySelector(".hero");
  if (header && hero) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        header.classList.toggle("header-dark", entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(hero);

    // Add frosted glass as soon as user scrolls
    window.addEventListener("scroll", () => {
      header.classList.toggle("header-scrolled", window.scrollY > 0);
    }, { passive: true });
  }

  // Animate mock rows when feature section enters viewport
  const animTargets = document.querySelectorAll(".anim-target");
  if (animTargets.length) {
    const animObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-animating");
            animObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );

    animTargets.forEach((el) => animObserver.observe(el));
  }

  // Section reveal
  const revealTargets = document.querySelectorAll(".section, .strip, .feat");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }
});
