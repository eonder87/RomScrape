const statValues = {
  Stat: [null, "green", "red"],
  Superstat: [null, "blue"]
};

function showStat(button, game, name) {
  const value = game[name] ?? null;
  button.textContent = value ?? name;
  button.dataset.value = value ?? "";
}

function createStatButton(game, name) {
  const button = createButton(name);
  button.className = name.toLowerCase();
  button.title = name;
  showStat(button, game, name);
  button.addEventListener("click", () => {
    const values = statValues[name];
    game[name] = values[(values.indexOf(game[name] ?? null) + 1) % values.length];
    showStat(button, game, name);
    gamesArea.dispatchEvent(new Event("statchange"));
  });
  return button;
}
