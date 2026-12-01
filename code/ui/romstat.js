function getRomStat(game, name) {
  game.RomStats ??= new Map();
  if (!game.RomStats.has(name)) game.RomStats.set(name, {});
  return game.RomStats.get(name);
}

function createRomStat(game, name) {
  const stat = getRomStat(game, name);
  const box = document.createElement("span");
  box.className = "romstat";
  box.append(createStatButton(stat, "Stat"), createStatButton(stat, "Superstat"));
  return box;
}

// CHD satırlarına eklenmez
function addRomStats(box, game) {
  box.querySelectorAll(".romline").forEach(line => {
    const name = line.querySelector(".romname").textContent;
    if (!isChd(name)) line.append(createRomStat(game, name));
  });
}
