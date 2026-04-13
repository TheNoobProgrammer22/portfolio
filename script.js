/* ================================================
   CINEMATIC PORTFOLIO — SCRIPTS
   ================================================ */

(function () {
  'use strict';

  /* ---------- PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('done');
      animateHero();
    }, 800);
  });

  /* ---------- CUSTOM CURSOR ---------- */
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0, ringX = 0, ringY = 0;

  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouch) {
    dot.style.display = 'none';
    ring.style.display = 'none';
  } else {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    document.addEventListener('mousedown', () => ring.classList.add('click'));
    document.addEventListener('mouseup', () => ring.classList.remove('click'));

    // Hover targets
    const hoverEls = 'a, button, .portfolio-item, .service-card, .filter-btn, .social-icon, .submit-btn';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverEls)) {
        dot.classList.add('hover');
        ring.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverEls)) {
        dot.classList.remove('hover');
        ring.classList.remove('hover');
      }
    });

    // Smooth follow loop
    function cursorLoop() {
      dotX += (mouseX - dotX) * 0.25;
      dotY += (mouseY - dotY) * 0.25;
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      dot.style.left = dotX + 'px';
      dot.style.top = dotY + 'px';
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(cursorLoop);
    }
    cursorLoop();
  }

  /* ---------- NAVBAR ---------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---------- HERO ANIMATION (GSAP) ---------- */
  function animateHero() {
    if (typeof gsap === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.hero-subtitle', { opacity: 1, y: 0, duration: 1 }, 0.2)
      .to('.hero-name', { opacity: 1, y: 0, stagger: 0.15, duration: 1.2 }, 0.4)
      .to('.hero-tagline', { opacity: 1, y: 0, duration: 1 }, 0.9)
      .to('.hero-cta', { opacity: 1, y: 0, duration: 1 }, 1.1);

    // Parallax hero video
    gsap.to('#hero video', {
      y: '20%',
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  /* ---------- SCROLL ANIMATIONS ---------- */
  function initScrollAnimations() {
    if (typeof gsap === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    const els = document.querySelectorAll('[data-animate]');
    els.forEach((el) => {
      const delay = parseFloat(el.dataset.delay) || 0;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(el, {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1,
            delay: delay,
            ease: 'power2.out',
          });
          el.classList.add('revealed');
        },
        once: true,
      });
    });
  }

  /* ---------- LAZY LOADING ---------- */
  function initLazyLoad() {
    const lazyImages = document.querySelectorAll('img.lazy');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              img.src = img.dataset.src;
              img.classList.remove('lazy');
              img.addEventListener('load', () => {
                img.style.opacity = '0';
                requestAnimationFrame(() => {
                  img.style.transition = 'opacity 0.6s ease';
                  img.style.opacity = '1';
                });
              });
              observer.unobserve(img);
            }
          });
        },
        { rootMargin: '200px' }
      );
      lazyImages.forEach((img) => observer.observe(img));
    } else {
      // Fallback
      lazyImages.forEach((img) => {
        img.src = img.dataset.src;
        img.classList.remove('lazy');
      });
    }
  }

  /* ---------- PORTFOLIO FILTERS ---------- */
  function initFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.portfolio-item');

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        items.forEach((item) => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.classList.remove('hidden');
            gsap.fromTo(item, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  /* ---------- LIGHTBOX ---------- */
  function initLightbox() {
    if (typeof GLightbox === 'undefined') return;
    const lightbox = GLightbox({
      selector: '[data-glightbox]',
      touchNavigation: true,
      keyboardNavigation: true,
      closeOnOutsideClick: true,
      plyr: undefined, // no video player needed
    });
  }

  /* ---------- CONTACT FORM ---------- */
  function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.submit-btn');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<span>Sent!</span>';
      btn.style.borderColor = '#4caf50';
      btn.style.color = '#4caf50';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.borderColor = '';
        btn.style.color = '';
        btn.disabled = false;
        form.reset();
      }, 2500);
    });
  }

  /* ---------- SMOOTH SCROLL FOR ANCHOR LINKS ---------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ---------- FILM GRAIN ANIMATION ---------- */
  function initFilmGrain() {
    const grain = document.querySelector('.film-grain');
    if (!grain) return;
    let frame = 0;
    function animateGrain() {
      frame++;
      if (frame % 3 === 0) {
        // Shift the grain position for a flickering effect
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        grain.style.backgroundPosition = `${x}% ${y}%`;
      }
      requestAnimationFrame(animateGrain);
    }
    if (!isTouch) animateGrain();
  }

  /* ---------- INIT ---------- */
  function init() {
    initScrollAnimations();
    initLazyLoad();
    initFilters();
    initLightbox();
    initForm();
    initSmoothScroll();
    initFilmGrain();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();