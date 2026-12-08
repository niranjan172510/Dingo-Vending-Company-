/* ==========================================================================
   Fruits of Life — Products Catalogue & Detail Page Controller
   ========================================================================== */

(function () {
  function initCataloguePage() {
    const grid = document.getElementById('catalogue-grid');
    if (!grid || !window.FOL_DATA) return;

    const countEl = document.getElementById('catalogue-count');
    const filterButtons = document.querySelectorAll('.filter-tab');
    let currentFilter = 'all';

    function render(filter) {
      currentFilter = filter;
      const items =
        filter === 'all'
          ? window.FOL_DATA.items
          : window.FOL_DATA.items.filter((i) => i.category === filter);

      if (countEl) {
        countEl.textContent = `${items.length} ${items.length === 1 ? 'selection' : 'selections'}`;
      }

      grid.innerHTML = items
        .map(
          (item) => `
          <a href="./item-detail.html?item=${encodeURIComponent(item.id)}"
             class="showcase-card ${item.layout === 'square' ? 'is-square' : 'is-horizontal'}"
             data-cursor="card">
            <div class="showcase-card-media">
              <img src="../${item.image}" alt="${item.alt}" loading="lazy" />
            </div>
            <div class="showcase-card-details">
              <h2 class="showcase-card-title">${item.title}</h2>
              <div class="showcase-card-specs">
                <span>${item.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>${item.specs[0]}</span>
                <span aria-hidden="true">·</span>
                <span>${item.specs[1]}</span>
              </div>
            </div>
          </a>
        `
        )
        .join('');
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        render(btn.dataset.filter || 'all');
      });
    });

    const params = new URLSearchParams(window.location.search);
    const initialFilter = params.get('category');
    if (initialFilter) {
      const matchBtn = Array.from(filterButtons).find((b) => b.dataset.filter === initialFilter);
      if (matchBtn) {
        matchBtn.click();
        return;
      }
    }

    render(currentFilter);
  }

  function initDetailPage() {
    const container = document.getElementById('detail-mount');
    if (!container || !window.FOL_DATA) return;

    const params = new URLSearchParams(window.location.search);
    const itemId = params.get('item');
    const item =
      window.FOL_DATA.items.find((i) => i.id === itemId) || window.FOL_DATA.items[0];

    document.title = `${item.title} • Fruits of Life`;

    const related = window.FOL_DATA.items
      .filter((i) => i.id !== item.id)
      .slice(0, 2);

    container.innerHTML = `
      <div class="detail-grid">
        <div class="detail-media" data-reveal>
          <img src="../${item.image}" alt="${item.alt}" />
        </div>
        <div class="detail-info" data-reveal="delay-1">
          <div class="hero-meta-strip">
            <a href="./products.html" class="micro-meta">Stations &amp; Menu</a>
            <span aria-hidden="true">·</span>
            <span>${item.categoryLabel}</span>
          </div>
          <h1 class="section-heading">${item.title}</h1>
          <p class="body-copy">${item.summary}</p>
          <div class="detail-specs-table">
            <div class="detail-spec-box">
              <span class="detail-spec-k">Format / Footprint</span>
              <span class="detail-spec-v">${item.footprint}</span>
            </div>
            <div class="detail-spec-box">
              <span class="detail-spec-k">Freshness / Guard</span>
              <span class="detail-spec-v">${item.shelfLife}</span>
            </div>
            <div class="detail-spec-box">
              <span class="detail-spec-k">Operations</span>
              <span class="detail-spec-v">${item.refill}</span>
            </div>
            <div class="detail-spec-box">
              <span class="detail-spec-k">Primary Highlight</span>
              <span class="detail-spec-v">${item.specs[0]}</span>
            </div>
          </div>
          <ul class="detail-list">
            ${item.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <a href="./request-station.html?preset=${encodeURIComponent(item.id)}" class="story-cta-btn" data-roll>
            Request This Configuration
          </a>
        </div>
      </div>

      <section class="showcase-section">
        <div class="section-header-row">
          <div class="section-title-group">
            <h2 class="subheading">More from Fruits of Life</h2>
            <span class="index-badge">2</span>
          </div>
          <a href="./products.html" class="micro-meta" data-roll>View Full Catalogue</a>
        </div>
        <div class="alternating-grid">
          ${related
            .map(
              (rel) => `
              <a href="./item-detail.html?item=${encodeURIComponent(rel.id)}"
                 class="showcase-card is-horizontal"
                 data-cursor="card">
                <div class="showcase-card-media">
                  <img src="../${rel.image}" alt="${rel.alt}" loading="lazy" />
                </div>
                <div class="showcase-card-details">
                  <h3 class="showcase-card-title">${rel.title}</h3>
                  <div class="showcase-card-specs">
                    <span>${rel.specs[0]}</span>
                    <span aria-hidden="true">·</span>
                    <span>${rel.specs[1]}</span>
                  </div>
                </div>
              </a>
            `
            )
            .join('')}
        </div>
      </section>
    `;

    if (window.FOL_ANIMATIONS) window.FOL_ANIMATIONS.initScrollReveals();
    if (window.FOL_UI) window.FOL_UI.initRollingLabels();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCataloguePage();
    initDetailPage();
  });
})();
