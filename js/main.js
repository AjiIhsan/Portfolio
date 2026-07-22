/* ============================================================
   AJI IHSAN BAYUMI — PORTFOLIO JAVASCRIPT
   Smooth Scroll | Animations | Mobile Nav | Active Link
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Smooth Scroll for Anchor Links ──────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        const offset = 80; // account for fixed header
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });

        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });

  // ── Mobile Navigation ───────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  function openMobileMenu() {
    hamburger.classList.add('hamburger--active');
    mobileMenu.classList.add('mobile-menu--open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('hamburger--active');
    mobileMenu.classList.remove('mobile-menu--open');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('mobile-menu--open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  // Close mobile menu when clicking a link
  document.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // ── Intersection Observer — Scroll Animations ───────────────
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-on-scroll--visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => observer.observe(el));

  // ── Active Nav Link on Scroll ───────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  function updateActiveLink() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        // Desktop nav
        navLinks.forEach(link => {
          link.classList.remove('nav-link--active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('nav-link--active');
          }
        });
        // Mobile nav
        mobileLinks.forEach(link => {
          link.classList.remove('mobile-menu__link--active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('mobile-menu__link--active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink(); // initial call

  // ── Auto Copyright Year ─────────────────────────────────────
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ── Header Shadow on Scroll ─────────────────────────────────
  const header = document.querySelector('.header');

  function updateHeaderShadow() {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 20px rgba(244, 63, 94, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04)';
    } else {
      header.style.boxShadow = 'none';
    }
  }

  window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  updateHeaderShadow();

});
