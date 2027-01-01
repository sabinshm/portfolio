const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const toggleIcon = themeToggle.querySelector(".toggle-icon");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  toggleIcon.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeMeta.setAttribute("content", isDark ? "#101a30" : "#fff1f2");
  localStorage.setItem("sabine-portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("sabine-portfolio-theme");
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
const header = document.querySelector(".topbar");

let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll < 80) {
    header.classList.remove("hidden");
  } 
  else if (currentScroll > lastScroll + 5) {
    // Scrolling down: hide header
    header.classList.add("hidden");
  } 
  else if (currentScroll < lastScroll - 5) {
    // Scrolling up: show header
    header.classList.remove("hidden");
  }

  lastScroll = currentScroll;
});
function checkAnswer(answer) {

    const result = document.getElementById("quiz-result");

    if (answer === 16) {
        result.textContent = "Correct! 5 + 3 = 8, and 8 × 2 = 16.";
        result.className = "correct-answer";
    } else {
        result.textContent = "Not quite! Try calculating it step by step.";
        result.className = "wrong-answer";
    }

}

function generateColor() {

    const color =
        "#" + Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0");

    const preview = document.getElementById("colorPreview");

    preview.style.backgroundColor = color;
    preview.textContent = color.toUpperCase();

}
