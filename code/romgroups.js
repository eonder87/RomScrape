const { ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

const folder = path.join(__dirname, '..', 'data', 'input', 'roms');

// Her satır bir ROM, boş satır yeni grup
function parseTxt(text) {
  return text
    .split(/(?:\r?\n[ \t]*){2,}/)
    .map(group => group.split(/\r?\n/).map(line => line.trim()).filter(Boolean))
    .filter(group => group.length);
}

function parseJson(text) {
  return JSON.parse(text).map(rom => [rom.name]);
}

ipcMain.handle('romgroups:list', async (event, file) => {
  const text = await fs.readFile(path.join(folder, file), 'utf8');
  return path.extname(file) === '.json' ? parseJson(text) : parseTxt(text);
});
