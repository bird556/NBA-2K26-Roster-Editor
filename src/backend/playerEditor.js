'use strict';

/**
 * Returns all players from an in-memory roster.
 *
 * @param {Object} rosterData - Parsed roster object.
 * @returns {Promise<Player[]>} Array of player objects.
 * @throws {Error} If rosterData is invalid.
 */
async function getAllPlayers(rosterData) {
  try {
    if (!rosterData || !Array.isArray(rosterData.players)) {
      throw new Error('rosterData.players is missing or not an array');
    }
    // TODO(phase-3): return real player list from parsed buffer
    return rosterData.players;
  } catch (err) {
    throw new Error(`getAllPlayers: ${err.message}`);
  }
}

/**
 * Updates a single player's field in the in-memory roster.
 *
 * @param {Object} rosterData - Parsed roster object (mutated in place).
 * @param {number} playerId - ID of the player to update.
 * @param {string} field - Dot-notation field path, e.g. "attributes.speed".
 * @param {*} value - New value to assign.
 * @returns {Promise<Object>} The updated player object.
 * @throws {Error} If the player is not found or the field is invalid.
 */
async function updatePlayerField(rosterData, playerId, field, value) {
  try {
    if (!rosterData || !Array.isArray(rosterData.players)) {
      throw new Error('rosterData.players is missing or not an array');
    }
    const player = rosterData.players.find(p => p.id === playerId);
    if (!player) {
      throw new Error(`player with id ${playerId} not found`);
    }
    // TODO(phase-3): validate field path against known player schema
    // TODO(phase-3): bounds-check numeric attribute values (0–99)
    // TODO(phase-3): mark rosterData as dirty so the writer knows to flush
    const keys = field.split('.');
    let target = player;
    for (let i = 0; i < keys.length - 1; i++) {
      if (typeof target[keys[i]] !== 'object' || target[keys[i]] === null) {
        throw new Error(`field path "${field}" is invalid at segment "${keys[i]}"`);
      }
      target = target[keys[i]];
    }
    target[keys[keys.length - 1]] = value;
    return player;
  } catch (err) {
    throw new Error(`updatePlayerField: ${err.message}`);
  }
}

module.exports = { getAllPlayers, updatePlayerField };
