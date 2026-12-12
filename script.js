const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
const languageToggle = document.querySelector("#languageToggle");

function setLanguage(language) {
  const isEnglish = language === "en";
  document.documentElement.lang = isEnglish ? "en" : "fa";
  document.documentElement.dir = isEnglish ? "ltr" : "rtl";
  document.querySelectorAll("[data-fa][data-en]").forEach((element) => {
    element.innerHTML = isEnglish ? element.dataset.en : element.dataset.fa;
  });
  if (languageToggle) {
    languageToggle.textContent = isEnglish ? "فا" : "EN";
    languageToggle.setAttribute("aria-label", isEnglish ? "Switch to Persian" : "Switch to English");
  }
  if (menuToggle) {
    menuToggle.setAttribute("aria-label", isEnglish ? "Open menu" : "باز کردن منو");
  }
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    const nextLanguage = document.documentElement.lang === "fa" ? "en" : "fa";
    setLanguage(nextLanguage);
  });
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
    menuToggle.setAttribute("aria-label", isOpen
      ? (document.documentElement.lang === "en" ? "Close menu" : "بستن منو")
      : (document.documentElement.lang === "en" ? "Open menu" : "باز کردن منو"));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

setLanguage("fa");
