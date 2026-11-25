// Background Slideshow functionality
// The first .bg-slide is visible by default via CSS (display:block; opacity:1)
// so we start JS at index 1 and skip the initial showBgSlide call.
let bgSlideIndex = 1;
let bgSlideTimer;

function changeBgSlide(n) {
  clearTimeout(bgSlideTimer);
  showBgSlide(bgSlideIndex += n);
  startBgAutoSlide();
}

function showBgSlide(n) {
  const slides = document.getElementsByClassName('bg-slide');

  if (slides.length === 0) return;

  if (n > slides.length) {
    bgSlideIndex = 1;
  }
  if (n < 1) {
    bgSlideIndex = slides.length;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
    slides[i].style.opacity = '0';
  }

  slides[bgSlideIndex - 1].style.display = 'block';
  slides[bgSlideIndex - 1].style.opacity = '1';
}

function autoBgSlide() {
  changeBgSlide(1);
}

function startBgAutoSlide() {
  bgSlideTimer = setTimeout(autoBgSlide, 6000); // Change every 6 seconds
}

// Initialize background slideshow when DOM is ready
// Skip calling showBgSlide(1) on first load because slide 1 is already
// visible via CSS (.bg-slide:first-child { display:block; opacity:1 }).
// We only kick off the auto-advance timer.
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.getElementsByClassName('bg-slide');
  if (slides.length === 0) return;
  // Ensure only the first slide is visible (CSS handles it, but JS may have
  // already toggled display on a previous navigation — reset cleanly)
  for (let i = 1; i < slides.length; i++) {
    slides[i].style.display = 'none';
    slides[i].style.opacity = '0';
  }
  // Leave slide[0] in CSS state (display:block, opacity:1)
  bgSlideIndex = 1;
  startBgAutoSlide();
});
