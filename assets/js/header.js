document.addEventListener('DOMContentLoaded', () => {
  const timeSelectors = ['#local-time', '#mobile-local-time'];

  const updateLocalTime = () => {
    const now = new Date();
    const formatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    timeSelectors.forEach((selector) => {
      const el = document.querySelector(selector);
      if (el) {
        el.textContent = formatted;
      }
    });
  };

  updateLocalTime();
  setInterval(updateLocalTime, 1000);

  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');

  const toggleMobileMenu = () => {
    if (!mobileMenu) return;
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    } else {
      mobileMenu.classList.add('hidden');
      document.body.style.overflow = '';
    }
  };

  if (mobileMenuButton && mobileMenuClose && mobileMenu) {
    mobileMenuButton.addEventListener('click', toggleMobileMenu);
    mobileMenuClose.addEventListener('click', toggleMobileMenu);
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', toggleMobileMenu);
    });
  }
});
