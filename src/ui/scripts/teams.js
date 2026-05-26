'use strict';

(function () {
  /**
   * Renders the Teams stub panel.
   */
  function initTeams() {
    var panel = document.getElementById('panel-teams');
    if (!panel) return;

    panel.innerHTML =
      '<div class="panel-header">' +
        '<h1 class="panel-title">Teams</h1>' +
      '</div>' +
      '<div class="stub-panel">' +
        '<span class="stub-panel-label">Teams Editor</span>' +
        '<span class="stub-panel-phase">Coming in Phase 4</span>' +
      '</div>';
  }

  document.addEventListener('DOMContentLoaded', initTeams);
})();
