'use strict';

(function () {
  var allPlayers = [];

  /**
   * Returns the CSS class for an OVR value.
   * @param {number} ovr
   * @returns {string}
   */
  function ovrClass(ovr) {
    if (ovr >= 93) return 'ovr-high';
    if (ovr >= 85) return 'ovr-mid';
    return 'ovr-low';
  }

  /**
   * Escapes a string for safe insertion into innerHTML.
   * @param {*} val
   * @returns {string}
   */
  function esc(val) {
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Builds and inserts the player table rows for the given list.
   * @param {Array} players
   * @param {HTMLElement} tbody
   */
  function renderRows(players, tbody) {
    if (players.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="8" class="state-loading">No players match your search.</td></tr>';
      return;
    }

    tbody.innerHTML = players.map(function (p, i) {
      return (
        '<tr>' +
          '<td class="col-num">' + (i + 1) + '</td>' +
          '<td class="col-name">' + esc(p.firstName) + ' ' + esc(p.lastName) + '</td>' +
          '<td class="col-pos">' + esc(p.position) + '</td>' +
          '<td class="col-team">' + esc(p.teamAbbr) + '</td>' +
          '<td class="col-ovr ' + ovrClass(p.overall) + '">' + esc(p.overall) + '</td>' +
          '<td class="col-detail">' + esc(p.height) + '</td>' +
          '<td class="col-detail">' + esc(p.weight) + ' lb</td>' +
          '<td class="col-detail">#' + esc(p.jersey) + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  /**
   * Wires the search box to filter the player table live.
   * @param {HTMLInputElement} input
   * @param {HTMLElement} tbody
   * @param {HTMLElement} countEl
   */
  function initSearch(input, tbody, countEl) {
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      var filtered = q
        ? allPlayers.filter(function (p) {
            return (
              p.firstName.toLowerCase().includes(q) ||
              p.lastName.toLowerCase().includes(q) ||
              p.teamAbbr.toLowerCase().includes(q) ||
              p.position.toLowerCase().includes(q)
            );
          })
        : allPlayers;
      countEl.textContent = filtered.length + ' player' + (filtered.length !== 1 ? 's' : '');
      renderRows(filtered, tbody);
    });
  }

  /**
   * Renders the full Players panel including toolbar and table.
   * @param {Array} players
   */
  function renderPlayersPanel(players) {
    allPlayers = players;
    var panel = document.getElementById('panel-players');
    if (!panel) return;

    panel.innerHTML =
      '<div class="panel-header">' +
        '<h1 class="panel-title">Players</h1>' +
        '<p class="panel-subtitle">Mock data — Phase 3 will connect real binary parsing.</p>' +
      '</div>' +
      '<div class="table-toolbar">' +
        '<input class="table-search" id="player-search" type="search" placeholder="Search by name, team, or position&hellip;" autocomplete="off">' +
        '<span class="table-count" id="player-count">' + players.length + ' players</span>' +
      '</div>' +
      '<div class="player-table-wrap">' +
        '<table class="player-table">' +
          '<thead>' +
            '<tr>' +
              '<th class="col-num">#</th>' +
              '<th>Name</th>' +
              '<th class="col-pos">POS</th>' +
              '<th class="col-team">Team</th>' +
              '<th class="col-ovr">OVR</th>' +
              '<th class="col-detail">Height</th>' +
              '<th class="col-detail">Weight</th>' +
              '<th class="col-detail">Jersey</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody id="player-tbody"></tbody>' +
        '</table>' +
      '</div>';

    var tbody   = document.getElementById('player-tbody');
    var search  = document.getElementById('player-search');
    var countEl = document.getElementById('player-count');

    renderRows(allPlayers, tbody);
    initSearch(search, tbody, countEl);
  }

  /**
   * Fetches mock players via IPC and bootstraps the Players panel.
   */
  async function initPlayers() {
    var panel = document.getElementById('panel-players');
    if (!panel) return;

    panel.innerHTML =
      '<div class="panel-header"><h1 class="panel-title">Players</h1></div>' +
      '<p class="state-loading">Loading players&hellip;</p>';

    try {
      var players = await window.api.getMockPlayers();
      renderPlayersPanel(players);
    } catch (err) {
      panel.innerHTML +=
        '<p class="state-error">Failed to load players: ' + esc(err.message) + '</p>';
    }
  }

  document.addEventListener('DOMContentLoaded', initPlayers);
})();
