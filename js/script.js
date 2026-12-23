// ---------- Mobile nav ----------
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mainNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- Gallery lightbox ----------
// Each gallery's images are read directly from its buttons' background-image,
// in DOM order, so this works for any property section without extra config.
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentGalleryImages = [];
let currentGalleryAlts = [];
let currentIndex = 0;

function bgUrl(el) {
  const bg = getComputedStyle(el).backgroundImage;
  const match = bg.match(/url\(["']?(.*?)["']?\)/);
  return match ? match[1] : '';
}

function openLightbox(images, alts, index) {
  currentGalleryImages = images;
  currentGalleryAlts = alts;
  currentIndex = index;
  updateLightboxImage();
  lightbox.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function updateLightboxImage() {
  lightboxImg.src = currentGalleryImages[currentIndex];
  lightboxImg.alt = currentGalleryAlts[currentIndex];
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  document.body.style.overflow = '';
}

if (lightbox && lightboxImg && lightboxClose && lightboxPrev && lightboxNext) {
  document.querySelectorAll('.gallery').forEach(gallery => {
    const buttons = Array.from(gallery.querySelectorAll('[data-index]'));
    const images = buttons.map(bgUrl);
    const alts = buttons.map(btn => btn.getAttribute('aria-label') || btn.querySelector('.gallery-tag').textContent);
    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => openLightbox(images, alts, i));
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  lightboxPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
    updateLightboxImage();
  });
  lightboxNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % currentGalleryImages.length;
    updateLightboxImage();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  });
}

// ---------- Video modal (Cabildo tour) ----------
const videoModal = document.getElementById('videoModal');
const videoTrigger = document.getElementById('cabildoVideoTrigger');
const videoClose = document.getElementById('videoClose');
const cabildoVideo = document.getElementById('cabildoVideo');

function openVideoModal() {
  videoModal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  cabildoVideo.play().catch(() => {});
}
function closeVideoModal() {
  videoModal.classList.remove('is-open');
  document.body.style.overflow = '';
  cabildoVideo.pause();
}
if (videoTrigger && videoModal && videoClose && cabildoVideo) {
  videoTrigger.addEventListener('click', openVideoModal);
  videoClose.addEventListener('click', closeVideoModal);
  videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideoModal(); });
  document.addEventListener('keydown', (e) => {
    if (videoModal.classList.contains('is-open') && e.key === 'Escape') closeVideoModal();
  });
}
