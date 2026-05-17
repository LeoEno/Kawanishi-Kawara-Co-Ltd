// ========================================
// 株式会社川西瓦店 - 共通JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {

  // ── Custom Cursor ──
  const cur = document.getElementById('cursor');
  if (cur) {
    document.addEventListener('mousemove', e => {
      cur.style.left = e.clientX + 'px';
      cur.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a,button,input,select,textarea,.service-card,.work-item,.testimonial-card').forEach(el => {
      el.addEventListener('mouseenter', () => cur.classList.add('hover'));
      el.addEventListener('mouseleave', () => cur.classList.remove('hover'));
    });
  }

  // ── Scroll Reveal ──
  const reveals = document.querySelectorAll('.reveal, .band-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 100 * (entry.target.dataset.delay || 0));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el, i) => {
    el.dataset.delay = i % 4;
    observer.observe(el);
  });

  // ── Stagger children in grid ──
  document.querySelectorAll('.services-grid .service-card, .works-grid .work-item, .testimonials-inner .testimonial-card, .process-steps .process-step, .band .band-item').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.08) + 's';
  });

  // ── Mobile Hamburger Menu ──
  // Create hamburger button if it doesn't exist
  const nav = document.querySelector('nav');
  const navLinks = document.querySelector('.nav-links');
  if (nav && navLinks && !document.querySelector('.hamburger')) {
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.setAttribute('aria-label', 'メニューを開く');
    hamburger.innerHTML = `
      <span></span>
      <span></span>
      <span></span>
    `;
    // Style the hamburger
    hamburger.style.cssText = `
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
      z-index: 101;
    `;
    hamburger.querySelectorAll('span').forEach(span => {
      span.style.cssText = `
        display: block;
        width: 24px;
        height: 2px;
        background: var(--ink, #1a1208);
        margin: 5px 0;
        transition: transform .3s, opacity .3s;
      `;
    });
    nav.appendChild(hamburger);

    // Show hamburger only on mobile
    const mq = window.matchMedia('(max-width: 900px)');
    const toggleMenu = () => {
      if (mq.matches) {
        hamburger.style.display = 'block';
        navLinks.style.display = 'none';
        navLinks.style.cssText = `
          position: fixed;
          top: 0;
          right: 0;
          width: 280px;
          height: 100vh;
          background: var(--white, #fdfbf7);
          flex-direction: column;
          padding: 5rem 2rem 2rem;
          gap: 1.5rem;
          box-shadow: -4px 0 24px rgba(0,0,0,0.1);
          transform: translateX(100%);
          transition: transform .35s ease;
          display: flex;
          z-index: 100;
        `;
      } else {
        hamburger.style.display = 'none';
        navLinks.style.cssText = '';
      }
    };
    mq.addEventListener('change', toggleMenu);
    toggleMenu();

    // Hamburger click toggle
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.style.transform === 'translateX(0px)';
      navLinks.style.transform = isOpen ? 'translateX(100%)' : 'translateX(0px)';
      hamburger.setAttribute('aria-label', isOpen ? 'メニューを開く' : 'メニューを閉じる');
      // Animate hamburger
      const spans = hamburger.querySelectorAll('span');
      if (!isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.style.transform = 'translateX(100%)';
        hamburger.setAttribute('aria-label', 'メニューを開く');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

});
