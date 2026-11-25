// Load header component
async function loadHeader() {
  const headerContainer = document.getElementById('site-header');
  try {
    const response = await fetch('../components/header.html');
    if (!response.ok) throw new Error('Failed to load header');
    const html = await response.text();
    headerContainer.innerHTML = html;
    setupHeader();
  } catch (error) {
    headerContainer.innerHTML = '<p style="color: var(--brand-700); padding: 1rem;">Error loading header</p>';
    console.error('Header load error:', error);
  }
}

// Load footer component
async function loadFooter() {
  const footerContainer = document.getElementById('site-footer');
  try {
    const response = await fetch('../components/footer.html');
    if (!response.ok) throw new Error('Failed to load footer');
    const html = await response.text();
    footerContainer.innerHTML = html;
    setupFooter();
  } catch (error) {
    footerContainer.innerHTML = '<p style="color: var(--brand-700); padding: 1rem;">Error loading footer</p>';
    console.error('Footer load error:', error);
  }
}

// Setup header interactions
function setupHeader() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const page = document.body.dataset.page;

  // Set active nav link
  const navLinks = document.querySelectorAll('nav a, #mobile-nav a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    const currentPage = page + '.html';
    
    if (href === currentPage || (page === 'home' && href === 'index.html')) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('is-active');
    }
  });

  // Hamburger menu toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', !isExpanded);
      mobileNav.classList.toggle('open');
    });

    // Close menu on link click
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('open');
      });
    });

    // Close menu on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('open');
      }
    });
  }
}

// Setup footer interactions
function setupFooter() {
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  loadHeader();
  loadFooter();
});
