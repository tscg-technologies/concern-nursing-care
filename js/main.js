/**
 * CONCERN NURSING CARE - MAIN JAVASCRIPT
 * Handles global interactions, image placeholder fallbacks, smooth scrolling, and dynamic helpers.
 */

document.addEventListener('DOMContentLoaded', () => {
  initImagePlaceholders();
  initStickyHeader();
});

/**
 * Handle image load errors gracefully by showing a clean, styled placeholder
 */
function initImagePlaceholders() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('error', function() {
      // Create a fallback placeholder element if image fails to load
      const altText = this.getAttribute('alt') || 'Concern Nursing Care';
      const wrapper = document.createElement('div');
      wrapper.className = 'img-fallback-wrapper';
      wrapper.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <span class="img-fallback-label">${altText}</span>
      `;
      if (this.parentNode) {
        this.parentNode.replaceChild(wrapper, this);
      }
    });
  });
}

/**
 * Navbar scroll behavior
 */
function initStickyHeader() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}
