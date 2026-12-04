const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Reveal sections on scroll
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Interactive Way2CCS Phone Showcase & Fullscreen Lightbox
const thumbBtns = Array.from(document.querySelectorAll('.thumb-btn'));
const stageImg = document.getElementById('stage-img');
const stageCaption = document.getElementById('stage-caption');
const showcaseCounter = document.getElementById('showcase-counter');
const stagePrev = document.getElementById('stage-prev');
const stageNext = document.getElementById('stage-next');
const stageFrame = document.getElementById('stage-frame');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.getElementById('lightbox-close');
const prevBtn = document.getElementById('lightbox-prev');
const nextBtn = document.getElementById('lightbox-next');

let currentIndex = 0;

function updateShowcase(index) {
  currentIndex = (index + thumbBtns.length) % thumbBtns.length;
  const activeBtn = thumbBtns[currentIndex];
  const src = activeBtn.dataset.src;
  const caption = activeBtn.dataset.caption;

  stageImg.src = src;
  stageImg.alt = caption;
  stageCaption.textContent = caption;
  showcaseCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(thumbBtns.length).padStart(2, '0')}`;

  thumbBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === currentIndex));

  if (lightbox.classList.contains('open')) {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
  }
}

function openLightbox() {
  const activeBtn = thumbBtns[currentIndex];
  lightboxImg.src = activeBtn.dataset.src;
  lightboxImg.alt = activeBtn.dataset.caption;
  lightboxCaption.textContent = activeBtn.dataset.caption;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

thumbBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => updateShowcase(index));
});

stagePrev.addEventListener('click', () => updateShowcase(currentIndex - 1));
stageNext.addEventListener('click', () => updateShowcase(currentIndex + 1));
stageFrame.addEventListener('click', openLightbox);

closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', () => updateShowcase(currentIndex - 1));
nextBtn.addEventListener('click', () => updateShowcase(currentIndex + 1));

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') updateShowcase(currentIndex - 1);
  if (e.key === 'ArrowRight') updateShowcase(currentIndex + 1);
});
