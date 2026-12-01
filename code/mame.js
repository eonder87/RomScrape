const { ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

const file = path.join(__dirname, '..', 'data', 'input', 'roms', 'mame', 'mame.json');

// ROM adı → cpp
ipcMain.handle('mame:cpp', async () => {
  const roms = JSON.parse(await fs.readFile(file, 'utf8'));
  return new Map(roms.map(rom => [rom.name, rom.sourcefile]));
});
