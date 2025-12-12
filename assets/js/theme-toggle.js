document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const html = document.documentElement;
  const moonIcon = toggle.querySelector('[data-theme-icon="moon"]');
  const sunIcon = toggle.querySelector('[data-theme-icon="sun"]');

  const setStorage = (value) => {
    try {
      localStorage.setItem('color-theme', value);
    } catch (error) {
      // storage might be unavailable (Safari private mode, etc.)
    }
  };

  const applyTheme = (mode) => {
    if (mode === 'light') {
      html.classList.remove('dark');
      html.classList.add('light');
      setStorage('light');
      moonIcon?.classList.remove('hidden');
      sunIcon?.classList.add('hidden');
    } else {
      html.classList.add('dark');
      html.classList.remove('light');
      setStorage('dark');
      moonIcon?.classList.add('hidden');
      sunIcon?.classList.remove('hidden');
    }
  };

  let storedTheme = null;
  try {
    storedTheme = localStorage.getItem('color-theme');
  } catch (error) {
    storedTheme = null;
  }

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(storedTheme ? storedTheme : (prefersDark ? 'dark' : 'light'));

  toggle.addEventListener('click', () => {
    const isDark = html.classList.contains('dark');
    applyTheme(isDark ? 'light' : 'dark');
  });
});
