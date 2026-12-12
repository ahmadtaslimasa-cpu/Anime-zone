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

// Load anime cover artwork from the Jikan (MyAnimeList) public anime database.
async function loadAnimePosters() {
  const cards = [...document.querySelectorAll(".anime-item")];
  for (const card of cards) {
    const poster = card.querySelector(".anime-poster");
    const title = card.querySelector(".anime-info h3");
    if (!poster || !title) continue;
    // Keep the curated poster already in the card; do not append a duplicate.
    if (poster.querySelector(".anime-poster-image")) continue;
    try {
      const endpoint = "https://api.jikan.moe/v4/anime?q=" +
        encodeURIComponent(title.textContent.trim()) + "&limit=1&sfw";
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error("Poster service unavailable");
      const result = await response.json();
      const imageUrl = result.data?.[0]?.images?.jpg?.large_image_url ||
        result.data?.[0]?.images?.jpg?.image_url;
      if (!imageUrl) continue;
      const image = document.createElement("img");
      image.className = "anime-poster-image";
      image.src = imageUrl;
      image.alt = title.textContent.trim() + " official key visual";
      image.loading = "lazy";
      image.referrerPolicy = "no-referrer";
      image.onerror = () => image.remove();
      poster.prepend(image);
    } catch (error) {
      // Keep the designed gradient poster as a graceful fallback.
    }
    // Stay within the public API's request rate limit.
    await new Promise(resolve => setTimeout(resolve, 400));
  }
}

loadAnimePosters();
