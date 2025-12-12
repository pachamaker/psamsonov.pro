document.addEventListener('DOMContentLoaded', () => {
  const floatingIsland = document.getElementById('floating-island');

  const toggleFloatingIsland = () => {
    if (!floatingIsland) return;
    if (window.scrollY > 200) {
      floatingIsland.classList.add('visible');
    } else {
      floatingIsland.classList.remove('visible');
    }
  };

  toggleFloatingIsland();
  window.addEventListener('scroll', toggleFloatingIsland, { passive: true });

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
});
