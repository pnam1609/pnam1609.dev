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

  // Sync latest AG Account Switcher version from GitHub Releases (10m session cache + static fallback)
  var RELEASE_API = 'https://api.github.com/repos/pnam1609/ag-account-switcher/releases/latest';
  var RELEASE_CACHE_KEY = 'pnam1609-ag-release-v1';
  var RELEASE_CACHE_TTL_MS = 10 * 60 * 1000;
  var RELEASE_TAG_RE = /^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
  var RELEASE_URL_PREFIX = 'https://github.com/pnam1609/ag-account-switcher/releases/tag/';
  var versionNodes = document.querySelectorAll('[data-ag-version]');
  var releaseLinks = document.querySelectorAll('[data-ag-release-link]');

  function applyRelease(tag, url) {
    if (typeof tag !== 'string' || !RELEASE_TAG_RE.test(tag)) return;
    versionNodes.forEach(function (node) {
      node.textContent = tag;
    });
    if (typeof url === 'string' && url.indexOf(RELEASE_URL_PREFIX) === 0) {
      releaseLinks.forEach(function (link) {
        link.setAttribute('href', url);
      });
    }
  }

  function syncLatestRelease() {
    if (!versionNodes.length || typeof fetch !== 'function') return;
    try {
      var raw = sessionStorage.getItem(RELEASE_CACHE_KEY);
      if (raw) {
        var cached = JSON.parse(raw);
        if (
          cached &&
          typeof cached.ts === 'number' &&
          Date.now() - cached.ts < RELEASE_CACHE_TTL_MS &&
          typeof cached.tag === 'string' &&
          RELEASE_TAG_RE.test(cached.tag)
        ) {
          applyRelease(cached.tag, cached.url);
          return;
        }
      }
    } catch (e) {
      // Ignore storage access or parse errors
    }

    fetch(RELEASE_API, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (!data || typeof data.tag_name !== 'string' || !RELEASE_TAG_RE.test(data.tag_name)) {
          return;
        }
        var safeUrl =
          typeof data.html_url === 'string' && data.html_url.indexOf(RELEASE_URL_PREFIX) === 0
            ? data.html_url
            : '';
        applyRelease(data.tag_name, safeUrl);
        try {
          sessionStorage.setItem(
            RELEASE_CACHE_KEY,
            JSON.stringify({ tag: data.tag_name, url: safeUrl, ts: Date.now() }),
          );
        } catch (e) {
          // Ignore storage quota errors
        }
      })
      .catch(function () {
        // Keep static HTML fallback silently on offline / rate-limit errors
      });
  }

  syncLatestRelease();
})();
