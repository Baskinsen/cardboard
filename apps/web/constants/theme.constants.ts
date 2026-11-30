export const THEME_STORAGE_KEY = 'cardboard-theme';

export const THEME_CHANGE_EVENT = 'cardboard-theme-change';

export const THEME_REVEAL_DURATION_MS = 550;

export const THEME_INIT_SCRIPT = `(() => {
  try {
    const stored = localStorage.getItem('cardboard-theme');
    const dark = stored ? stored === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  } catch {}
})();`;
