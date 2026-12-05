const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('ibra', { fetchUrl: (u) => ipcRenderer.invoke('fetch-url', u), desktop: true });
