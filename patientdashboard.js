// patientdashboard.js
document.addEventListener('DOMContentLoaded', () => {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const topnav = document.querySelector('.topnav');
  mobileToggle?.addEventListener('click', () => {
    topnav.classList.toggle('open');
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior:'smooth', block:'start' });
      }
    });
  });

  // Parallax (simple)
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (heroBg) {
      heroBg.style.transform = `translateY(${scrolled * 0.08}px) scale(1.06)`;
    }
  });

  // Feature card quick actions (example: bed availability)
  const bedCard = document.getElementById('bedCard');
  bedCard?.addEventListener('click', () => {
    // replace with proper URL or modal
    window.location.href = 'Bedavailability.html';
  });

  // small accessibility improvement - keyboard enter on cards
  document.querySelectorAll('.feature-card').forEach(card => {
    card.tabIndex = 0;
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const href = card.getAttribute('href');
        if (href) window.location.href = href;
        else card.click();
      }
    });
  });
});
