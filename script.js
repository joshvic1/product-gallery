// Theme Toggle
const themeToggleBtn = document.getElementById("themeToggle");
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Fade-in animation on page load
window.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".fade-in");
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });
});
// Product Card Hover Effect
const productCards = document.querySelectorAll(".card");
productCards.forEach((card) => {
  card.addEventListener("mouseover", () => {
    card.style.transform = "scale(1.05)";
  });
  card.addEventListener("mouseout", () => {
    card.style.transform = "scale(1)";
  });
});
// Responsive Navigation Menu
const navToggle = document.getElementById("navToggle");
navToggle.addEventListener("click", () => {
  const navMenu = document.getElementById("navMenu");
  navMenu.classList.toggle("active");
});
// Smooth Scroll for Navigation Links
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);
    targetElement.scrollIntoView({ behavior: "smooth" });
  });
});
