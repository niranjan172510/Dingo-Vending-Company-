/* ==========================================================================
   Fruits of Life — Contact & Station Request Forms (Validation + Estimator)
   ========================================================================== */

(function () {
  function validateEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  function validatePhone(val) {
    const digits = val.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 14;
  }

  function attachFormValidation(form, confirmationEl, summaryFormatter) {
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const requiredGroups = form.querySelectorAll('.field-group[data-required]');
      requiredGroups.forEach((group) => {
        group.classList.remove('has-error');
        const input = group.querySelector('input, select, textarea');
        if (!input) return;

        const val = input.value.trim();
        let fieldOk = val.length > 0;

        if (fieldOk && input.type === 'email') {
          fieldOk = validateEmail(val);
        }
        if (fieldOk && input.type === 'tel') {
          fieldOk = validatePhone(val);
        }

        if (!fieldOk) {
          group.classList.add('has-error');
          isValid = false;
        }
      });

      if (!isValid) {
        const firstErr = form.querySelector('.field-group.has-error input, .field-group.has-error select');
        if (firstErr) firstErr.focus();
        return;
      }

      if (confirmationEl) {
        if (summaryFormatter) {
          summaryFormatter(confirmationEl, form);
        }
        confirmationEl.classList.add('is-visible');
        confirmationEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
      if (window.FOL_FORMS_UPDATE_ESTIMATOR) {
        window.FOL_FORMS_UPDATE_ESTIMATOR();
      }
    });

    form.querySelectorAll('input, select, textarea').forEach((input) => {
      input.addEventListener('input', () => {
        const group = input.closest('.field-group');
        if (group) group.classList.remove('has-error');
      });
    });
  }

  function initRequestConfigurator() {
    const form = document.getElementById('station-request-form');
    const confirmEl = document.getElementById('station-confirmation');
    if (!form) return;

    const venueEl = document.getElementById('req-venue');
    const countEl = document.getElementById('req-machines');
    const menuEl = document.getElementById('req-menu');

    const outSpace = document.getElementById('est-space');
    const outPower = document.getElementById('est-power');
    const outCapex = document.getElementById('est-capex');
    const outMenu = document.getElementById('est-menu');

    function updateEstimator() {
      const machines = Math.max(1, parseInt(countEl ? countEl.value : '1', 10) || 1);
      const minSqft = machines * 12;
      const maxSqft = machines * 15;
      if (outSpace) outSpace.textContent = `${minSqft}–${maxSqft} Sq. Ft.`;
      if (outPower) outPower.textContent = `${machines} × 16A Socket`;
      if (outCapex) outCapex.textContent = '₹0 (Zero-Cost Setup)';
      if (outMenu && menuEl) {
        outMenu.textContent = menuEl.options[menuEl.selectedIndex]?.text || 'Full Curated Range';
      }
    }

    window.FOL_FORMS_UPDATE_ESTIMATOR = updateEstimator;

    [venueEl, countEl, menuEl].forEach((el) => {
      if (el) el.addEventListener('change', updateEstimator);
    });

    updateEstimator();

    attachFormValidation(form, confirmEl, (box, f) => {
      const name = f.querySelector('#req-name')?.value.trim() || 'Partner';
      const org = f.querySelector('#req-org')?.value.trim() || 'your property';
      const machines = f.querySelector('#req-machines')?.value || '1';
      const detailNode = box.querySelector('[data-confirm-detail]');
      if (detailNode) {
        detailNode.textContent = `Thank you, ${name}. We have logged your site recce & sampling request for ${machines} Fruits of Life station(s) at ${org}. Our Bengaluru deployment team (+91 8891281665) will contact you shortly.`;
      }
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const confirmEl = document.getElementById('contact-confirmation');
    if (!form) return;

    attachFormValidation(form, confirmEl, (box, f) => {
      const name = f.querySelector('#contact-name')?.value.trim() || 'there';
      const detailNode = box.querySelector('[data-confirm-detail]');
      if (detailNode) {
        detailNode.textContent = `Thanks, ${name}. Your message has been received by our HSR Layout Sector 3 office. Expect a personal reply or call from +91 8891281665 within one business day.`;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initRequestConfigurator();
    initContactForm();
  });
})();
