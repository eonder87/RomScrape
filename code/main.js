const { app, BrowserWindow, Menu } = require('electron');
const path = require('node:path');
require('./platforms');
require('./roms');
require('./games');
require('./romgroups');
require('./output');
require('./mame');

Menu.setApplicationMenu(null);

function createWindow() {
  const win = new BrowserWindow({
    width: 1920,
    height: 1080,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.maximize();
  win.loadFile(path.join(__dirname, 'ui', 'interface.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => app.quit());
