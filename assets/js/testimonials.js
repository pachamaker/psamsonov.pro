document.addEventListener('DOMContentLoaded', () => {
  const dataEl = document.getElementById('testimonials-data');
  if (!dataEl) return;

  const wrapper = document.getElementById('testimonials-card-wrapper');
  const card = document.getElementById('testimonial-card');
  const dots = document.getElementById('testimonial-dots');
  const modal = document.getElementById('testimonial-modal');
  const modalPanel = document.getElementById('testimonial-modal-panel');
  const grid = document.getElementById('testimonial-grid');
  const btnPrev = document.getElementById('testimonial-prev');
  const btnNext = document.getElementById('testimonial-next');
  const btnClose = document.getElementById('testimonial-close');
  const btnCloseFooter = document.getElementById('testimonial-close-footer');

  if (!card || !dots || !modal || !modalPanel) return;

  let testimonials = [];
  try {
    testimonials = JSON.parse(dataEl.textContent || '[]');
  } catch (error) {
    testimonials = [];
  }

  if (!Array.isArray(testimonials) || !testimonials.length) return;

  let idx = 0;
  let timer = null;
  let gridRendered = false;
  const hasMultiple = testimonials.length > 1;

  const tagClass = (type) => {
    switch (type) {
      case 'process':
        return 'testimonial-tag-process';
      case 'people':
        return 'testimonial-tag-people';
      case 'product':
        return 'testimonial-tag-product';
      case 'reliability':
        return 'testimonial-tag-reliability';
      default:
        return '';
    }
  };

  const renderDots = () => {
    if (!hasMultiple) {
      dots.innerHTML = '';
      return;
    }
    dots.innerHTML = testimonials
      .map(
        (_, i) =>
          `<button data-idx="${i}" class="w-2 h-2 rounded-full transition-all duration-300 ${
            i === idx
              ? 'bg-blue-500 dark:bg-blue-500 w-6'
              : 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-500'
          }"></button>`,
      )
      .join('');
    dots.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.stopPropagation();
        idx = Number(btn.dataset.idx);
        renderCard();
        resetTimer();
      });
    });
  };

  const renderCard = () => {
    const t = testimonials[idx];
    if (!t) return;
    card.innerHTML = `
      <div class="animate-testimonial-fade flex flex-col items-center text-center gap-5 w-full">
        <div class="text-3xl text-gray-400 dark:text-gray-500/70">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H5v6h4v8h4V9a4 4 0 0 0-4-4Zm10 0h-4v6h4v8h4V9a4 4 0 0 0-4-4Z"/></svg>
        </div>
        <p class="text-md md:text-xl leading-relaxed font-normal">"${t.quote}"</p>
        <div class="flex flex-col items-center gap-1.5">
          <div class="text-sm text-gray-400 dark:text-gray-400 font-normal">${t.author}, ${t.role}</div>
          <span class="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono border ${tagClass(t.type)}">${t.tag}</span>
        </div>
      </div>
    `;
    renderDots();
  };

  const renderGrid = () => {
    if (!grid || gridRendered) return;
    grid.innerHTML = testimonials
      .map(
        (t) => `
          <div class="testimonial-glass rounded-2xl border border-gray-800 p-6 flex flex-col gap-4 h-full transition duration-300 hover:border-blue-500/40">
            <div class="flex items-start justify-between gap-3">
              <div class="text-2xl text-gray-400 dark:text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H5v6h4v8h4V9a4 4 0 0 0-4-4Zm10 0h-4v6h4v8h4V9a4 4 0 0 0-4-4Z"/></svg>
              </div>
              <span class="inline-flex items-center px-2.5 py-1 rounded text-[10px] font-mono border ${tagClass(t.type)}">${t.tag}</span>
            </div>
            <p class="text-sm text-gray-300 dark:text-gray-200 leading-relaxed font-normal flex-1">${t.quote}</p>
            <div class="border-t border-gray-200 dark:border-gray-800 pt-3">
              <div class="text-sm text-gray-400 dark:text-gray-400 font-normal">${t.author}</div>
              <div class="text-sm text-gray-400 dark:text-gray-400 font-normal">${t.role}</div>
            </div>
          </div>
        `,
      )
      .join('');
    gridRendered = true;
  };

  const next = () => {
    idx = (idx + 1) % testimonials.length;
    renderCard();
  };

  const prev = () => {
    idx = (idx - 1 + testimonials.length) % testimonials.length;
    renderCard();
  };

  const startTimer = () => {
    if (!hasMultiple) return;
    clearInterval(timer);
    timer = setInterval(next, 5500);
  };

  const resetTimer = () => {
    if (!hasMultiple) return;
    clearInterval(timer);
    startTimer();
  };

  const pauseTimer = () => {
    if (timer) clearInterval(timer);
  };

  const openModal = () => {
    renderGrid();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('testimonial-modal-open');
    requestAnimationFrame(() => {
      modalPanel.classList.remove('opacity-0', 'scale-95', 'translate-y-4');
      modalPanel.classList.add('opacity-100', 'scale-100', 'translate-y-0');
    });
  };

  const closeModal = () => {
    modalPanel.classList.remove('opacity-100', 'scale-100', 'translate-y-0');
    modalPanel.classList.add('opacity-0', 'scale-95', 'translate-y-4');
    setTimeout(() => {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      document.body.classList.remove('testimonial-modal-open');
    }, 250);
  };

  if (btnNext) {
    btnNext.addEventListener('click', (event) => {
      event.stopPropagation();
      next();
      resetTimer();
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', (event) => {
      event.stopPropagation();
      prev();
      resetTimer();
    });
  }

  if (wrapper) {
    wrapper.addEventListener('mouseenter', () => pauseTimer());
    wrapper.addEventListener('mouseleave', () => startTimer());
    wrapper.addEventListener('click', openModal);
    wrapper.addEventListener('keypress', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openModal();
      }
    });
  }

  [btnClose, btnCloseFooter].forEach((button) => {
    button?.addEventListener('click', closeModal);
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  renderCard();
  startTimer();
});
