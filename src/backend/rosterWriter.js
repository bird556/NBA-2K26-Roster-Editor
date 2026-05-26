'use strict';

/**
 * Serialises a structured roster object back into a raw binary buffer.
 *
 * @param {Object} rosterData - Roster object matching the shape from rosterParser.
 * @returns {Promise<Buffer>} Binary buffer ready to be written to disk.
 * @throws {Error} If rosterData is missing required fields.
 */
async function writeRoster(rosterData) {
  try {
    if (!rosterData || typeof rosterData !== 'object') {
      throw new Error('rosterData must be a non-null object');
    }
    // TODO(phase-3): allocate output buffer of correct size
    // TODO(phase-3): write magic header bytes at offset 0x0000
    // TODO(phase-3): write player records at confirmed offsets
    // TODO(phase-3): write team records at confirmed offsets
    // TODO(phase-3): recalculate and write any checksums
    throw new Error('writeRoster: real serialisation not yet implemented');
  } catch (err) {
    throw new Error(`writeRoster: ${err.message}`);
  }
}

module.exports = { writeRoster };
