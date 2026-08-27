// ---------- Mobile nav ----------
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if (navToggle) {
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
let currentIndex = 0;

function bgUrl(el) {
  const bg = getComputedStyle(el).backgroundImage;
  const match = bg.match(/url\(["']?(.*?)["']?\)/);
  return match ? match[1] : '';
}

function openLightbox(images, index) {
  currentGalleryImages = images;
  currentIndex = index;
  updateLightboxImage();
  lightbox.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function updateLightboxImage() {
  lightboxImg.src = currentGalleryImages[currentIndex];
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.gallery').forEach(gallery => {
  const buttons = Array.from(gallery.querySelectorAll('[data-index]'));
  const images = buttons.map(bgUrl);
  buttons.forEach((btn, i) => {
    btn.addEventListener('click', () => openLightbox(images, i));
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
if (videoTrigger) {
  videoTrigger.addEventListener('click', openVideoModal);
  videoClose.addEventListener('click', closeVideoModal);
  videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideoModal(); });
  document.addEventListener('keydown', (e) => {
    if (videoModal.classList.contains('is-open') && e.key === 'Escape') closeVideoModal();
  });
}

// ---------- Availability calendar mockup ----------
// Purely visual placeholder for the current month, until the Supabase-backed
// live calendar is wired up. A couple of days are marked "booked" just to
// preview how the real thing will look.
function renderMockCalendar(containerId, bookedDays) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Monday-first offset
  const startOffset = (firstDay.getDay() + 6) % 7;

  let html = '';
  for (let i = 0; i < startOffset; i++) {
    html += '<span class="cal-day is-blank"></span>';
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const booked = bookedDays.includes(d);
    html += `<span class="cal-day${booked ? ' is-booked' : ''}">${d}</span>`;
  }
  el.innerHTML = html;
}

renderMockCalendar('calMontaneses', [3, 4, 5, 14, 15, 22]);
renderMockCalendar('calCabildo', [8, 9, 19, 20, 21]);
