const platform = document.getElementById("platform");
const rom = document.getElementById("rom");
api.listPlatforms().then(names => {
  names.forEach(name => platform.add(new Option(name, name)));
});
api.listRoms().then(sources => {
  sources.forEach(source => {
    const group = document.createElement("optgroup");
    group.label = source.name;
    source.files.forEach(file => group.append(new Option(file, `${source.name}/${file}`)));
    rom.add(group);
  });
});
const filter = document.getElementById("filter");
let games = [];
let otherEntries = [];
function setGames(list, others) {
  games = list;
  otherEntries = others;
  showGames(filterGames(games, filter.value));
  refreshMatches();
}
platform.addEventListener("change", async () => {
  const name = platform.value;
  setGames([], []);
  if (!name) return;
  try {
    const [list, entries] = await Promise.all([api.listGames(name), api.loadOutput(name), cppReady]);
    if (platform.value === name) setGames(list, applyOutput(list, entries));
  } catch (error) {
    alert(`${texts[getLanguage()].loadFailed}\n${error.message}`);
  }
});
async function save() {
  try {
    await api.saveOutput(platform.value, [...createOutput(games), ...otherEntries]);
  } catch (error) {
    alert(`${texts[getLanguage()].saveFailed}\n${error.message}`);
  }
}
gamesArea.addEventListener("statchange", save);
gamesArea.addEventListener("lockchange", save);
gamesArea.addEventListener("romschange", save);
function refreshMatches() {
  updateMatches(games);
  refreshRomGroups();
}
gamesArea.addEventListener("romschange", refreshMatches);
const romFilter = document.getElementById("romfilter");
let romGroups = [];
rom.addEventListener("change", async () => {
  const file = rom.value;
  const groups = file ? await api.listRomGroups(file) : [];
  await cppReady;
  if (rom.value !== file) return;
  romGroups = groups;
  showRomGroups(filterRomGroups(romGroups, romFilter.value));
});
romFilter.addEventListener("input", () => showRomGroups(filterRomGroups(romGroups, romFilter.value)));
filter.addEventListener("input", () => showGames(filterGames(games, filter.value)));
document.getElementById("settings").addEventListener("click", () => {
  location.href = "pages/settings/settings.html";
});
