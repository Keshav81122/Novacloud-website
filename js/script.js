// ===== Mobile menu toggle =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== Smooth scroll for internal links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== CTA button scrolls to contact =====
document.getElementById('ctaBtn').addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// ===== Animated stat counters =====
function animateCount(el, target, duration = 1500) {
  let start = 0;
  const stepTime = Math.max(Math.floor(duration / target), 15);
  const timer = setInterval(() => {
    start += Math.ceil(target / (duration / stepTime));
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = start;
  }, stepTime);
}

const stats = [
  { el: document.getElementById('statUsers'), value: 1200 },
  { el: document.getElementById('statSites'), value: 350 },
  { el: document.getElementById('statUptime'), value: 99 }
];

const statsSection = document.querySelector('.about');
let statsAnimated = false;

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      stats.forEach(stat => animateCount(stat.el, stat.value));
      statsAnimated = true;
    }
  });
}, { threshold: 0.4 });

if (statsSection) observer.observe(statsSection);

// ===== Contact form validation (front-end only demo) =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill out every field.';
    formStatus.style.color = '#DC2626';
    return;
  }

  if (!emailPattern.test(email)) {
    formStatus.textContent = 'Please enter a valid email address.';
    formStatus.style.color = '#DC2626';
    return;
  }

  // This is a static site demo — no backend call is made.
  // To actually send the message, wire this up to API Gateway + Lambda,
  // a form service (e.g. Formspree), or SES.
  formStatus.textContent = `Thanks, ${name}! Your message has been noted (demo only).`;
  formStatus.style.color = '#059669';
  contactForm.reset();
});

// ===== Back to top button =====
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
