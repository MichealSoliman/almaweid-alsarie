// Site scripts: mobile menu, hero slider, back-to-top button.
(() => {
  'use strict';

  // ---- mobile menu
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'فتح القائمة' : 'إغلاق القائمة');
      menu.classList.toggle('hidden', open);
    });
  }

  // ---- hero slider (fade)
  const slider = document.querySelector('[data-slider]');
  if (slider) {
    const slides = [...slider.querySelectorAll('[data-slide]')];
    const dots = [...slider.querySelectorAll('[data-dot]')];
    let current = 0;
    let timer;

    // hidden slides load their image only after the page has finished loading,
    // so they never compete with the first (LCP) image
    const loadSlide = (slide) => {
      slide.querySelectorAll('img[data-src]').forEach((img) => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    };
    if (document.readyState === 'complete') slides.slice(1).forEach(loadSlide);
    else window.addEventListener('load', () => slides.slice(1).forEach(loadSlide), { once: true });

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      loadSlide(slides[current]);
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('opacity-0', !active);
        slide.toggleAttribute('aria-hidden', !active);
      });
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle('w-8', active);
        dot.classList.toggle('bg-brand', active);
        dot.classList.toggle('w-2.5', !active);
        dot.classList.toggle('bg-white/60', !active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
    };
    const start = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      clearInterval(timer);
      timer = setInterval(() => show(current + 1), 5000);
    };

    dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); start(); }));
    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', start);
    show(0);
    start();
  }

  // ---- back to top
  const topBtn = document.querySelector('[data-back-to-top]');
  if (topBtn) {
    const update = () => topBtn.classList.toggle('translate-y-20', window.scrollY < 600);
    window.addEventListener('scroll', update, { passive: true });
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    update();
  }
  // ---- sidebar: stick to the top, or to its own bottom edge when it is taller than the window
  const aside = document.querySelector('main aside.lg\\:sticky');
  if (aside) {
    const wide = window.matchMedia('(min-width: 64rem)');
    const gap = 24;
    const fit = () => {
      if (!wide.matches) { aside.style.top = ''; return; }
      const room = window.innerHeight - aside.offsetHeight - gap;
      aside.style.top = (room >= gap ? gap : room) + 'px';
    };
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit, { once: true });
  }
})();
