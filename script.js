/* =========================================================
   FoliOpus — Global Script
   ========================================================= */
(function () {
  'use strict';

  // ---- Constants ----
  const SEL = {
    nav: '#nav',
    navToggle: '#navToggle',
    toast: '#toast',
    toastMsg: '#toastMsg',
    reveal: '.reveal',
    toastLinks: '[data-toast]'
  };
  const SCROLL_THRESHOLD = 24;

  // ---- Navbar scroll state ----
  const nav = document.querySelector(SEL.nav);
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > SCROLL_THRESHOLD) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---- Mobile nav toggle ----
  const navToggle = document.querySelector(SEL.navToggle);
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('.nav-links a').forEach(a =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // ---- Reveal on scroll ----
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll(SEL.reveal).forEach(el => io.observe(el));
  } else {
    document.querySelectorAll(SEL.reveal).forEach(el => el.classList.add('in'));
  }

  // ---- Toast ----
  const toast = document.querySelector(SEL.toast);
  const toastMsg = document.querySelector(SEL.toastMsg);
  let toastTimer;
  function showToast(msg) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  document.querySelectorAll(SEL.toastLinks).forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      showToast(el.dataset.toast || 'Aksi tercatat (demo).');
    });
  });

  // Expose for templates that might need it
  window.FoliOpus = { showToast };
})();


/* =========================================================
   FoliOpus Landing <-> Admin Bridge
   Reads content saved by admin/index.html from localStorage.
   ========================================================= */
(function () {
  'use strict';
  const KEY = 'foliopus_landing_content';
  const DEFAULT_CONTENT = {
    heroEyebrow: 'Portfolio Digital Interaktif untuk Personal Branding',
    heroTitle: 'Bangun portofolio digital yang membuat profilmu terlihat lebih profesional, modern, dan siap dilirik.',
    heroLead: 'FoliOpus membantumu menyusun website portofolio yang elegan, interaktif, dan siap dipublikasikan—tanpa perlu menulis satu baris kode. Cocok untuk mahasiswa, fresh graduate, freelancer, dan profesional muda yang serius membangun personal branding.',
    heroPrimary: 'Eksplor Template →',
    heroSecondary: 'Lihat Paket Premium',
    navButton: 'Lihat Template →',
    finalTitle: 'Siap punya portofolio digital yang terlihat lebih serius?',
    finalText: 'Pilih template, isi datamu, dan publikasikan dalam hitungan jam—bukan minggu.',
    packages: {
      starter: { name: 'FoliOpus Starter', price: 'Rp149.000', desc: 'Portofolio single-page sederhana, cepat, dan cocok untuk mahasiswa pemula yang baru membangun personal branding.' },
      pro: { name: 'FoliOpus Pro', price: 'Rp299.000', desc: 'Portofolio multi-section untuk profesional muda, freelancer, dan personal branding yang lebih serius.' },
      premium: { name: 'FoliOpus Premium', price: 'Rp499.000', desc: 'Paket visual eksklusif untuk kreator, software engineer, dan profesional yang ingin terlihat standout di industri.' }
    }
  };

  function readContent() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY));
      return data ? {
        ...DEFAULT_CONTENT,
        ...data,
        packages: {
          ...DEFAULT_CONTENT.packages,
          ...(data.packages || {}),
          starter: { ...DEFAULT_CONTENT.packages.starter, ...((data.packages && data.packages.starter) || {}) },
          pro: { ...DEFAULT_CONTENT.packages.pro, ...((data.packages && data.packages.pro) || {}) },
          premium: { ...DEFAULT_CONTENT.packages.premium, ...((data.packages && data.packages.premium) || {}) }
        }
      } : DEFAULT_CONTENT;
    } catch {
      return DEFAULT_CONTENT;
    }
  }

  function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el && typeof value === 'string' && value.trim()) el.textContent = value;
  }

  function applyPackage(card, data) {
    if (!card || !data) return;
    const name = card.querySelector('.tpl-name, .price-name');
    const price = card.querySelector('.tpl-price, .price-num');
    const desc = card.querySelector('.tpl-desc, .price-best');
    if (name && data.name) name.textContent = data.name;
    if (price && data.price) price.textContent = data.price;
    if (desc && data.desc) desc.textContent = data.desc;
  }

  function applyAdminContent() {
    const c = readContent();
    setText('#hero .eyebrow', c.heroEyebrow);
    setText('#hero .display-1', c.heroTitle);
    setText('#hero .lead', c.heroLead);
    setText('#hero .hero-actions .btn-primary', c.heroPrimary);
    setText('#hero .hero-actions .btn-ghost', c.heroSecondary);
    setText('.nav-cta .btn-primary', c.navButton);
    setText('#cta .final-cta h2', c.finalTitle);
    setText('#cta .final-cta p', c.finalText);

    const tplCards = document.querySelectorAll('#templates .tpl-card');
    applyPackage(tplCards[0], c.packages.starter);
    applyPackage(tplCards[1], c.packages.pro);
    applyPackage(tplCards[2], c.packages.premium);

    const priceCards = document.querySelectorAll('#pricing .price-card');
    applyPackage(priceCards[0], c.packages.starter);
    applyPackage(priceCards[1], c.packages.pro);
    applyPackage(priceCards[2], c.packages.premium);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyAdminContent);
  } else {
    applyAdminContent();
  }
})();
