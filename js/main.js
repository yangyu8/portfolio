/* =========================================================
   XX · Portfolio Main JS
   ========================================================= */

(function () {
  'use strict';

  // ---------- 1. Nav scroll state ----------
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- 2. Reveal on scroll ----------
  const reveals = document.querySelectorAll(
    '.section-head, .skill-card, .case, .ig-card, .aigc-card, .formula-card, .pipeline__step, .video-card, .aigc-section__head, .ad-card, .ad-formula-bar, .demo-card, .story, .big-stat, .stack-col, .contact-card, .about__photo, .about__text, .chart'
  );
  reveals.forEach((el) => el.classList.add('reveal'));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach((el) => io.observe(el));

  // ---------- 3. Counter animation ----------
  const counters = document.querySelectorAll('.big-stat__num');
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target);
    const isInt = Number.isInteger(target);
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = target * eased;
      el.textContent = isInt ? Math.round(value) : value.toFixed(1);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = isInt ? target : target.toFixed(1);
    };
    requestAnimationFrame(step);
  };

  const counterIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => counterIO.observe(c));

  // ---------- 4. Stack bar fill on scroll ----------
  const stackLis = document.querySelectorAll('.stack-col li');
  const stackIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          stackIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  stackLis.forEach((li) => stackIO.observe(li));

  // ---------- 5. Mobile burger (simple placeholder) ----------
  const burger = document.getElementById('burger');
  if (burger) {
    burger.addEventListener('click', () => {
      const links = document.querySelector('.nav__links');
      if (!links) return;
      const isOpen = links.style.display === 'flex';
      links.style.display = isOpen ? '' : 'flex';
      links.style.position = 'absolute';
      links.style.top = '100%';
      links.style.left = '0';
      links.style.right = '0';
      links.style.flexDirection = 'column';
      links.style.background = 'var(--bg)';
      links.style.padding = isOpen ? '' : '24px';
      links.style.borderBottom = isOpen ? '' : '1px solid var(--line)';
    });
  }

  // ---------- 6. Smooth anchor offset ----------
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 60,
        behavior: 'smooth',
      });
    });
  });
})();
