function isChd(name) {
  return name.endsWith(".chd");
}

function createSpan(className, text) {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  return span;
}

function createRomLine(name) {
  const line = document.createElement("div");
  line.className = "romline";
  line.append(createSpan("romname", name));
  const cpp = getCpp(name);
  if (cpp) line.append(createSpan("cpp", cpp));
  return line;
}

function createRomTitle(text) {
  const title = document.createElement("div");
  title.className = "romtitle";
  title.textContent = text;
  return title;
}

// CHD'si olan grup CHD ve ROM başlıklarıyla ikiye ayrılır
function createRomLines(group) {
  const chds = group.filter(isChd);
  const roms = group.filter(name => !isChd(name));
  if (!chds.length) return roms.map(createRomLine);
  const lines = [createRomTitle("CHD"), ...chds.map(createRomLine)];
  if (roms.length) lines.push(createRomTitle("ROM"), ...roms.map(createRomLine));
  return lines;
}
