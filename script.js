// YM_GBM starter JavaScript
// This file adds small interactive features to the homepage.

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const searchForm = document.getElementById("searchForm");
const siteSearch = document.getElementById("siteSearch");
const searchMessage = document.getElementById("searchMessage");
const currentYear = document.getElementById("currentYear");

// Show or hide the mobile navigation menu.
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile menu after a navigation link is selected.
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// This is a front-end demo search. It does not search a real database yet.
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const searchTerm = siteSearch.value.trim();

  if (searchTerm === "") {
    searchMessage.textContent = "Please type what you are looking for.";
    siteSearch.focus();
    return;
  }

  searchMessage.textContent =
    `You searched for: "${searchTerm}". Real search will be connected in a later phase.`;
});

// Automatically display the current year in the footer.
currentYear.textContent = new Date().getFullYear();
