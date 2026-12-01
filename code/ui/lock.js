const lockPaths = {
  true: "M8 11V7a4 4 0 0 1 8 0v4",
  false: "M8 11V7a4 4 0 0 1 7.5-2"
};

function createLockIcon(locked) {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="10" rx="2"/><path d="${lockPaths[locked]}"/>
  </svg>`;
}

// Kilitli oyunun ROM butonlarını kapatır
function applyLock(row, game) {
  const locked = Boolean(game.Locked);
  row.classList.toggle("locked", locked);
  row.querySelectorAll(".roms button").forEach(button => {
    button.disabled = locked;
  });
}

function createLockButton(row, game) {
  const button = createButton("");
  button.className = "lock";
  const show = () => {
    const locked = Boolean(game.Locked);
    const label = texts[getLanguage()][locked ? "unlock" : "lock"];
    button.innerHTML = createLockIcon(locked);
    button.title = label;
    button.setAttribute("aria-label", label);
    applyLock(row, game);
  };
  button.addEventListener("click", () => {
    game.Locked = !game.Locked;
    show();
    gamesArea.dispatchEvent(new Event("lockchange"));
  });
  show();
  return button;
}
