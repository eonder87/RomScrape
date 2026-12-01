const { ipcMain } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

const folder = path.join(__dirname, '..', 'data', 'input', 'roms');
const extensions = ['.json', '.txt'];

ipcMain.handle('roms:list', async () => {
  const entries = await fs.readdir(folder, { withFileTypes: true });
  const sources = entries.filter(entry => entry.isDirectory());
  return Promise.all(sources.map(async ({ name }) => {
    const files = await fs.readdir(path.join(folder, name));
    return { name, files: files.filter(file => extensions.includes(path.extname(file))) };
  }));
});
