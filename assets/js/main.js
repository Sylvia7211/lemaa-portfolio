(function () {
  'use strict';

  const HEADER_URL = '../components/header.html';
  const FOOTER_URL = '../components/footer.html';

  function loadComponent(url, placeholderId, onLoad) {
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then(html => {
        const el = document.getElementById(placeholderId);
        if (el) {
          el.innerHTML = html;
          if (typeof onLoad === 'function') onLoad(el);
        }
      })
      .catch(err => {
        const el = document.getElementById(placeholderId);
        if (el) {
          el.innerHTML = `<p class="load-error" role="alert">Failed to load component: ${err.message}</p>`;
        }
      });
  }

  function initHeader(headerEl) {
    // Active link
    const page = document.body.dataset.page;
    if (page) {
      headerEl.querySelectorAll('[data-page-link]').forEach(link => {
        if (link.dataset.pageLink === page) {
          link.classList.add('is-active');
          link.setAttribute('aria-current', 'page');
        }
      });
    }

    // Hamburger
    const btn = headerEl.querySelector('.hamburger');
    const panel = headerEl.querySelector('.nav-panel');
    if (!btn || !panel) return;

    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('is-open', !expanded);
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        btn.setAttribute('aria-expanded', 'false');
        panel.classList.remove('is-open');
        btn.focus();
      }
    });

    // Close on link click
    panel.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        btn.setAttribute('aria-expanded', 'false');
        panel.classList.remove('is-open');
      });
    });
  }

  function initFooter() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  loadComponent(HEADER_URL, 'site-header', initHeader);
  loadComponent(FOOTER_URL, 'site-footer', initFooter);

  // Show contact form success banner when redirected back with ?sent=true
  (function checkContactSuccess() {
    if (new URLSearchParams(window.location.search).get('sent') === 'true') {
      var banner = document.getElementById('form-success-banner');
      if (banner) {
        banner.classList.add('is-visible');
        // Scroll into view
        banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        // Clean the URL without reloading the page
        history.replaceState(null, '', window.location.pathname);
      }
    }
  }());
}());
