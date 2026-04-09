// ── NAV SCROLL EFFECT ──────────────────────
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── ACTIVE TOC HIGHLIGHT ───────────────────
const tocLinks = document.querySelectorAll('.toc-link');
const sections = document.querySelectorAll('.legal-section');

if (sections.length && tocLinks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          tocLinks.forEach(l => l.classList.remove('active'));
          const id = entry.target.id;
          const link = document.querySelector(`.toc-link[href="#${id}"]`);
          if (link) link.classList.add('active');
        }
      });
    },
    { rootMargin: '-20% 0px -70% 0px' }
  );
  sections.forEach(s => observer.observe(s));
}

// ── SCROLL REVEAL (features / feature cards) ──
const revealEls = document.querySelectorAll('.feature-card, .legal-card, .use-card');
if (revealEls.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.animationDelay = `${i * 0.07}s`;
          entry.target.classList.add('fade-up');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach(el => revealObserver.observe(el));
}

// ── SMOOTH TOC SCROLL with OFFSET ─────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 90;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── HERO LOGO ANIMATED ENTRANCE ────────────
const heroLogo = document.querySelector('.hero-logo');
if (heroLogo) {
  heroLogo.style.opacity = '0';
  heroLogo.style.transform = 'scale(0.8) translateY(20px)';
  heroLogo.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
  setTimeout(() => {
    heroLogo.style.opacity = '1';
    heroLogo.style.transform = 'scale(1) translateY(0)';
  }, 200);
}

// ── HERO CONTENT STAGGER ───────────────────
const heroChildren = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-cta');
heroChildren.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.7s ease, transform 0.7s ease`;
  setTimeout(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, 400 + i * 120);
});
