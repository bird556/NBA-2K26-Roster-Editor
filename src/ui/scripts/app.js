'use strict';

(function () {
  /**
   * Initialises sidebar navigation — wires click handlers so each item
   * swaps the active panel and highlights the active nav item.
   */
  function initSidebar() {
    const navItems = document.querySelectorAll('.sidebar-item');
    const panels   = document.querySelectorAll('.panel');

    navItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const target = item.dataset.panel;
        if (!target) return;

        navItems.forEach(function (i) { i.classList.remove('active'); });
        panels.forEach(function (p)   { p.classList.remove('active'); });

        item.classList.add('active');

        const panel = document.getElementById('panel-' + target);
        if (panel) panel.classList.add('active');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', initSidebar);
})();
