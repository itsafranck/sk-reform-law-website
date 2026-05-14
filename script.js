/* =====================================================
   SK REFORM LAW – MAIN JAVASCRIPT
   ===================================================== */

// ─── Theme Presets ───────────────────────────────────
const THEMES = {
  'gold-navy': {
    '--accent': '#c9a84c',
    '--accent-light': '#e2c97a',
    '--accent-dark': '#a07a2c',
    '--bg-primary': '#0d1b2a',
    '--bg-secondary': '#112233',
    '--bg-tertiary': '#162840',
    '--bg-card': 'rgba(255,255,255,0.04)',
    '--bg-card-hover': 'rgba(255,255,255,0.08)',
    '--glow': 'rgba(201,168,76,0.12)',
    '--border': 'rgba(201,168,76,0.15)',
    '--border-hover': 'rgba(201,168,76,0.4)',
    '--shadow-accent': '0 8px 32px rgba(201,168,76,0.2)',
  },
  'crimson-dark': {
    '--accent': '#e53e3e',
    '--accent-light': '#fc8181',
    '--accent-dark': '#c53030',
    '--bg-primary': '#140808',
    '--bg-secondary': '#1a0a0a',
    '--bg-tertiary': '#220d0d',
    '--bg-card': 'rgba(255,255,255,0.04)',
    '--bg-card-hover': 'rgba(255,255,255,0.08)',
    '--glow': 'rgba(229,62,62,0.12)',
    '--border': 'rgba(229,62,62,0.15)',
    '--border-hover': 'rgba(229,62,62,0.4)',
    '--shadow-accent': '0 8px 32px rgba(229,62,62,0.2)',
  },
  'emerald-dark': {
    '--accent': '#10b981',
    '--accent-light': '#34d399',
    '--accent-dark': '#059669',
    '--bg-primary': '#061a14',
    '--bg-secondary': '#091f18',
    '--bg-tertiary': '#0d2820',
    '--bg-card': 'rgba(255,255,255,0.04)',
    '--bg-card-hover': 'rgba(255,255,255,0.08)',
    '--glow': 'rgba(16,185,129,0.12)',
    '--border': 'rgba(16,185,129,0.15)',
    '--border-hover': 'rgba(16,185,129,0.4)',
    '--shadow-accent': '0 8px 32px rgba(16,185,129,0.2)',
  },
  'purple-slate': {
    '--accent': '#8b5cf6',
    '--accent-light': '#a78bfa',
    '--accent-dark': '#7c3aed',
    '--bg-primary': '#0f0d1a',
    '--bg-secondary': '#140f20',
    '--bg-tertiary': '#1a1429',
    '--bg-card': 'rgba(255,255,255,0.04)',
    '--bg-card-hover': 'rgba(255,255,255,0.08)',
    '--glow': 'rgba(139,92,246,0.12)',
    '--border': 'rgba(139,92,246,0.15)',
    '--border-hover': 'rgba(139,92,246,0.4)',
    '--shadow-accent': '0 8px 32px rgba(139,92,246,0.2)',
  },
  'copper-black': {
    '--accent': '#d97706',
    '--accent-light': '#f59e0b',
    '--accent-dark': '#b45309',
    '--bg-primary': '#0a0a0a',
    '--bg-secondary': '#111111',
    '--bg-tertiary': '#1a1a1a',
    '--bg-card': 'rgba(255,255,255,0.04)',
    '--bg-card-hover': 'rgba(255,255,255,0.08)',
    '--glow': 'rgba(217,119,6,0.12)',
    '--border': 'rgba(217,119,6,0.15)',
    '--border-hover': 'rgba(217,119,6,0.4)',
    '--shadow-accent': '0 8px 32px rgba(217,119,6,0.2)',
  },
  'steel-blue': {
    '--accent': '#3b82f6',
    '--accent-light': '#60a5fa',
    '--accent-dark': '#2563eb',
    '--bg-primary': '#0a0f1a',
    '--bg-secondary': '#0d1424',
    '--bg-tertiary': '#111a2e',
    '--bg-card': 'rgba(255,255,255,0.04)',
    '--bg-card-hover': 'rgba(255,255,255,0.08)',
    '--glow': 'rgba(59,130,246,0.12)',
    '--border': 'rgba(59,130,246,0.15)',
    '--border-hover': 'rgba(59,130,246,0.4)',
    '--shadow-accent': '0 8px 32px rgba(59,130,246,0.2)',
  },
};

const DEFAULT_SETTINGS = {
  theme: 'gold-navy',
  accentColor: '#c9a84c',
  bgColor: '#0d1b2a',
  font: "'Poppins', Arial, sans-serif",
  firmName: 'SK Reform Law',
  tagline: 'Kabataan. Batas. Pagbabago.',
  heroBg: 'gradient',
  animations: true,
};

let currentSettings = { ...DEFAULT_SETTINGS };

// ─── Initialize on DOMContentLoaded ─────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applySiteConfig();        // apply social links, program links from config.js
  initEmailJS();            // initialise EmailJS if credentials are set
  initNavbar();
  initParticles();
  initScrollAnimations();
  initFadeAnimations();
  initParallax();
  initHeroFade();
  initImageLoading();
  initTestimonials();
  initScrollTop();
  setFooterYear();
  markNavActive();
});

// ─── Org Chart Modal ───────────────────────────────
function openChartModal() {
  const modal = document.getElementById('chart-modal');
  if (!modal) return;
  modal.style.display = 'flex';
  // Force reflow for animation
  modal.offsetHeight;
  requestAnimationFrame(() => modal.classList.add('open'));
  document.body.style.overflow = 'hidden';
}

function closeChartModal() {
  const modal = document.getElementById('chart-modal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { modal.style.display = 'none'; }, 380);
}

function closeChartModalBg(e) {
  if (e.target === document.getElementById('chart-modal')) closeChartModal();
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeChartModal();
});



// ─── Navbar ───────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 30);
    lastScroll = scrollY;
  });
}

function markNavActive() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(s => observer.observe(s));
}

function toggleMobile() {
  const menu = document.getElementById('mobile-menu');
  const ham = document.getElementById('hamburger');
  menu.classList.toggle('open');
  ham.classList.toggle('open');
}

function closeMobile() {
  document.getElementById('mobile-menu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// ─── Hero Particles ───────────────────────────────────
function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;
  const count = 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.width = (Math.random() * 3 + 1) + 'px';
    p.style.height = p.style.width;
    p.style.animationDuration = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay = (Math.random() * 15) + 's';
    p.style.opacity = Math.random() * 0.6 + 0.2;
    container.appendChild(p);
  }
}

// ─── Scroll Animations (legacy data-aos) ─────────────
function initScrollAnimations() {
  const els = document.querySelectorAll('[data-aos]');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('animated');
        observer.unobserve(e.target); // one-way for legacy elements
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => observer.observe(el));
}

// ─── Bidirectional Fade Animations ───────────────────
function initFadeAnimations() {
  const els = document.querySelectorAll('[data-fade]');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        // Fade OUT when element leaves viewport (bidirectional)
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => observer.observe(el));
}

// ─── Testimonials Slider ──────────────────────────────
let currentSlide = 0;
let slideCount = 0;
let autoSlide;

function initTestimonials() {
  const track = document.getElementById('testimonial-track');
  const dotsContainer = document.getElementById('testi-dots');
  if (!track) return;
  slideCount = track.children.length;
  // Create dots
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
  startAutoSlide();
}

function goToSlide(index) {
  const track = document.getElementById('testimonial-track');
  currentSlide = (index + slideCount) % slideCount;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.testi-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
  resetAutoSlide();
}

function nextTestimonial() { goToSlide(currentSlide + 1); }
function prevTestimonial() { goToSlide(currentSlide - 1); }

function startAutoSlide() {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

// ─── Scroll Top ───────────────────────────────────────
function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Hero Parallax Scroll ─────────────────────────────
function initParallax() {
  const wrap = document.getElementById('hero-parallax-wrap');
  if (!wrap) return;
  // Only do parallax if image was actually added (has a src attribute)
  const img = wrap.querySelector('.hero-bg-img');
  if (!img || !img.getAttribute('src')) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const hero = document.getElementById('home');
        if (hero && scrollY < hero.offsetHeight * 1.5) {
          // Move bg at ~42% of scroll speed — slower = deeper parallax
          wrap.style.transform = `translateY(${scrollY * 0.42}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Mark wrap so CSS can deepen the overlay
  img.addEventListener('load', () => wrap.classList.add('has-image'));
  // If image was already cached
  if (img.complete && img.naturalHeight > 0) wrap.classList.add('has-image');
}

// ─── Hero Content Fades Out on Scroll ────────────────
function initHeroFade() {
  const heroContent = document.getElementById('hero-content');
  if (!heroContent) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const hero = document.getElementById('home');
        if (!hero) { ticking = false; return; }
        const heroH = hero.offsetHeight;
        // Start fading after 10% scroll, fully gone at 65% hero height
        const ratio = Math.max(0, Math.min(1, (scrollY - heroH * 0.1) / (heroH * 0.55)));
        heroContent.style.opacity = 1 - ratio;
        heroContent.style.transform = `translateY(${scrollY * 0.1}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ─── Officer, Program & Logo Image Loading ────────────
function initImageLoading() {
  // ── SK Logo images (navbar, about, footer) ──
  document.querySelectorAll('.logo-img').forEach(img => {
    const src = img.getAttribute('src');
    if (!src || src === '') return; // no logo set — keep the "SK" text fallback

    const mark = img.closest('.logo-mark');

    img.addEventListener('load', () => {
      img.classList.add('loaded');
      if (mark) mark.classList.add('has-logo'); // hides the "SK" text
    });
    img.addEventListener('error', () => {
      img.style.display = 'none'; // bad path — show "SK" fallback
    });

    // If the image was already cached by the browser
    if (img.complete && img.naturalHeight > 0) {
      img.classList.add('loaded');
      if (mark) mark.classList.add('has-logo');
    }
  });

  // ── Officer photos ──
  document.querySelectorAll('.officer-photo-img').forEach(img => {
    const src = img.getAttribute('src');
    if (!src || src === '') return;
    img.addEventListener('load', () => {
      img.classList.add('loaded');
      const slot = img.closest('.officer-photo-slot');
      if (slot) slot.classList.add('has-photo');
    });
    img.addEventListener('error', () => { img.style.display = 'none'; });
    if (img.complete && img.naturalHeight > 0) {
      img.classList.add('loaded');
      const slot = img.closest('.officer-photo-slot');
      if (slot) slot.classList.add('has-photo');
    }
  });

  // ── Program card images ──
  document.querySelectorAll('.card-img').forEach(img => {
    const src = img.getAttribute('src');
    if (!src || src === '') return;
    img.addEventListener('load', () => img.classList.add('loaded'));
    img.addEventListener('error', () => { img.style.display = 'none'; });
    if (img.complete && img.naturalHeight > 0) img.classList.add('loaded');
  });
}

// ─── Footer Year ──────────────────────────────────────
function setFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

// ─── Contact Form (EmailJS) ───────────────────────────
async function handleFormSubmit(e) {
  e.preventDefault();

  // — Honeypot bot check
  const hp = document.getElementById('hp_field');
  if (hp && hp.value.trim() !== '') return;

  // — Rate limiting (60-second cooldown)
  if (!checkRateLimit()) {
    showToast('⏳ Please wait a moment before sending another message.');
    return;
  }

  // — Collect & sanitise values
  const name        = sanitize(document.getElementById('full-name').value.trim());
  const email       = sanitize(document.getElementById('email').value.trim());
  const phone       = sanitize(document.getElementById('phone').value.trim());
  const inquiryType = sanitize(document.getElementById('inquiry-type').value.trim());
  const message     = sanitize(document.getElementById('message').value.trim());
  const privacy     = document.getElementById('privacy').checked;

  // — Validate
  const errors = validateContactForm({ name, email, phone, inquiryType, message, privacy });
  if (errors.length > 0) {
    showToast('⚠️ ' + errors[0]);
    return;
  }

  // — UI: loading state
  const btn     = document.getElementById('submit-btn');
  const txtEl   = document.getElementById('submit-text');
  const loadEl  = document.getElementById('submit-loading');
  btn.disabled        = true;
  txtEl.style.display = 'none';
  loadEl.style.display = 'inline';

  const params = {
    from_name:    name,
    from_email:   email,
    reply_to:     email,
    phone:        phone || 'Not provided',
    inquiry_type: inquiryType || 'General Inquiry',
    message:      message,
    to_name:      'SK Council',
  };

  try {
    await sendWithEmailJS(params);
    recordSubmission();
    showFormSuccess();
  } catch (err) {
    if (err.message === 'not-configured') {
      // Demo mode — EmailJS not set up yet, still show success
      recordSubmission();
      showFormSuccess();
    } else {
      showToast('❌ Could not send. Please email us directly at skreformlaw.zoneiii@gmail.com');
      console.error('EmailJS error:', err);
    }
  } finally {
    btn.disabled         = false;
    txtEl.style.display  = 'inline';
    loadEl.style.display = 'none';
  }
}

function showFormSuccess() {
  document.getElementById('contact-form').style.display = 'none';
  const el = document.getElementById('form-success');
  el.style.display        = 'flex';
  el.style.flexDirection  = 'column';
  el.style.alignItems     = 'center';
}

// ─── Toast Notification ───────────────────────────────
function showToast(msg) {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.textContent = msg;
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '90px',
    left: '50%',
    transform: 'translateX(-50%) translateY(20px)',
    background: '#0d1b2a',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    padding: '12px 24px',
    borderRadius: '50px',
    fontSize: '0.9rem',
    fontWeight: '600',
    zIndex: '99999',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    opacity: '0',
    transition: 'all 0.3s ease',
    whiteSpace: 'nowrap',
  });
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// ─── Color Utilities ──────────────────────────────────
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

function hexToPickerColor(hex) {
  // Ensure it's a valid 6-char hex
  if (!hex) return '#000000';
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  return '#' + hex.slice(0, 6);
}

function lighten(hex, pct) {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const r = Math.min(255, Math.round(rgb.r + (255 - rgb.r) * pct / 100));
  const g = Math.min(255, Math.round(rgb.g + (255 - rgb.g) * pct / 100));
  const b = Math.min(255, Math.round(rgb.b + (255 - rgb.b) * pct / 100));
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

function darken(hex, pct) {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const r = Math.max(0, Math.round(rgb.r * (1 - pct / 100)));
  const g = Math.max(0, Math.round(rgb.g * (1 - pct / 100)));
  const b = Math.max(0, Math.round(rgb.b * (1 - pct / 100)));
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

// ─── Counter Animation ────────────────────────────────
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num');
  counters.forEach(counter => {
    const target = counter.textContent;
    const number = parseInt(target.replace(/\D/g, ''));
    const suffix = target.replace(/[\d]/g, '');
    if (!number) return;
    let current = 0;
    const step = number / 60;
    const update = () => {
      current = Math.min(current + step, number);
      counter.textContent = Math.round(current) + suffix;
      if (current < number) requestAnimationFrame(update);
    };
    update();
  });
}

// Trigger counter animation when stats are visible
const statsObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounters();
      statsObs.disconnect();
    }
  });
}, { threshold: 0.5 });
window.addEventListener('DOMContentLoaded', () => {
  const stats = document.querySelector('.hero-stats');
  if (stats) statsObs.observe(stats);
});


// ─── Apply Site Config (from config.js) ──────────────────────────────────────
function applySiteConfig() {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  // ── Social media links ────────────────────────────────────────────────────
  if (cfg.social) {
    const titleMap = { 'Facebook': 'facebook', 'Instagram': 'instagram', 'TikTok': 'tiktok', 'YouTube': 'youtube' };
    document.querySelectorAll('.social-btn').forEach(btn => {
      const key = titleMap[btn.getAttribute('title')];
      if (!key) return;
      const url = cfg.social[key];
      if (url && url !== '#') {
        btn.setAttribute('href', url);
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  // ── Program "Learn More" links ────────────────────────────────────────────
  if (cfg.programs) {
    document.querySelectorAll('[data-program]').forEach(link => {
      const key = link.getAttribute('data-program');
      const url = cfg.programs[key];
      if (!url) return;
      if (url.startsWith('http')) {
        link.setAttribute('href', url);
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      } else {
        link.setAttribute('href', url);
      }
    });
  }
}

// ─── EmailJS Initialisation ───────────────────────────────────────────────────
function initEmailJS() {
  try {
    const cfg = window.SITE_CONFIG?.emailjs;
    if (!cfg || cfg.publicKey === 'YOUR_PUBLIC_KEY') return;
    if (typeof emailjs === 'undefined') return;
    emailjs.init(cfg.publicKey);
  } catch (err) {
    console.warn('EmailJS init failed:', err);
  }
}

// ─── Send via EmailJS ─────────────────────────────────────────────────────────
async function sendWithEmailJS(params) {
  const cfg = window.SITE_CONFIG?.emailjs;
  if (!cfg || cfg.publicKey === 'YOUR_PUBLIC_KEY' || typeof emailjs === 'undefined') {
    throw new Error('not-configured');
  }
  // Send notification to SK Council
  await emailjs.send(cfg.serviceId, cfg.templateId, params);
  // Auto-reply to sender (non-critical)
  if (cfg.autoReplyTemplateId && cfg.autoReplyTemplateId !== 'YOUR_AUTOREPLY_TEMPLATE') {
    try { await emailjs.send(cfg.serviceId, cfg.autoReplyTemplateId, params); }
    catch (e) { console.warn('Auto-reply failed (non-critical):', e); }
  }
}

// ─── Form Validation ─────────────────────────────────────────────────────────
function validateContactForm({ name, email, phone, inquiryType, message, privacy }) {
  const errors = [];
  if (!name || name.length < 2)
    errors.push('Please enter your full name (at least 2 characters).');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.push('Please enter a valid email address.');
  if (phone && !/^[+\d\s\-()\\.]{7,20}$/.test(phone))
    errors.push('Please enter a valid phone number.');
  if (!inquiryType)
    errors.push('Please select an inquiry type.');
  if (!message || message.length < 10)
    errors.push('Your message must be at least 10 characters long.');
  if (!privacy)
    errors.push('Please agree to the Privacy Policy to continue.');
  return errors;
}

// ─── Input Sanitisation ───────────────────────────────────────────────────────
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;').trim();
}

// ─── Rate Limiting (60-second cooldown between submissions) ──────────────────
function checkRateLimit() {
  try {
    const last = parseInt(localStorage.getItem('sk_form_last_submit') || '0', 10);
    return (Date.now() - last) > 60000;
  } catch { return true; }
}

function recordSubmission() {
  try { localStorage.setItem('sk_form_last_submit', Date.now().toString()); }
  catch { /* ignore */ }
}
