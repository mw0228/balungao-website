/* ── Navbar scroll effect ────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ── Hero video — play after 2 s, fade in ── */
const heroVideo = document.getElementById('heroVideo');

setTimeout(() => {
  heroVideo.play()
    .then(() => heroVideo.classList.add('playing'))
    .catch(() => {
      /* Autoplay blocked (some browsers) — show first frame at least */
      heroVideo.classList.add('playing');
    });
}, 2000);

/* ── Active nav link on scroll ───────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => sectionObserver.observe(s));

/* ── Hamburger menu ──────────────────────── */
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});
navLinksEl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  });
});

/* ── Smooth scroll for all anchor links ─────*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 72, behavior: 'smooth' });
  });
});

/* ── Contact form ────────────────────────── */
const form  = document.getElementById('contactForm');
const toast = document.getElementById('toast');
form.addEventListener('submit', e => {
  e.preventDefault();
  toast.classList.add('show');
  form.reset();
  setTimeout(() => toast.classList.remove('show'), 4000);
});

/* ── Lamp effect trigger ─────────────────── */
const lampWrap = document.getElementById('lampWrap');
if (lampWrap) {
  const lampObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      lampWrap.classList.add('in-view');
      lampObserver.disconnect(); /* fire once */
    }
  }, { threshold: 0.25 });
  lampObserver.observe(lampWrap);
}

/* ── Scroll-reveal ───────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.feature-card, .about-content, .about-media, .event-card, ' +
  '.news-card, .news-item, .contact-card, .attraction-card'
).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});
