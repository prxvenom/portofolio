/* =====================================================
   script.js — Sadaq Yusuf Adan · Portfolio
   Comments included so a beginner can follow along!
   ===================================================== */


// ── 1. NAVBAR: add shadow when user scrolls down ──────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  // If scrolled more than 20px, add the "scrolled" class
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });


// ── 2. SCROLL REVEAL ──────────────────────────────────────────
// Elements with class "reveal" start invisible and slide up
// when they enter the screen viewport.

const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');  // trigger CSS transition
      observer.unobserve(entry.target);       // only animate once
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => observer.observe(el));


// ── 3. ACTIVE NAV LINK ────────────────────────────────────────
// Highlights the correct nav link based on which section is visible.

const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.45 });

sections.forEach(s => sectionObserver.observe(s));


// ── 4. SMOOTH SCROLL (accounts for fixed navbar height) ───────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
});


// ── 5. FOOTER YEAR ────────────────────────────────────────────
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


// ── 6. CONTACT FORM ───────────────────────────────────────────
// Simulates form submission with a loading state and success message.

function submitForm(e) {
  e.preventDefault(); // stop the page from reloading

  const btn     = document.getElementById('form-btn');
  const success = document.getElementById('form-success');

  // Show loading state
  btn.disabled  = true;
  btn.textContent = 'Sending...';

  // Simulate a short delay (like a real network request)
  setTimeout(() => {
    btn.textContent = '✓ Sent!';
    success.style.display = 'block';

    // Reset everything after 4 seconds
    setTimeout(() => {
      btn.disabled    = false;
      btn.innerHTML   = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
        Send Message`;
      success.style.display = 'none';
      document.getElementById('contact-form').reset();
    }, 4000);

  }, 1200);
}


// ── 7. SUBTLE CURSOR GLOW (light version) ─────────────────────
// Creates a soft indigo glow that follows the mouse cursor.

const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(79,70,229,0.055) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
  transform: translate(-50%, -50%);
  transition: left 0.15s ease, top 0.15s ease;
  left: -999px;
  top: -999px;
`;
document.body.appendChild(glow);

document.addEventListener('mousemove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});


// ── 8. NAV ACTIVE STYLE (injected) ────────────────────────────
// We inject a tiny bit of CSS so the active nav link works.
const style = document.createElement('style');
style.textContent = `
  .nav-links a.active {
    color: var(--accent) !important;
  }
  .nav-links a.active::after {
    transform: scaleX(1) !important;
  }
`;
document.head.appendChild(style);
