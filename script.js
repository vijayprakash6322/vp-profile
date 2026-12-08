
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

// Mobile navigation
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Reveal animation
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Dark / Light theme
const themeButton = document.getElementById("themeToggle");

function updateThemeButton() {
  if (!themeButton) return;

  const dark =
    document.documentElement.getAttribute("data-theme") === "dark";

  themeButton.textContent = dark ? "☀" : "☾";
  themeButton.setAttribute(
    "aria-label",
    dark ? "Switch to light theme" : "Switch to dark theme"
  );
}

const savedTheme = localStorage.getItem("vijay-portfolio-theme");

if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

updateThemeButton();

themeButton?.addEventListener("click", () => {
  const dark =
    document.documentElement.getAttribute("data-theme") === "dark";

  if (dark) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("vijay-portfolio-theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("vijay-portfolio-theme", "dark");
  }

  updateThemeButton();
});
