'use strict';

// Default Steam install path for NBA 2K26 on Windows
const DEFAULT_STEAM_PATH = 'E:\\Program Files (x86)\\Steam\\steamapps\\common\\NBA 2K26';

/**
 * Attempts to locate the NBA 2K26 installation directory.
 * Phase 1: returns a hardcoded mock path.
 * Phase 2: will check Steam registry keys and common install locations.
 *
 * @returns {Promise<string>} Absolute path to the NBA 2K26 install directory.
 * @throws {Error} If the game path cannot be determined.
 */
async function findGamePath() {
  try {
    // TODO(phase-2): read HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall
    //               to find Steam library paths
    // TODO(phase-2): scan Steam library folders for NBA 2K26 appmanifest
    // TODO(phase-2): fall back to user-configured path from settings
    return DEFAULT_STEAM_PATH;
  } catch (err) {
    throw new Error(`findGamePath: ${err.message}`);
  }
}

/**
 * Returns the default roster directory relative to a given game path.
 *
 * @param {string} gamePath - Absolute path to the NBA 2K26 install directory.
 * @returns {Promise<string>} Absolute path to the roster folder.
 * @throws {Error} If gamePath is not a non-empty string.
 */
async function getRosterDir(gamePath) {
  try {
    if (typeof gamePath !== 'string' || gamePath.trim() === '') {
      throw new Error('gamePath must be a non-empty string');
    }
    const path = require('path');
    // TODO(phase-2): confirm actual roster subdirectory name in NBA 2K26
    return path.join(gamePath, 'Roster');
  } catch (err) {
    throw new Error(`getRosterDir: ${err.message}`);
  }
}

module.exports = { findGamePath, getRosterDir, DEFAULT_STEAM_PATH };
