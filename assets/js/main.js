/* =============================================
   LINGESHWARAN G — PORTFOLIO MAIN JS
   Modules: Nav · Scroll · Skills · Form
   ============================================= */

'use strict';

/* ─── 1. MOBILE NAV ─── */
const navToggle = document.getElementById('nav-toggle');
const navMobile = document.getElementById('nav-mobile');
const closeLinks = document.querySelectorAll('[data-close]');

function openMobileMenu() {
  navMobile.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  navMobile.classList.remove('open');
  document.body.style.overflow = '';
}

if (navToggle) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navMobile.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
  });
}

closeLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

// Close on outside click
document.addEventListener('click', (e) => {
  if (
    navMobile &&
    navMobile.classList.contains('open') &&
    !navMobile.contains(e.target) &&
    !navToggle.contains(e.target)
  ) {
    closeMobileMenu();
  }
});

/* ─── 2. ACTIVE NAV LINK ON SCROLL ─── */
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('section[id], div[id]');

function setActiveLink() {
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const sectionTop    = section.offsetTop - 80;
    const sectionBottom = sectionTop + section.offsetHeight;
    const sectionId     = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });

/* ─── 3. HEADER SHADOW ON SCROLL ─── */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.3)';
  } else {
    header.style.boxShadow = 'none';
  }
}, { passive: true });

/* ─── 4. SKILL BAR ANIMATION (Intersection Observer) ─── */
const skillFills = document.querySelectorAll('.skill-card__fill');

function animateSkillBars(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillFills.forEach(fill => {
        const targetWidth = fill.getAttribute('data-width');
        fill.style.width = targetWidth + '%';
      });
      observer.disconnect(); // Only animate once
    }
  });
}

const skillsGrid = document.querySelector('.skills-grid');
if (skillsGrid) {
  const skillObserver = new IntersectionObserver(animateSkillBars, {
    threshold: 0.2,
  });
  skillObserver.observe(skillsGrid);
}

/* ─── 5. GENERAL SCROLL REVEAL (CSS class toggle) ─── */
const revealElements = document.querySelectorAll(
  '.section__tag, h2.section__title, .about__text, .about__cards, ' +
  '.what-card, .skill-card, .project-card, .bi-card, ' +
  '.cert-card, .ach-card, .edu-card, .timeline__item, ' +
  '.hire-box, .contact-link, .contact-form-wrap'
);

// Add base transition style via JS so CSS stays clean
revealElements.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = `opacity 0.5s ease ${(i % 6) * 0.07}s, transform 0.5s ease ${(i % 6) * 0.07}s`;
});

function revealOnScroll(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}

const revealObserver = new IntersectionObserver(revealOnScroll, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px',
});

revealElements.forEach(el => revealObserver.observe(el));

/* ─── 6. CONTACT FORM ─── */
const contactForm   = document.getElementById('contact-form');
const submitBtn     = document.getElementById('form-submit');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    // Formspree handles the actual submission (native POST)
    // We just animate the button state
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Sending...';
    submitBtn.disabled    = true;
    submitBtn.style.opacity = '0.7';

    // Let native form submission happen after a brief UI delay
    setTimeout(() => {
      submitBtn.textContent   = '✓ Message Sent!';
      submitBtn.style.background = '#3ecf8e';
      submitBtn.style.opacity    = '1';

      setTimeout(() => {
        submitBtn.textContent     = originalText;
        submitBtn.disabled        = false;
        submitBtn.style.background = '';
      }, 3000);
    }, 800);
  });
}

/* ─── 7. SMOOTH SCROLL POLYFILL (for older Safari) ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h') || '60', 10);
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
