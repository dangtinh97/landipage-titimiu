"use strict";

const languageKey = "titimiu.website.language";
let savedLanguage = "";
try {
  savedLanguage = localStorage.getItem(languageKey) || "";
} catch (_) {
  savedLanguage = "";
}
const browserLanguage = (navigator.language || "").toLowerCase();
const initialLanguage = savedLanguage || (browserLanguage.startsWith("vi") ? "vi" : "en");

function setLanguage(language) {
  const selected = language === "en" ? "en" : "vi";
  document.documentElement.lang = selected;
  document.querySelectorAll("[data-lang]").forEach((element) => {
    element.hidden = element.dataset.lang !== selected;
  });
  document.querySelectorAll("[data-language-toggle]").forEach((button) => {
    button.textContent = selected === "vi" ? "EN" : "VI";
    button.setAttribute(
      "aria-label",
      selected === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt",
    );
  });
  try {
    localStorage.setItem(languageKey, selected);
  } catch (_) {
    // Keep the current page usable when browser storage is disabled.
  }
}

document.querySelectorAll("[data-language-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(document.documentElement.lang === "vi" ? "en" : "vi");
  });
});
setLanguage(initialLanguage);

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.16 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}
