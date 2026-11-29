// LIFE-FG 2027 — scroll motion
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v) => Math.min(1, Math.max(0, v));

  // Children of [data-stagger] reveal one after the other.
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    [...group.children].forEach((child, i) => {
      child.setAttribute('data-reveal', '');
      child.style.setProperty('--d', `${Math.min(i, 8) * 80}ms`);
    });
  });

  // Fade-up on enter.
  const items = document.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });
    items.forEach((el) => io.observe(el));
  }

  // Scroll-linked effects.
  const header = document.querySelector('.site-header');
  const dots = document.querySelector('.dots, .skyline');
  const demo = document.querySelector('.demo');
  const timeline = document.querySelector('.timeline');
  const slots = timeline ? [...timeline.querySelectorAll('.slot')] : [];
  // Phone menu.
  const menuBtn = document.querySelector('.menu-btn');
  if (header && menuBtn) {
    const setOpen = (open) => {
      header.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuBtn.addEventListener('click', () => setOpen(!header.classList.contains('is-open')));
    header.querySelectorAll('.nav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header.classList.contains('is-open')) { setOpen(false); menuBtn.focus(); }
    });
  }

  let ticking = false;

  function update() {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    if (header) header.classList.toggle('is-scrolled', y > 8);

    if (timeline && slots.length) {
      // Line runs from the first dot (34px) to the last dot.
      const len = slots[slots.length - 1].offsetTop;
      const mark = vh * 0.62;
      const r = timeline.getBoundingClientRect();
      timeline.style.setProperty('--len', `${len}px`);
      timeline.style.setProperty('--p', reduce ? 1 : clamp((mark - r.top - 34) / len).toFixed(3));
      slots.forEach((s) => s.classList.toggle('is-passed', reduce || s.getBoundingClientRect().top + 34 < mark));
    }
    if (reduce) return;

    if (dots) {
      const speed = dots.classList.contains('skyline') ? 0.12 : 0.35;
      dots.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
    }
    if (demo) {
      const r = demo.getBoundingClientRect();
      demo.style.setProperty('--p', clamp(1 - (r.top - vh * 0.18) / (vh * 0.55)).toFixed(3));
    }
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
