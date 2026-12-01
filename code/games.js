const { ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

const folder = path.join(__dirname, '..', 'data', 'input', 'platforms');

ipcMain.handle('games:list', async (event, platform) => {
  return JSON.parse(await fs.readFile(path.join(folder, `${platform}.json`), 'utf8'));
});
