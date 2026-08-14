/* ============================================================
   ABHISHEK PARETA — PORTFOLIO SCRIPT
   Vanilla JS only. Organized by feature for easy editing.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------
     1. LOADING SCREEN
     Hides the loader once the page content is ready.
     -------------------------------------------------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('loader-hide');
    }, 500);
  });
  // Fallback in case 'load' already fired or assets hang
  setTimeout(() => loader.classList.add('loader-hide'), 2500);


  /* --------------------------------------------------------
     2. NAVBAR: scroll state + mobile toggle
     -------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    toggleBackToTop();
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu after clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  /* --------------------------------------------------------
     3. DARK / LIGHT MODE TOGGLE
     Stores preference in memory only (no localStorage in this
     sandboxed environment — swap in localStorage when you host
     this yourself, see README).
     -------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
  });


  /* --------------------------------------------------------
     4. HERO TYPING ANIMATION
     CHANGE TYPED ROLES HERE — add or remove strings in the array.
     -------------------------------------------------------- */
  const typedEl = document.getElementById('typed');
  const roles = [
    'AI/ML Engineer',
    'Python Developer',
    'Data Analyst',
    'Cloud (AWS) Enthusiast'
  ];
  let roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop() {
    const current = roles[roleIndex];

    if (!deleting) {
      typedEl.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      typedEl.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 70);
  }
  typeLoop();


  /* --------------------------------------------------------
     5. NODE-GRAPH CANVAS BACKGROUND (Hero)
     Lightweight neural-net style particle graph — connects
     nearby nodes with lines, ambient drifting motion.
     -------------------------------------------------------- */
  const canvas = document.getElementById('nodeCanvas');
  const ctx = canvas.getContext('2d');
  let nodes = [];
  const NODE_COUNT_DESKTOP = 55;
  const NODE_COUNT_MOBILE = 26;
  const LINK_DIST = 150;

  function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }

  function initNodes() {
    const count = window.innerWidth < 700 ? NODE_COUNT_MOBILE : NODE_COUNT_DESKTOP;
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3
    }));
  }

  function drawNodes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const accent = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#7C5CFF';

    // update positions
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
    });

    // draw links
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - dist / LINK_DIST) * 0.35;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // draw nodes
    ctx.globalAlpha = 0.8;
    nodes.forEach(n => {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    requestAnimationFrame(drawNodes);
  }

  resizeCanvas();
  initNodes();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    drawNodes();
  }
  window.addEventListener('resize', () => {
    resizeCanvas();
    initNodes();
  });


  /* --------------------------------------------------------
     6. SCROLL REVEAL (IntersectionObserver)
     Adds .in-view to any .reveal element as it enters viewport.
     -------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));


  /* --------------------------------------------------------
     7. SKILL BAR FILL ANIMATION
     Fills each .skill-fill to its data-level when its card
     scrolls into view.
     -------------------------------------------------------- */
  const skillCards = document.querySelectorAll('.skill-card');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const level = entry.target.getAttribute('data-level') || 0;
        const fill = entry.target.querySelector('.skill-fill');
        fill.style.width = level + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillCards.forEach(card => skillObserver.observe(card));


  /* --------------------------------------------------------
     8. ANIMATED STAT COUNTERS
     Counts up any [data-count] element when scrolled into view.
     -------------------------------------------------------- */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }


  /* --------------------------------------------------------
     9. PROJECT FILTERING
     CHANGE FILTER CATEGORIES HERE — must match data-category
     values on .project-card elements in index.html.
     -------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  // Demo links without a real URL show a friendly notice instead of dead-ending
  document.querySelectorAll('.demo-link').forEach(link => {
    if (link.getAttribute('href') === '#') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        link.textContent = 'No live demo yet';
        setTimeout(() => { link.textContent = 'Live Demo'; }, 1800);
      });
    }
  });


  /* --------------------------------------------------------
     10. CONTACT FORM (client-side only demo)
     This portfolio has no backend. Wire this up to your own
     form endpoint (Formspree, EmailJS, your own API, etc).
     CHANGE FORM SUBMISSION LOGIC HERE.
     -------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      formStatus.textContent = 'Please fill in all fields correctly.';
      return;
    }
    // Placeholder behavior — replace with a real fetch() call to your endpoint
    formStatus.textContent = 'Message ready — connect a form endpoint in script.js to send it.';
    contactForm.reset();
  });


  /* --------------------------------------------------------
     11. BACK TO TOP BUTTON
     -------------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 480);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* --------------------------------------------------------
     12. FOOTER YEAR
     -------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();


  /* --------------------------------------------------------
     13. ACTIVE NAV LINK ON SCROLL
     Highlights the nav link matching the section in view.
     -------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${entry.target.id}`
            ? 'var(--accent)'
            : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(sec => sectionObserver.observe(sec));

});
