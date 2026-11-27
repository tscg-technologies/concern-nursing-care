/**
 * CONCERN NURSING CARE - CAROUSEL JAVASCRIPT
 * Handles hero four-image carousel & testimonials carousel with touch support and auto-advance.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroCarousel();
  initTestimonialCarousel();
});

/**
 * Hero Banner 4-Slide Carousel
 */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-carousel .carousel-slide');
  const dots = document.querySelectorAll('.hero-carousel .dot');
  const prevBtn = document.querySelector('.hero-carousel .carousel-prev');
  const nextBtn = document.querySelector('.hero-carousel .carousel-next');
  const carouselContainer = document.querySelector('.hero-carousel');

  if (!slides.length) return;

  let currentIndex = 0;
  const slideCount = slides.length;
  let autoSlideTimer = null;
  const slideInterval = 5000; // 5 seconds per slide

  function showSlide(index) {
    if (index >= slideCount) currentIndex = 0;
    else if (index < 0) currentIndex = slideCount - 1;
    else currentIndex = index;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
      dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
    });
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function prevSlide() {
    showSlide(currentIndex - 1);
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(nextSlide, slideInterval);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoSlide();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startAutoSlide();
    });
  });

  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopAutoSlide);
    carouselContainer.addEventListener('mouseleave', startAutoSlide);

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    carouselContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoSlide();
    }, { passive: true });

    carouselContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      startAutoSlide();
    }, { passive: true });

    function handleSwipe() {
      const swipeThreshold = 50;
      if (touchEndX < touchStartX - swipeThreshold) {
        nextSlide();
      } else if (touchEndX > touchStartX + swipeThreshold) {
        prevSlide();
      }
    }
  }

  // Initialize first slide and start timer
  showSlide(0);
  startAutoSlide();
}

/**
 * Testimonial Slider
 */
function initTestimonialCarousel() {
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.testimonial-nav .t-prev');
  const nextBtn = document.querySelector('.testimonial-nav .t-next');
  const dots = document.querySelectorAll('.testimonial-nav .t-dot');

  if (!track || !slides.length) return;

  let currentIndex = 0;
  const count = slides.length;

  function updateTestimonial(index) {
    if (index >= count) currentIndex = 0;
    else if (index < 0) currentIndex = count - 1;
    else currentIndex = index;

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      updateTestimonial(currentIndex + 1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      updateTestimonial(currentIndex - 1);
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      updateTestimonial(index);
    });
  });
}
