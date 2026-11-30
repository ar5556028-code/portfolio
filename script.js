// Highlight the current section's link in the top menu while scrolling
const links = document.querySelectorAll(".nav nav a");
const sections = [...links].map(a => document.querySelector(a.getAttribute("href")));

function updateActive() {
  const y = window.scrollY + 120;
  let activeIndex = -1;
  sections.forEach((s, i) => { if (s && s.offsetTop <= y) activeIndex = i; });
  links.forEach((a, i) => {
    a.style.color = i === activeIndex ? "var(--violet)" : "";
  });
}

window.addEventListener("scroll", updateActive, { passive: true });
updateActive();

// Colour theme picker (remembers the choice if the browser allows it)
const THEMES = ["royal", "crimson", "slate", "amber"];
const swatches = document.querySelectorAll(".swatch");

function setTheme(name) {
  if (!THEMES.includes(name)) name = "royal";
  document.documentElement.setAttribute("data-theme", name);
  swatches.forEach(s => s.setAttribute("aria-pressed", String(s.dataset.theme === name)));
  try { localStorage.setItem("aman-portfolio-theme", name); } catch (e) {}
}

swatches.forEach(s => s.addEventListener("click", () => setTheme(s.dataset.theme)));
let savedTheme = "royal";
try { savedTheme = localStorage.getItem("aman-portfolio-theme") || "royal"; } catch (e) {}
setTheme(savedTheme);
