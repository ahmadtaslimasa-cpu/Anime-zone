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


// Keep every anime poster visually available when an external image host fails.
function createPosterFallback(label) {
  const safeLabel = String(label || "ANIME").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const words = safeLabel.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    if ((line + " " + word).trim().length > 16 && line) {
      lines.push(line);
      line = word;
    } else {
      line = (line + " " + word).trim();
    }
  });
  if (line) lines.push(line);
  const title = lines.slice(0, 3).map((part, index) =>
    '<text x="250" y="' + (355 + index * 58) + '" text-anchor="middle" class="title">' + part + '</text>'
  ).join("");
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#29214f"/><stop offset=".52" stop-color="#111a32"/><stop offset="1" stop-color="#090b16"/></linearGradient><radialGradient id="r"><stop stop-color="#9b7bff" stop-opacity=".7"/><stop offset="1" stop-color="#9b7bff" stop-opacity="0"/></radialGradient></defs><rect width="500" height="750" fill="url(#g)"/><circle cx="390" cy="145" r="220" fill="url(#r)"/><circle cx="90" cy="610" r="190" fill="#5ce1e6" opacity=".10"/><path d="M0 520L500 180M-30 680L500 330" stroke="#fff" stroke-opacity=".09" stroke-width="2"/><rect x="28" y="28" width="444" height="694" rx="18" fill="none" stroke="#ffffff" stroke-opacity=".22"/><text x="250" y="95" text-anchor="middle" fill="#5ce1e6" font-family="Arial,sans-serif" font-size="17" font-weight="700" letter-spacing="7">ANIME ZONE</text><path d="M170 125H330" stroke="#9b7bff" stroke-width="3"/><g fill="#fff" font-family="Arial,sans-serif" font-size="39" font-weight="800">' + title + '</g><text x="250" y="600" text-anchor="middle" fill="#c6baff" font-family="Arial,sans-serif" font-size="13" letter-spacing="5">POSTER PREVIEW</text><text x="250" y="650" text-anchor="middle" fill="#ffffff" fill-opacity=".5" font-family="Arial,sans-serif" font-size="11" letter-spacing="3">ANIME · DISCOVER · EXPLORE</text></svg>';
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

document.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  const isPoster = image.matches(".anime-poster-image, .featured-anime-poster img, .detail-poster");
  if (!isPoster || image.dataset.posterFallback === "true") return;
  image.dataset.posterFallback = "true";
  image.src = createPosterFallback(image.alt || "Anime");
  image.classList.add("poster-fallback-active");
}, true);
