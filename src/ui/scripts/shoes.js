'use strict';

(function () {
  /**
   * Renders the Shoes & Gear stub panel.
   */
  function initShoes() {
    var panel = document.getElementById('panel-shoes');
    if (!panel) return;

    panel.innerHTML =
      '<div class="panel-header">' +
        '<h1 class="panel-title">Shoes &amp; Gear</h1>' +
      '</div>' +
      '<div class="stub-panel">' +
        '<span class="stub-panel-label">Shoe &amp; Gear Editor</span>' +
        '<span class="stub-panel-phase">Coming in Phase 5</span>' +
      '</div>';
  }

  document.addEventListener('DOMContentLoaded', initShoes);
})();
