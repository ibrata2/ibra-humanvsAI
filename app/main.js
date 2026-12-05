const { app, BrowserWindow, ipcMain, shell, Menu, net } = require('electron');
const path = require('path');
function create() {
  const win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 420, title: 'IBRA HUMAN',
    icon: path.join(__dirname, '..', 'build', 'icon.png'), backgroundColor: '#0b0e22',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  Menu.setApplicationMenu(null);
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (/^https?:/.test(url)) { e.preventDefault(); shell.openExternal(url); } });
  win.loadFile(path.join(__dirname, '..', 'index.html'));
}
// reads any web page from the main process (no browser CORS limits)
ipcMain.handle('fetch-url', async (_e, url) => {
  if (!/^https?:\/\//i.test(url)) throw new Error('bad url');
  const r = await net.fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36', 'Accept-Language': 'ar,en;q=0.8' } });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return await r.text();
});
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
