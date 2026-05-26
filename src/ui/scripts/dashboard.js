'use strict';

(function () {
  /**
   * Renders the Dashboard panel content.
   */
  function initDashboard() {
    var panel = document.getElementById('panel-dashboard');
    if (!panel) return;

    panel.innerHTML =
      '<div class="panel-header">' +
        '<h1 class="panel-title">Dashboard</h1>' +
      '</div>' +
      '<div class="dashboard-welcome">' +
        '<p class="dashboard-tagline">' +
          'Load a roster file to begin editing, or navigate to a section using the sidebar.' +
        '</p>' +
        '<div class="dashboard-cards">' +
          '<div class="stat-card">' +
            '<span class="stat-label">Version</span>' +
            '<span class="stat-value mono">v0.1.0</span>' +
          '</div>' +
          '<div class="stat-card">' +
            '<span class="stat-label">Phase</span>' +
            '<span class="stat-value mono">1 — Foundation</span>' +
          '</div>' +
          '<div class="stat-card">' +
            '<span class="stat-label">File</span>' +
            '<span class="stat-value mono">None loaded</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  document.addEventListener('DOMContentLoaded', initDashboard);
})();
