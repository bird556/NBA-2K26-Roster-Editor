'use strict';

(function () {
  /**
   * Renders the Badges stub panel.
   */
  function initBadges() {
    var panel = document.getElementById('panel-badges');
    if (!panel) return;

    panel.innerHTML =
      '<div class="panel-header">' +
        '<h1 class="panel-title">Badges</h1>' +
      '</div>' +
      '<div class="stub-panel">' +
        '<span class="stub-panel-label">Badge Editor</span>' +
        '<span class="stub-panel-phase">Coming in Phase 3</span>' +
      '</div>';
  }

  document.addEventListener('DOMContentLoaded', initBadges);
})();
