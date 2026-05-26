'use strict';

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const mockData = require('./src/backend/mockData');

let mainWindow;

/**
 * Creates the main application window with secure webPreferences.
 */
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1280,
    minHeight: 800,
    backgroundColor: '#0d0d0f',
    title: 'NBA 2K26 Roster Editor',
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'src', 'ui', 'index.html'));

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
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

// IPC: roster:getMockPlayers
// Payload: none
// Response: Player[]
ipcMain.handle('roster:getMockPlayers', async () => {
  return mockData.players;
});

// IPC: settings:get
// Payload: none
// Response: { settings }
ipcMain.handle('settings:get', async () => {
  return { settings: mockData.defaultSettings };
});

// IPC: file:open — Phase 2
// IPC: file:save — Phase 2
// IPC: roster:parse — Phase 3
// IPC: roster:write — Phase 3
