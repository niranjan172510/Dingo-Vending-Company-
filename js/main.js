/* ==========================================================================
   Fruits of Life — Global UI, Rolling Labels, Proposal Drawer & Subpages
   ========================================================================== */

(function () {
  function initRollingLabels() {
    const links = document.querySelectorAll('[data-roll]');
    links.forEach((link) => {
      if (link.dataset.rollInit) return;
      link.dataset.rollInit = 'true';

      // Preserve leading slide index spans inside drawer links if present
      const numSpan = link.querySelector('.deck-drawer-num');
      const numHtml = numSpan ? numSpan.outerHTML : '';
      const rawText = numSpan
        ? link.textContent.replace(numSpan.textContent, '').trim()
        : link.textContent.trim();

      link.innerHTML = '';
      if (numHtml) {
        link.insertAdjacentHTML('beforeend', numHtml);
      }

      const wrap = document.createElement('span');
      wrap.className = 'roll-label-inner';

      const primary = document.createElement('span');
      primary.textContent = rawText;

      const clone = document.createElement('span');
      clone.className = 'roll-label-clone';
      clone.setAttribute('aria-hidden', 'true');
      clone.textContent = rawText;

      wrap.appendChild(primary);
      wrap.appendChild(clone);
      link.appendChild(wrap);
    });
  }

  function initDeckDrawer() {
    const toggleBtn = document.querySelector('.deck-menu-btn');
    const closeBtn = document.querySelector('.deck-drawer-close');
    const drawer = document.getElementById('deck-drawer');
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggleBtn.addEventListener('click', () => {
      setOpen(!drawer.classList.contains('is-open'));
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        setOpen(false);
        toggleBtn.focus();
      });
    }

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    }

    toggle.addEventListener('click', () => {
      setOpen(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function renderReviewsMarquee() {
    const track = document.getElementById('reviews-marquee-track');
    if (!track || !window.FOL_DATA) return;

    const cardsHtml = window.FOL_DATA.reviews
      .map(
        (r) => `
        <article class="marquee-card">
          <p class="marquee-quote">“${r.quote}”</p>
          <div>
            <div class="marquee-author">${r.author}</div>
            <div class="marquee-venue">${r.role} · ${r.rating}</div>
          </div>
        </article>
      `
      )
      .join('');

    track.innerHTML = cardsHtml + cardsHtml;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderReviewsMarquee();
    initRollingLabels();
    initDeckDrawer();
    initMobileMenu();
  });

  window.FOL_UI = { initRollingLabels };
})();
