function getTheme() {
  return localStorage.getItem("theme") || "dark";
}

function setTheme(value) {
  localStorage.setItem("theme", value);
  applyTheme();
}

function applyTheme() {
  document.documentElement.dataset.theme = getTheme();
}

applyTheme();
