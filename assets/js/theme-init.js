(() => {
  const root = document.documentElement;
  if (!root) return;

  let storedTheme = null;
  try {
    storedTheme = localStorage.getItem('color-theme');
  } catch (error) {
    storedTheme = null;
  }

  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const shouldUseDark = storedTheme ? storedTheme === 'dark' : prefersDark;

  if (shouldUseDark) {
    root.classList.add('dark');
    root.classList.remove('light');
  } else {
    root.classList.add('light');
    root.classList.remove('dark');
  }
})();
