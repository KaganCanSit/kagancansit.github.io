// Applies the theme before the first paint (loaded without defer in <head>).
// The saved choice wins; without one, the operating system setting is used.
// Called again from assets/js/site.js when the toggle is used.
window.applyTheme = (isDark) => {
  if (isDark === undefined) {
    let saved = null;
    try {
      saved = localStorage.getItem('dark-mode-state');
    } catch {
      // Storage blocked by the browser: fall back to the system setting.
    }
    isDark = saved === null
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : saved === '1';
  }
  document.documentElement.classList.toggle('dark-mode', isDark);
  document.querySelector('.color-mode')?.setAttribute('aria-pressed', String(isDark));
};

window.applyTheme();
// Back/forward navigation can restore a page with an outdated theme.
window.addEventListener('pageshow', () => window.applyTheme());
