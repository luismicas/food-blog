/* ============================================================
   Our Table Abroad — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Navbar scroll effect ---------- */
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', updateNavbar);
  updateNavbar();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Build dynamic filter buttons ---------- */
  const filterBar = document.querySelector('.filter-bar');
  const cards = Array.from(document.querySelectorAll('.photo-card'));

  const cities = [...new Set(cards.map(c => c.dataset.city))].sort();
  cities.forEach(city => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.dataset.filter = city;
    btn.textContent = city;
    filterBar.appendChild(btn);
  });

  /* ---------- Filter logic ---------- */
  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    cards.forEach(card => {
      if (filter === 'all' || card.dataset.city === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentIndex = -1;

  function getVisibleCards() {
    return cards.filter(c => !c.classList.contains('hidden'));
  }

  function openLightbox(index) {
    const visible = getVisibleCards();
    if (index < 0 || index >= visible.length) return;
    currentIndex = index;

    const card = visible[index];
    const img = card.querySelector('img');
    const title = card.querySelector('h3').textContent;
    const meta = card.querySelector('.card-meta').textContent;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = `${title} — ${meta}`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const visible = getVisibleCards();
      const idx = visible.indexOf(card);
      if (idx !== -1) openLightbox(idx);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  lightboxPrev.addEventListener('click', e => {
    e.stopPropagation();
    const visible = getVisibleCards();
    openLightbox((currentIndex - 1 + visible.length) % visible.length);
  });

  lightboxNext.addEventListener('click', e => {
    e.stopPropagation();
    const visible = getVisibleCards();
    openLightbox((currentIndex + 1) % visible.length);
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  });

  /* ---------- Update stats ---------- */
  const citySet = new Set();
  const countryMap = {
    'Paris': 'France',
    'Tokyo': 'Japan',
    'Rome': 'Italy',
    'Barcelona': 'Spain',
  };

  const countrySet = new Set();
  cards.forEach(card => {
    const city = card.dataset.city;
    citySet.add(city);
    // Try to extract country from the card-meta text
    const meta = card.querySelector('.card-meta').textContent;
    const parts = meta.split('·');
    if (parts.length > 1) {
      const location = parts[1].trim();
      const commaIdx = location.lastIndexOf(',');
      if (commaIdx !== -1) {
        countrySet.add(location.substring(commaIdx + 1).trim());
      }
    }
  });

  document.getElementById('cityCount').textContent = citySet.size;
  document.getElementById('dishCount').textContent = cards.length;
  document.getElementById('countryCount').textContent = countrySet.size;
});
