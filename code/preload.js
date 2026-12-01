const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  listPlatforms: () => ipcRenderer.invoke('platforms:list'),
  listRoms: () => ipcRenderer.invoke('roms:list'),
  listGames: platform => ipcRenderer.invoke('games:list', platform),
  listRomGroups: file => ipcRenderer.invoke('romgroups:list', file),
  loadOutput: platform => ipcRenderer.invoke('output:load', platform),
  saveOutput: (platform, entries) => ipcRenderer.invoke('output:save', platform, entries),
  listCpp: () => ipcRenderer.invoke('mame:cpp')
});
