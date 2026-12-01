function addRoms(game, group) {
  const groups = game.Roms || [];
  const existing = groups.flat();
  const added = group.filter(name => !existing.includes(name));
  if (added.length) game.Roms = [...groups, added];
}

function removeRoms(game, group) {
  game.Roms = game.Roms.filter(other => other !== group);
}

function createRemoveButton(onRemove) {
  const button = createButton("×");
  const label = texts[getLanguage()].removeRoms;
  button.className = "remove";
  button.title = label;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onRemove);
  return button;
}

function showRoms(cell, game, onRemove) {
  cell.replaceChildren(...(game.Roms || []).map(group => {
    const box = document.createElement("div");
    box.append(...createRomLines(group));
    box.querySelector(".romname").after(createRemoveButton(() => onRemove(group)));
    addRomStats(box, game);
    return box;
  }));
}
