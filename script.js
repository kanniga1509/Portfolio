// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuBtn.textContent = navLinks.classList.contains("show") ? "✕" : "☰";

    menuBtn.setAttribute("aria-expanded", navLinks.classList.contains("show"));
  });
}

// CLOSE MENU AFTER CLICK
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks && menuBtn) {
      navLinks.classList.remove("show");

      menuBtn.textContent = "☰";

      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
});

// SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");

        // ANIMATE SKILL BARS
        entry.target.querySelectorAll(".skill-progress").forEach((bar) => {
          bar.style.width = bar.dataset.width;
        });

        observer.unobserve(entry.target);
      }
    });
  },

  {
    threshold: 0.15,
  },
);

// OBSERVE ELEMENTS
document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

// FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
