'use strict';

// Valid badge tiers in ascending order
const BADGE_TIERS = ['none', 'bronze', 'silver', 'gold', 'hof'];

/**
 * Returns the badge list for a single player.
 *
 * @param {Object} player - Player object from the roster.
 * @returns {Promise<Array>} Array of badge objects { name, tier }.
 * @throws {Error} If the player object is invalid.
 */
async function getPlayerBadges(player) {
  try {
    if (!player || typeof player !== 'object') {
      throw new Error('player must be a non-null object');
    }
    // TODO(phase-3): parse badge tiers from binary buffer at confirmed offsets
    return player.badges || [];
  } catch (err) {
    throw new Error(`getPlayerBadges: ${err.message}`);
  }
}

/**
 * Sets a badge tier for a player.
 *
 * @param {Object} player - Player object (mutated in place).
 * @param {string} badgeName - Name of the badge to update.
 * @param {string} tier - One of: 'none', 'bronze', 'silver', 'gold', 'hof'.
 * @returns {Promise<Object>} The updated player object.
 * @throws {Error} If the tier is not valid or the badge name is unknown.
 */
async function setPlayerBadge(player, badgeName, tier) {
  try {
    if (!player || typeof player !== 'object') {
      throw new Error('player must be a non-null object');
    }
    if (!BADGE_TIERS.includes(tier)) {
      throw new Error(`tier "${tier}" is invalid — must be one of: ${BADGE_TIERS.join(', ')}`);
    }
    // TODO(phase-3): validate badgeName against master badge list
    // TODO(phase-3): write tier to binary buffer at confirmed badge offset
    const existing = player.badges.find(b => b.name === badgeName);
    if (existing) {
      existing.tier = tier;
    } else {
      player.badges.push({ name: badgeName, tier });
    }
    return player;
  } catch (err) {
    throw new Error(`setPlayerBadge: ${err.message}`);
  }
}

module.exports = { getPlayerBadges, setPlayerBadge, BADGE_TIERS };
