(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('themeToggle');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(next, persist) {
    root.setAttribute('data-theme', next);
    if (themeBtn) {
      var isLight = next === 'light';
      themeBtn.setAttribute('aria-pressed', String(isLight));
      themeBtn.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark theme' : 'Switch to light theme',
      );
      themeBtn.title = isLight ? 'Switch to Dark Modern' : 'Switch to Light Modern';
    }
    if (persist) {
      try {
        localStorage.setItem('pnam1609-theme', next);
      } catch (e) {
        // Ignore storage errors in restricted environments
      }
    }
  }

  applyTheme(currentTheme(), false);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(currentTheme() === 'light' ? 'dark' : 'light', true);
    });
  }

  // Interactive preview tab switcher (for narrow/mobile viewports where 1 panel shows at a time)
  var previewTabs = document.querySelectorAll('[data-preview-tab]');
  var previewPanels = document.querySelectorAll('[data-preview-panel]');

  previewTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-preview-tab');
      previewTabs.forEach(function (btn) {
        var active = btn.getAttribute('data-preview-tab') === target;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      previewPanels.forEach(function (panel) {
        var active = panel.getAttribute('data-preview-panel') === target;
        panel.classList.toggle('is-mobile-active', active);
      });
    });
  });
})();
