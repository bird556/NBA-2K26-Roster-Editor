'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  /**
   * Fetches the mock player list from the main process.
   * @returns {Promise<Player[]>}
   */
  getMockPlayers: () => ipcRenderer.invoke('roster:getMockPlayers'),

  /**
   * Fetches application settings from the main process.
   * @returns {Promise<{ settings: Object }>}
   */
  getSettings: () => ipcRenderer.invoke('settings:get'),
});
