document.getElementById("back").addEventListener("click", () => {
  location.href = "../../interface.html";
});

function bindSelect(id, get, set) {
  const select = document.getElementById(id);
  select.value = get();
  select.addEventListener("change", () => set(select.value));
}

bindSelect("theme", getTheme, setTheme);
bindSelect("language", getLanguage, setLanguage);
bindSelect("zoom", getZoom, setZoom);
