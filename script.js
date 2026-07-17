const header = document.querySelector('#siteHeader');
const progress = document.querySelector('#scrollProgress');
const backToTop = document.querySelector('#backToTop');
const menuToggle = document.querySelector('#menuToggle');
const navMenu = document.querySelector('#navMenu');
const revealItems = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('[data-count]');

let countersStarted = false;

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progressWidth = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

  header.classList.toggle('scrolled', scrollTop > 24);
  backToTop.classList.toggle('visible', scrollTop > 700);
  progress.style.width = `${progressWidth}%`;
}

function animateCounter(counter) {
  const target = Number(counter.dataset.count);
  const duration = 1600;
  const start = performance.now();

  function tick(now) {
    const elapsed = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - elapsed, 3);
    counter.textContent = `${Math.floor(eased * target)}+`;

    if (elapsed < 1) {
      requestAnimationFrame(tick);
    } else {
      counter.textContent = `${target}+`;
    }
  }

  requestAnimationFrame(tick);
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add('visible');

    if (!countersStarted && entry.target.closest('.hero')) {
      countersStarted = true;
      counters.forEach(animateCounter);
    }

    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.18 });

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
  revealObserver.observe(item);
});

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxClose = document.querySelector('#lightboxClose');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    galleryItems.forEach((item) => {
      const visible = filter === 'all' || item.dataset.category === filter;
      item.style.display = visible ? '' : 'none';
    });
  });
});

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.src;
    lightboxImage.alt = item.querySelector('img').alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});

const testimonialTrack = document.querySelector('#testimonialTrack');
const testimonialDots = document.querySelector('#testimonialDots');
const testimonials = document.querySelectorAll('.testimonial');
let testimonialIndex = 0;

function showTestimonial(index) {
  testimonialIndex = index;
  testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
  testimonialDots.querySelectorAll('.dot').forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === index);
  });
}

testimonials.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.className = `dot${index === 0 ? ' active' : ''}`;
  dot.type = 'button';
  dot.setAttribute('aria-label', `Show testimonial ${index + 1}`);
  dot.addEventListener('click', () => showTestimonial(index));
  testimonialDots.appendChild(dot);
});

setInterval(() => {
  showTestimonial((testimonialIndex + 1) % testimonials.length);
}, 5200);

document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    button.textContent = 'Request Received';
    button.disabled = true;

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      form.reset();
    }, 2200);
  });
});
