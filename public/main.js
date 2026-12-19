(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---- Reveal on scroll (staggering comes from --i in CSS) ---- */
  const reveals = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(el => io.observe(el));
  }

  /* ---- Mobile menu ---- */
  const toggle = $('#navToggle'), links = $('#navLinks');
  const closeMenu = () => { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); };
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('a', links).forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', e => { if (!e.target.closest('.nav-pill')) closeMenu(); });

  /* ---- Nav: hide on scroll down, show on scroll up; active link ---- */
  const nav = $('#nav');
  let lastY = window.scrollY;
  const spyLinks = $$('[data-spy]');
  const sections = $$('[data-spy-section]');
  const spy = () => {
    const mid = window.innerHeight * 0.35;
    let cur = sections[0] && sections[0].dataset.spySection;
    sections.forEach(s => { if (s.getBoundingClientRect().top <= mid) cur = s.dataset.spySection; });
    spyLinks.forEach(a => a.classList.toggle('on', a.dataset.spy === cur));
  };

  /* ---- Hero parallax (scroll + pointer) ---- */
  const hero = $('.hero');
  const thumbs = $$('.hero [data-depth]');
  let px = 0, py = 0, tx = 0, ty = 0, heroOn = true, ticking = false;
  const paint = () => {
    ticking = false;
    const y = window.scrollY;
    if (heroOn && !reduce) {
      thumbs.forEach(t => {
        const d = parseFloat(t.dataset.depth || 0.06);
        t.style.setProperty('--tx', (px * d * 160).toFixed(1) + 'px');
        t.style.setProperty('--ty', (-y * d * 2.2 + py * d * 160).toFixed(1) + 'px');
      });
    }
    nav.classList.toggle('hide', y > lastY && y > 400 && !links.classList.contains('open'));
    lastY = y;
    spy();
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  if ('IntersectionObserver' in window && hero) {
    new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; }, { threshold: 0 }).observe(hero);
  }
  if (fine && !reduce && hero) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      req();
    });
  }
  req();

  /* ---- Magnetic buttons ---- */
  if (fine && !reduce) {
    $$('[data-magnetic]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1) + 'px');
        el.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mx', '0px');
        el.style.setProperty('--my', '0px');
      });
    });
  }
})();
