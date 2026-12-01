const gamesArea = document.getElementById("games");
const gamesBody = gamesArea.querySelector("tbody");
const batchSize = 200;
let shownGames = [];

function createButton(text) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  return button;
}

function createAlternateNames(names) {
  const list = document.createElement("ul");
  list.hidden = true;
  names.forEach(name => {
    const item = document.createElement("li");
    item.textContent = name;
    list.append(item);
  });
  return list;
}

function createToggle(list) {
  const button = createButton("+");
  const label = texts[getLanguage()].alternateNames;
  button.title = label;
  button.setAttribute("aria-label", label);
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    list.hidden = !list.hidden;
    button.textContent = list.hidden ? "+" : "−";
    button.setAttribute("aria-expanded", String(!list.hidden));
  });
  return button;
}

function createRow(game) {
  const row = document.createElement("tr");
  const [toggle, name, status, roms, lock] = Array.from({ length: 5 }, () => row.insertCell());
  name.append(game.Name);
  if (game.AlternateName.length) {
    const list = createAlternateNames(game.AlternateName);
    toggle.append(createToggle(list));
    name.append(list);
  }
  status.textContent = game.ReleaseType || "-";
  roms.className = "roms";
  const remove = group => {
    removeRoms(game, group);
    refresh();
  };
  const refresh = () => {
    showRoms(roms, game, remove);
    gamesArea.dispatchEvent(new Event("romschange"));
  };
  showRoms(roms, game, remove);
  makeDropTarget(row, () => !game.Locked, group => {
    addRoms(game, group);
    refresh();
  });
  lock.append(createLockButton(row, game));
  return row;
}

function addRows() {
  const start = gamesBody.rows.length;
  gamesBody.append(...shownGames.slice(start, start + batchSize).map(createRow));
}

function showGames(games) {
  shownGames = games;
  gamesBody.replaceChildren();
  gamesArea.scrollTop = 0;
  addRows();
}

gamesArea.addEventListener("scroll", () => {
  if (gamesArea.scrollHeight - gamesArea.scrollTop - gamesArea.clientHeight < 1000) addRows();
});
