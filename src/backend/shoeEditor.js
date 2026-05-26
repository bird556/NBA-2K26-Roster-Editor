'use strict';

/**
 * Returns the shoe assignment for a single player.
 *
 * @param {Object} player - Player object from the roster.
 * @returns {Promise<Object>} Shoe data { shoeId, brand, model }.
 * @throws {Error} If the player object is invalid.
 */
async function getPlayerShoe(player) {
  try {
    if (!player || typeof player !== 'object') {
      throw new Error('player must be a non-null object');
    }
    // TODO(phase-5): look up brand and model from shoe ID in shoe database
    // TODO(phase-5): parse shoeId from binary buffer at confirmed offset
    return {
      shoeId: player.shoeId || 0,
      brand: 'Unknown',  // TODO(phase-5): resolve from shoe catalogue
      model: 'Unknown',  // TODO(phase-5): resolve from shoe catalogue
    };
  } catch (err) {
    throw new Error(`getPlayerShoe: ${err.message}`);
  }
}

/**
 * Assigns a shoe to a player by shoe ID.
 *
 * @param {Object} player - Player object (mutated in place).
 * @param {number} shoeId - Numeric shoe ID from the 2K26 shoe catalogue.
 * @returns {Promise<Object>} The updated player object.
 * @throws {Error} If shoeId is not a non-negative integer.
 */
async function setPlayerShoe(player, shoeId) {
  try {
    if (!player || typeof player !== 'object') {
      throw new Error('player must be a non-null object');
    }
    if (!Number.isInteger(shoeId) || shoeId < 0) {
      throw new Error(`shoeId must be a non-negative integer, got: ${shoeId}`);
    }
    // TODO(phase-5): validate shoeId against known shoe catalogue
    // TODO(phase-5): write shoeId to binary buffer at confirmed offset
    player.shoeId = shoeId;
    return player;
  } catch (err) {
    throw new Error(`setPlayerShoe: ${err.message}`);
  }
}

module.exports = { getPlayerShoe, setPlayerShoe };
