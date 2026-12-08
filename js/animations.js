/* ==========================================================================
   Fruits of Life — Motion, Hero Unclip, Scroll Reveals, Parallax & Cursor
   Inspired by Casa Momo motion curves in pure vanilla JavaScript
   ========================================================================== */

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initHeroEntrance() {
    const coverSlide = document.querySelector('.slide-cover');
    const titleEl = document.querySelector('.hero-title');
    if (!coverSlide) return;

    if (titleEl && !titleEl.dataset.splitDone) {
      titleEl.dataset.splitDone = 'true';
      const lines = titleEl.querySelectorAll('.hero-title-line');
      let charCounter = 0;

      lines.forEach((line) => {
        const text = line.textContent.trim();
        line.textContent = '';

        text.split(' ').forEach((word, wordIdx, words) => {
          const wordWrap = document.createElement('span');
          wordWrap.style.display = 'inline-block';
          wordWrap.style.whiteSpace = 'nowrap';

          Array.from(word).forEach((ch) => {
            const span = document.createElement('span');
            span.className = 'hero-title-char';
            span.style.setProperty('--char-index', String(charCounter));
            span.textContent = ch;
            wordWrap.appendChild(span);
            charCounter += 1;
          });

          line.appendChild(wordWrap);
          if (wordIdx < words.length - 1) {
            line.appendChild(document.createTextNode(' '));
          }
        });
      });
    }

    requestAnimationFrame(() => {
      setTimeout(() => {
        coverSlide.classList.add('is-hero-ready');
      }, 45);
    });
  }

  function initScrollReveals() {
    const targets = Array.from(
      document.querySelectorAll('[data-reveal], .starburst-spin-in, .tile-pop-in')
    );
    if (!targets.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealElement = (el) => {
      el.classList.add('is-visible');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '180px 0px 180px 0px' }
    );

    const checkVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 180 && rect.bottom >= -80) {
          revealElement(el);
          observer.unobserve(el);
        }
      });
    };

    targets.forEach((el) => observer.observe(el));
    checkVisible();
    requestAnimationFrame(checkVisible);
    window.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('resize', checkVisible, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(checkVisible, 60));
  }

  function initSlideRailObserver() {
    const slides = document.querySelectorAll('.proposal-slide[id]');
    const dots = document.querySelectorAll('.slide-rail-dot[data-slide-target]');
    if (!slides.length || !dots.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            dots.forEach((dot) => {
              dot.classList.toggle('is-current', dot.dataset.slideTarget === activeId);
            });
          }
        });
      },
      { threshold: 0.48 }
    );

    slides.forEach((slide) => observer.observe(slide));
  }

  function initParallax() {
    const media = document.querySelectorAll('[data-parallax]');
    if (!media.length || prefersReduced) return;

    let ticking = false;

    function updateParallax() {
      ticking = false;
      const vh = window.innerHeight;
      media.forEach((img) => {
        const rect = img.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const offset = Math.max(-18, Math.min(18, progress * 22));
          img.style.transform = `scale(1.06) translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      });
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax();
  }

  function initMorphCursor() {
    if (prefersReduced || window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

    const cursor = document.createElement('div');
    cursor.className = 'fol-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let active = false;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!active) {
        active = true;
        cursor.classList.add('is-active');
      }
    });

    document.addEventListener('mouseleave', () => {
      active = false;
      cursor.classList.remove('is-active');
    });

    document.addEventListener('mouseover', (e) => {
      const card = e.target.closest('[data-cursor="card"]');
      const link = e.target.closest('a, button');
      if (card) {
        cursor.classList.add('is-card');
        cursor.classList.remove('is-link');
        cursor.textContent = 'View';
      } else if (link) {
        cursor.classList.add('is-link');
        cursor.classList.remove('is-card');
        cursor.textContent = '';
      } else {
        cursor.classList.remove('is-card', 'is-link');
        cursor.textContent = '';
      }
    });

    function loop() {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      cursor.style.left = `${cx.toFixed(1)}px`;
      cursor.style.top = `${cy.toFixed(1)}px`;
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroEntrance();
    initScrollReveals();
    initSlideRailObserver();
    initParallax();
    initMorphCursor();
  });

  window.FOL_ANIMATIONS = { initScrollReveals };
})();
