const { ipcMain } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const format = require('./format');

const folder = path.join(__dirname, '..', 'data', 'output');
const filePath = platform => path.join(folder, `${platform}.json`);

ipcMain.handle('output:load', (event, platform) => {
  const file = filePath(platform);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
});

// Yarım kalan yazma eski kaydı bozmasın diye önce geçici dosyaya yazılır
ipcMain.handle('output:save', (event, platform, entries) => {
  const file = filePath(platform);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(`${file}.tmp`, format(entries));
  fs.renameSync(`${file}.tmp`, file);
});
