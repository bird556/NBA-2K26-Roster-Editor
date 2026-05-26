'use strict';

/**
 * Parses a raw roster file buffer into a structured roster object.
 *
 * @param {Buffer} buffer - Raw bytes from the .ros file.
 * @returns {Promise<Object>} Parsed roster with players, teams, etc.
 * @throws {Error} If the buffer is too short or the magic header is missing.
 */
async function parseRoster(buffer) {
  try {
    if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
      throw new Error('buffer is empty or invalid');
    }
    // TODO(phase-3): verify magic header bytes at offset 0x0000
    // TODO(phase-3): detect roster file version from header
    // TODO(phase-3): parse player records at confirmed offsets
    // TODO(phase-3): parse team records at confirmed offsets
    throw new Error('real parsing not yet implemented — use roster:getMockPlayers via IPC for Phase 1');
  } catch (err) {
    throw new Error(`parseRoster: ${err.message}`);
  }
}

/**
 * Returns the detected version string from a roster buffer header.
 *
 * @param {Buffer} buffer - Raw bytes from the .ros file.
 * @returns {Promise<string>} Version string, e.g. "2K26-1.00".
 * @throws {Error} If the header cannot be read.
 */
async function detectVersion(buffer) {
  try {
    if (!Buffer.isBuffer(buffer) || buffer.length < 4) {
      throw new Error('buffer too short to detect version');
    }
    // TODO(phase-2): read version bytes from confirmed header offset
    return 'UNKNOWN';
  } catch (err) {
    throw new Error(`detectVersion: ${err.message}`);
  }
}

module.exports = { parseRoster, detectVersion };
