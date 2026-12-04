const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

const DERIV_CHARTS_URL = 'https://charts.deriv.com';

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 960,
    minHeight: 600,
    backgroundColor: '#131722',
    title: 'OpenChart — Free TradingView Desktop',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      partition: 'persist:openchart',
    },
  });

  // Load full TradingView Charting Library via charts.deriv.com (supports favorite drawing tools + persistent drawings)
  win.loadURL(DERIV_CHARTS_URL);

  const menu = Menu.buildFromTemplate([
    {
      label: 'Charts',
      submenu: [
        {
          label: 'Deriv Charts (Full Drawing Tools & Favorites)',
          click: () => win.loadURL(DERIV_CHARTS_URL),
        },
        {
          label: 'OpenChart Local Widget',
          click: () => win.loadFile(path.join(__dirname, 'index.html')),
        },
        { type: 'separator' },
        { role: 'reload' },
        { role: 'forceReload' },
        { type: 'separator' },
        { role: 'quit' },
      ],
    },
    {
      label: 'View',
      submenu: [
        { role: 'togglefullscreen' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { role: 'resetZoom' },
      ],
    },
  ]);
  Menu.setApplicationMenu(menu);

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
