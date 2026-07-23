document.getElementById('year').textContent = new Date().getFullYear();

// Hero video mute toggle
const heroVideo = document.querySelector('.hero-video-el');
const muteBtn = document.getElementById('video-mute-btn');

if (heroVideo && muteBtn) {
  muteBtn.addEventListener('click', () => {
    heroVideo.muted = !heroVideo.muted;
    const isUnmuted = !heroVideo.muted;
    muteBtn.classList.toggle('is-unmuted', isUnmuted);
    muteBtn.setAttribute('aria-pressed', String(isUnmuted));
    muteBtn.setAttribute('aria-label', isUnmuted ? 'Mute video' : 'Unmute video');
  });
}

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll reveal
const revealTargets = document.querySelectorAll(
  '.journey-step, .timeline-item, .project-card, .skill-group, .contact-card'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
revealTargets.forEach((el) => revealObserver.observe(el));

// Active nav link highlighting
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
sections.forEach((section) => navObserver.observe(section));
