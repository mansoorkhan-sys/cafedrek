/**
 * CAFE SUNADRA — script.js
 * Anime-themed interactions: Preloader, Custom Cursor, Canvas Particles,
 * Parallax, Scroll Reveal, Menu Tabs, Form Validation, Power Level Counter,
 * Music Toggle, Scroll Progress Bar, Active Nav Highlight, Hamburger Menu.
 */

'use strict';

/* =========================================
   1. PRELOADER
   ========================================= */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    setTimeout(() => preloader.remove(), 700);
    // Start all entrance animations after load
    initPowerLevel();
  }, 2200);
});

/* =========================================
   2. CUSTOM CURSOR
   ========================================= */
const cursorOuter = document.getElementById('cursor-outer');
const cursorInner = document.getElementById('cursor-inner');
let mouseX = 0, mouseY = 0, outerX = 0, outerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorInner.style.left = mouseX + 'px';
  cursorInner.style.top  = mouseY + 'px';
});

// Smooth cursor outer follow
(function animateCursor() {
  outerX += (mouseX - outerX) * 0.12;
  outerY += (mouseY - outerY) * 0.12;
  cursorOuter.style.left = outerX + 'px';
  cursorOuter.style.top  = outerY + 'px';
  requestAnimationFrame(animateCursor);
})();

// Cursor scale on interactive elements
document.querySelectorAll('a, button, .menu-card, .menu-tab, .date-visual-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOuter.style.transform = 'translate(-50%,-50%) scale(1.7)';
    cursorOuter.style.borderColor = '#ff6b00';
    cursorInner.style.transform = 'translate(-50%,-50%) scale(0.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursorOuter.style.transform = 'translate(-50%,-50%) scale(1)';
    cursorOuter.style.borderColor = '';
    cursorInner.style.transform = 'translate(-50%,-50%) scale(1)';
  });
});

/* =========================================
   3. SCROLL PROGRESS BAR
   ========================================= */
const progressBar = document.getElementById('scroll-progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollTop / docHeight * 100) + '%';
}, { passive: true });

/* =========================================
   4. NAVBAR — Scroll style + Active section
   ========================================= */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id], div[id].char-section');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  highlightActiveNav();
}, { passive: true });

function highlightActiveNav() {
  let current = '';
  document.querySelectorAll('section[id]').forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

/* =========================================
   5. HAMBURGER MENU
   ========================================= */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});
// Close on link click
navLinksEl.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

/* =========================================
   6. HERO CANVAS — animated particle field
   ========================================= */
(function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#ff6b00', '#8b00ff', '#00bfff', '#e60026', '#ffd700'];
  const COUNT  = window.innerWidth < 700 ? 60 : 120;

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * 1920,
      y: Math.random() * 1080,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * Math.PI * 2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const t = Date.now() * 0.001;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += 0.02;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      const alpha = p.alpha * (0.5 + 0.5 * Math.sin(p.pulse));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha;
      ctx.fill();
      // Glow
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* =========================================
   7. PARALLAX — Hero content + characters
   ========================================= */
const heroContent  = document.getElementById('hero-content');
const heroChars    = document.getElementById('hero-characters');
const layerDeep    = document.getElementById('layer-deep');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroContent) heroContent.style.transform = `translateY(${y * 0.3}px)`;
  if (layerDeep)   layerDeep.style.transform   = `translateY(${y * 0.15}px)`;
  if (heroChars) {
    heroChars.querySelectorAll('.char-silhouette').forEach(el => {
      const speed = parseFloat(el.dataset.speed) || 0.2;
      el.style.transform = `translateY(${y * speed}px)`;
    });
  }
}, { passive: true });

/* =========================================
   8. SCROLL REVEAL — elements with class
   ========================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));

/* =========================================
   9. MENU CARD REVEAL — staggered on scroll
   ========================================= */
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const cards = e.target.querySelectorAll('.menu-card[data-reveal]');
      cards.forEach((card, i) => {
        setTimeout(() => card.classList.add('revealed'), i * 120);
      });
      cardObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.menu-grid').forEach(g => cardObserver.observe(g));

/* =========================================
   10. MENU TABS
   ========================================= */
const menuTabs = document.querySelectorAll('.menu-tab');
menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    menuTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.menu-grid').forEach(g => {
      const isActive = g.id === 'tab-' + target;
      g.classList.toggle('active', isActive);
      if (isActive) {
        // Trigger card reveal for newly shown tab
        g.querySelectorAll('.menu-card[data-reveal]').forEach((card, i) => {
          card.classList.remove('revealed');
          setTimeout(() => card.classList.add('revealed'), i * 120 + 50);
        });
      }
    });
  });
});

/* =========================================
   11. DATE ZONE FLOATING PARTICLES
   ========================================= */
(function initDateParticles() {
  const container = document.getElementById('datezone-particles');
  if (!container) return;
  const symbols = ['♥', '✦', '🌸', '★', '✧', '◆'];
  for (let i = 0; i < 30; i++) {
    const el = document.createElement('span');
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.cssText = `
      position:absolute;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      font-size:${Math.random()*16+8}px;
      color:rgba(199,125,255,${Math.random()*0.4+0.1});
      animation: floatParticle ${Math.random()*6+4}s ease-in-out infinite;
      animation-delay:${Math.random()*5}s;
      pointer-events:none;
      user-select:none;
    `;
    container.appendChild(el);
  }
})();

// Add CSS for floatParticle keyframe dynamically
const styleEl = document.createElement('style');
styleEl.textContent = `
@keyframes floatParticle {
  0%,100%{transform:translateY(0) rotate(0deg);opacity:0.4;}
  50%{transform:translateY(-30px) rotate(15deg);opacity:0.9;}
}`;
document.head.appendChild(styleEl);

/* =========================================
   12. POWER LEVEL COUNTER
   ========================================= */
function initPowerLevel() {
  const numEl = document.getElementById('power-level-num');
  const barEl = document.querySelector('.pl-bar');
  if (!numEl) return;

  const plObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(numEl, 0, 9001, 2000);
        if (barEl) {
          setTimeout(() => barEl.style.width = '100%', 100);
        }
        plObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  plObserver.observe(numEl);
}

function animateCounter(el, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(start + range * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = '>9000!';
  }
  requestAnimationFrame(update);
}

/* =========================================
   13. CONTACT FORM VALIDATION
   ========================================= */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const nameEl  = document.getElementById('name');
    const emailEl = document.getElementById('email');
    const msgEl   = document.getElementById('message');

    clearError('name-error');
    clearError('email-error');
    clearError('message-error');

    if (!nameEl.value.trim() || nameEl.value.trim().length < 2) {
      showError('name-error', 'Please enter your name (min 2 characters).');
      valid = false;
    }
    if (!emailEl.value.trim() || !isValidEmail(emailEl.value)) {
      showError('email-error', 'Please enter a valid email address.');
      valid = false;
    }
    if (!msgEl.value.trim() || msgEl.value.trim().length < 10) {
      showError('message-error', 'Message must be at least 10 characters.');
      valid = false;
    }

    if (valid) sendForm(emailEl.value);
  });

  // Real-time validation on blur
  ['name','email','message'].forEach(id => {
    document.getElementById(id)?.addEventListener('blur', () => validate(id));
  });
}

function validate(id) {
  const el = document.getElementById(id);
  if (!el) return;
  clearError(id + '-error');
  if (id === 'name'    && el.value.trim().length < 2)   showError('name-error',    'Name too short.');
  if (id === 'email'   && !isValidEmail(el.value))       showError('email-error',   'Invalid email.');
  if (id === 'message' && el.value.trim().length < 10)   showError('message-error', 'Too short.');
}

function sendForm(email) {
  const btn = form.querySelector('.btn-submit');
  const btnText    = btn.querySelector('.btn-text');
  const btnLoading = btn.querySelector('.btn-loading');
  btn.disabled = true;
  btnText.hidden = true;
  btnLoading.hidden = false;

  // Simulate network request
  setTimeout(() => {
    form.hidden = true;
    const successEl = document.getElementById('form-success');
    successEl.hidden = false;
    document.getElementById('success-email').textContent = email;
    successEl.style.animation = 'fadeInUp 0.5s ease both';
  }, 1500);
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.style.animation = 'none'; requestAnimationFrame(() => el.style.animation = 'fadeInUp 0.3s ease'); }
}
function clearError(id) { const el = document.getElementById(id); if (el) el.textContent = ''; }
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

/* =========================================
   14. MUSIC TOGGLE (Placeholder)
   ========================================= */
const musicBtn = document.getElementById('music-toggle');
const musicLabel = musicBtn.querySelector('.music-label');
let audioCtx = null;
let musicNodes = [];
let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (!isPlaying) {
    startAnimeAmbient();
  } else {
    stopAnimeAmbient();
  }
});

function startAnimeAmbient() {
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    // Generate a simple ambient lo-fi style tone layering
    const notes = [261.63, 329.63, 392.00, 523.25]; // C, E, G, C5
    notes.forEach((freq, i) => {
      const osc  = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filt = audioCtx.createBiquadFilter();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      filt.type = 'lowpass';
      filt.frequency.value = 800;
      gain.gain.value = 0.03;
      osc.connect(filt);
      filt.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      musicNodes.push({ osc, gain });
    });
    isPlaying = true;
    musicBtn.classList.add('playing');
    musicLabel.textContent = 'PAUSE';
  } catch (err) {
    musicLabel.textContent = 'N/A';
  }
}

function stopAnimeAmbient() {
  musicNodes.forEach(({ osc, gain }) => {
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
    osc.stop(audioCtx.currentTime + 0.3);
  });
  musicNodes = [];
  isPlaying = false;
  musicBtn.classList.remove('playing');
  musicLabel.textContent = 'MUSIC';
}

/* =========================================
   15. CHARACTER SECTION FLOATING AURA
   ========================================= */
document.querySelectorAll('.char-section').forEach(section => {
  const aura = section.querySelector('.aura-field');
  if (!aura) return;
  let offsetY = 0;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const animate = () => {
          offsetY += 0.5;
          const x = 50 + 8 * Math.sin(offsetY * 0.015);
          const y = 50 + 8 * Math.cos(offsetY * 0.02);
          aura.style.backgroundPosition = `${x}% ${y}%`;
          if (entry.isIntersecting) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    });
  }, { threshold: 0 });
  obs.observe(section);
});

/* =========================================
   16. SMOOTH ANCHOR SCROLL
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =========================================
   17. MENU CARD INITIAL REVEAL CHECK
   ========================================= */
// Trigger reveal for cards already in view on load
window.addEventListener('load', () => {
  document.querySelector('.menu-grid.active')?.querySelectorAll('.menu-card[data-reveal]').forEach((card, i) => {
    setTimeout(() => card.classList.add('revealed'), i * 100 + 800);
  });
});
