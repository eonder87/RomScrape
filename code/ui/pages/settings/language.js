function getLanguage() {
  return localStorage.getItem("language") || "tr";
}

function setLanguage(value) {
  localStorage.setItem("language", value);
  applyLanguage();
}

function applyLanguage() {
  const words = texts[getLanguage()];
  document.documentElement.lang = getLanguage();
  document.querySelectorAll("[data-text]").forEach(el => {
    el.textContent = words[el.dataset.text];
  });
  document.querySelectorAll("[data-label]").forEach(el => {
    el.title = words[el.dataset.label];
    el.setAttribute("aria-label", words[el.dataset.label]);
  });
  document.querySelectorAll("[data-placeholder]").forEach(el => {
    el.placeholder = words[el.dataset.placeholder];
  });
}

applyLanguage();
