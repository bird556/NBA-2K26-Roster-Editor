'use strict';

/**
 * Returns all teams from an in-memory roster.
 *
 * @param {Object} rosterData - Parsed roster object.
 * @returns {Promise<Team[]>} Array of team objects.
 * @throws {Error} If rosterData is invalid.
 */
async function getAllTeams(rosterData) {
  try {
    if (!rosterData || !Array.isArray(rosterData.teams)) {
      throw new Error('rosterData.teams is missing or not an array');
    }
    // TODO(phase-4): return real team list from parsed buffer
    return rosterData.teams;
  } catch (err) {
    throw new Error(`getAllTeams: ${err.message}`);
  }
}

/**
 * Moves a player from one team to another in the in-memory roster.
 *
 * @param {Object} rosterData - Parsed roster object (mutated in place).
 * @param {number} playerId - ID of the player to move.
 * @param {number} toTeamId - ID of the destination team.
 * @returns {Promise<Object>} The updated player object.
 * @throws {Error} If the player or destination team is not found.
 */
async function tradePlayer(rosterData, playerId, toTeamId) {
  try {
    if (!rosterData || !Array.isArray(rosterData.players)) {
      throw new Error('rosterData.players is missing or not an array');
    }
    const player = rosterData.players.find(p => p.id === playerId);
    if (!player) throw new Error(`player with id ${playerId} not found`);
    const team = rosterData.teams.find(t => t.id === toTeamId);
    if (!team) throw new Error(`team with id ${toTeamId} not found`);
    // TODO(phase-4): implement real trade logic — update depth charts, cap figures
    player.teamId = toTeamId;
    player.teamAbbr = team.abbr;
    return player;
  } catch (err) {
    throw new Error(`tradePlayer: ${err.message}`);
  }
}

module.exports = { getAllTeams, tradePlayer };
