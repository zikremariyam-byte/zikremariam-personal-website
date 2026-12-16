document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const sections = Array.from(document.querySelectorAll("main .scroll-section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".sidebar-nav a[href^='#']"));

  // Make every in-page link open the section with the matching ID.
  document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", event => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);

      if (sidebar) sidebar.classList.remove("open");
      if (menuToggle) {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  });

  // Keep the gold active state matched to the section currently on screen.
  function updateActiveLink() {
    if (!sections.length || !navLinks.length) return;

    const marker = Math.min(window.innerHeight * 0.35, 260);
    let currentSection = sections[0];

    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) {
        currentSection = section;
        break;
      }
      if (rect.top <= marker) currentSection = section;
    }

    navLinks.forEach(link => {
      const isActive = link.getAttribute("href") === `#${currentSection.id}`;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      updateActiveLink();
      scrollTicking = false;
    });
  }, { passive: true });

  window.addEventListener("resize", updateActiveLink);
  window.addEventListener("hashchange", updateActiveLink);
  updateActiveLink();

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      const opened = sidebar.classList.contains("open");
      menuToggle.textContent = opened ? "✕" : "☰";
      menuToggle.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
    });

    document.addEventListener("click", event => {
      if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
        sidebar.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const note = document.querySelector(".form-note");
      if (note) {
        note.textContent = "Thank you! This form is a design preview and is not connected to email yet.";
      }
    });
  }

  const loader = document.getElementById("loader");
  if (loader) {
    window.setTimeout(() => loader.remove(), 2400);
  }
});
