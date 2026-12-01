const romArea = document.getElementById("romlist");
const romBatchSize = 200;
let shownGroups = [];

function createRomGroup(group) {
  const box = document.createElement("div");
  box.className = "romgroup";
  box.append(...createRomLines(group));
  box.hidden = isMatched(group);
  makeDraggable(box, group);
  return box;
}

function addRomGroups() {
  const start = romArea.children.length;
  romArea.append(...shownGroups.slice(start, start + romBatchSize).map(createRomGroup));
}

function fillRomGroups() {
  while (romArea.children.length < shownGroups.length
    && romArea.scrollHeight - romArea.scrollTop - romArea.clientHeight < 1000) addRomGroups();
}

function showRomGroups(groups) {
  shownGroups = groups;
  romArea.replaceChildren();
  romArea.scrollTop = 0;
  fillRomGroups();
}

function refreshRomGroups() {
  [...romArea.children].forEach((box, index) => {
    box.hidden = isMatched(shownGroups[index]);
  });
  fillRomGroups();
}

romArea.addEventListener("scroll", fillRomGroups);
