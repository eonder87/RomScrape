const { ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

const folder = path.join(__dirname, '..', 'data', 'input', 'platforms');

ipcMain.handle('platforms:list', async () => {
  const files = await fs.readdir(folder);
  return files
    .filter(file => path.extname(file) === '.json')
    .map(file => path.basename(file, '.json'));
});
