/* ============================================
   THE PROCESSING CENTER — Scroll & Motion
   GSAP + ScrollTrigger
   ============================================ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 8);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile nav toggle ---------- */
  const nav = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    // Close on link click (mobile)
    document.querySelectorAll('.nav-links a').forEach((a) => {
      a.addEventListener('click', () => nav.classList.remove('nav-open'));
    });
  }

  /* ---------- Current year in footer ---------- */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- GSAP guard ---------- */
  if (prefersReducedMotion || typeof gsap === 'undefined') {
    // Reveal everything immediately if no motion
    document.querySelectorAll('.reveal').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Hero entrance ---------- */
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  if (document.querySelector('.hero')) {
    heroTl
      .from('.hero-meta', { opacity: 0, y: 20, duration: 0.6 })
      .from('.hero h1', { opacity: 0, y: 30, duration: 0.9 }, '-=0.3')
      .from('.hero-sub', { opacity: 0, y: 24, duration: 0.7 }, '-=0.5')
      .from('.hero-cta', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
      .from('.hero-trust', { opacity: 0, y: 20, duration: 0.6 }, '-=0.3')
      .from('.hero-visual .stat-card', {
        opacity: 0,
        y: 30,
        scale: 0.92,
        stagger: 0.12,
        duration: 0.7,
        ease: 'back.out(1.3)',
      }, '-=0.7');
  }

  /* ---------- Hero stats parallax ---------- */
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    const cards = document.querySelectorAll('.hero-visual .stat-card');
    cards.forEach((card, i) => {
      const speed = (i % 2 === 0) ? -0.2 : 0.2;
      gsap.to(card, {
        y: () => speed * 120,
        ease: 'none',
        scrollTrigger: {
          trigger: heroVisual,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });
  }

  /* ---------- Generic reveal on scroll ---------- */
  document.querySelectorAll('.reveal').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  /* ---------- Stagger children ---------- */
  document.querySelectorAll('[data-stagger]').forEach((container) => {
    const children = container.children;
    gsap.fromTo(children,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  /* ---------- Count up on stats ---------- */
  document.querySelectorAll('[data-countup]').forEach((el) => {
    const target = parseFloat(el.dataset.countup);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        el.textContent = prefix + obj.val.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix;
      },
    });
  });

  /* ---------- Software screens parallax ---------- */
  const screens = document.querySelectorAll('.screen-stack .screen');
  if (screens.length) {
    screens.forEach((screen, i) => {
      gsap.fromTo(screen,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          delay: i * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.screen-stack',
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }

  /* ---------- Lender grid stagger ---------- */
  const lenderGrid = document.querySelector('.lender-grid');
  if (lenderGrid) {
    gsap.fromTo(lenderGrid.children,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: { amount: 1.2, from: 'random' },
        scrollTrigger: {
          trigger: lenderGrid,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }

  /* ---------- Smooth-scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const headerH = header ? header.offsetHeight : 0;
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - headerH - 16,
            behavior: 'smooth',
          });
        }
      }
    });
  });
})();
