document.addEventListener('DOMContentLoaded', () => {
  const floatingIsland = document.getElementById('floating-island');

  const initFloatingIsland = () => {
    if (!floatingIsland) return;
    floatingIsland.setAttribute('aria-hidden', 'true');
    const threshold = 200;
    let activated = false;

    const revealIsland = () => {
      if (floatingIsland.hasAttribute('data-floating-revealed')) {
        return;
      }
      floatingIsland.removeAttribute('aria-hidden');
      floatingIsland.style.opacity = '';
      floatingIsland.style.visibility = '';
      floatingIsland.setAttribute('data-floating-revealed', 'true');
    };

    const handleScroll = () => {
      const beyondThreshold = window.scrollY > threshold;
      if (!activated && beyondThreshold) {
        activated = true;
        revealIsland();
      }

      if (activated) {
        if (beyondThreshold) {
          floatingIsland.classList.add('visible');
        } else {
          floatingIsland.classList.remove('visible');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  };

  if (floatingIsland) {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(initFloatingIsland);
    } else {
      setTimeout(initFloatingIsland, 200);
    }
  }

  const pdfButton = document.getElementById('pdf-download');
  if (pdfButton) {
    pdfButton.addEventListener('click', () => {
      window.print();
    });
  }

  const shareButton = document.getElementById('share-button');
  if (shareButton) {
    shareButton.addEventListener('click', async () => {
      const shareUrl = shareButton.dataset.shareUrl || window.location.href;
      const shareTitle = shareButton.dataset.shareTitle || document.title;
      if (navigator.share) {
        try {
          await navigator.share({ title: shareTitle, url: shareUrl });
        } catch (error) {
          console.error('Share canceled or failed', error);
        }
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(shareUrl);
          alert('Ссылка скопирована в буфер обмена');
        } catch (error) {
          console.error('Copy failed', error);
        }
      }
    });
  }

  const accordions = document.querySelectorAll('.accordion-case');
  if (accordions.length) {
    accordions.forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        accordions.forEach((other) => {
          if (other !== item) {
            other.classList.remove('active');
          }
        });
        item.classList.toggle('active');
      });
    });
  }

  const langSwitcher = document.getElementById('language-switcher');
  if (langSwitcher) {
    langSwitcher.setAttribute('inert', '');
    langSwitcher.setAttribute('aria-hidden', 'true');
    langSwitcher.style.opacity = '0';
    langSwitcher.style.visibility = 'hidden';

    const showSwitcher = () => {
      langSwitcher.removeAttribute('inert');
      langSwitcher.removeAttribute('aria-hidden');
      langSwitcher.style.opacity = '';
      langSwitcher.style.visibility = '';
      window.removeEventListener('scroll', showSwitcher);
    };

    const scheduleDisplay = () => {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(showSwitcher, { timeout: 500 });
      } else {
        setTimeout(showSwitcher, 300);
      }
    };

    if (window.scrollY > 10) {
      showSwitcher();
    } else {
      window.addEventListener('scroll', showSwitcher, { once: true, passive: true });
      scheduleDisplay();
    }
  }

  const initLazyBlocks = () => {
    const lazyBlocks = document.querySelectorAll('[data-lazy-block]');
    if (!lazyBlocks.length) return;

    const revealBlock = (block) => {
      block.classList.add('lazy-loaded');
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.intersectionRatio > 0) {
              revealBlock(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '80px 0px' },
      );

      lazyBlocks.forEach((block) => observer.observe(block));
    } else {
      lazyBlocks.forEach(revealBlock);
    }
  };

  const initExperienceToggles = () => {
    const cards = document.querySelectorAll('[data-experience-card]');
    if (!cards.length) return;

    cards.forEach((card) => {
      const toggle = card.querySelector('[data-experience-toggle]');
      const details = card.querySelector('[data-experience-details]');
      if (!toggle || !details) {
        return;
      }

      const expandLabel = toggle.dataset.expandLabel || toggle.textContent || '';
      const collapseLabel = toggle.dataset.collapseLabel || expandLabel;
      const labelEl = toggle.querySelector('.experience-toggle-text');

      const setState = (expanded) => {
        toggle.setAttribute('aria-expanded', expanded);
        details.classList.toggle('open', expanded);
        if (labelEl) {
          labelEl.textContent = expanded ? collapseLabel : expandLabel;
        }
      };

      setState(false);

      toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        setState(!expanded);
      });
    });
  };

  initLazyBlocks();
  initExperienceToggles();
});
