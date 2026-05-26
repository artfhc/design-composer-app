(function() {
  var KEY = 'composerAlgo:theme';
  var memoryTheme = 'dark';

  function safeGetStoredTheme() {
    try {
      return localStorage.getItem(KEY);
    } catch (_) {
      return null;
    }
  }

  function safeSetStoredTheme(theme) {
    try {
      localStorage.setItem(KEY, theme);
    } catch (_) {
      // Storage may be unavailable in embedded/sandboxed contexts.
    }
  }

  function normalize(theme) {
    return theme === 'light' ? 'light' : 'dark';
  }

  function get() {
    var stored = safeGetStoredTheme();
    if (stored) memoryTheme = normalize(stored);
    return normalize(memoryTheme);
  }

  function apply(t) {
    var next = normalize(t);
    memoryTheme = next;
    document.documentElement.setAttribute('data-theme', next);
  }

  function toggle() {
    var next = get() === 'dark' ? 'light' : 'dark';
    safeSetStoredTheme(next);
    apply(next);
    return next;
  }
  apply(get());
  window.addEventListener('storage', function(e) {
    if (e.key === KEY) apply(e.newValue || 'dark');
  });
  window.ComposerTheme = { toggle: toggle, get: get };
})();
