
/* ==========================================================================
   AMBIENT CANVAS PARTICLE SYSTEM
   ========================================================================== */
(function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(width / 20), 60);

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1,
      alpha: Math.random() * 0.5 + 0.2,
    });
  }

  let mouse = { x: width / 2, y: height / 2 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines & particles
    for (let i = 0; i < particles.length; i++) {
      let p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124, 111, 255, ${p.alpha})`;
      ctx.fill();

      // Connect near mouse
      let dx = mouse.x - p.x;
      let dy = mouse.y - p.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(100, 255, 218, ${0.2 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
})();


/* ==========================================================================
   3D CARD HOVER TILT EFFECT
   ========================================================================== */
(function init3DTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // Skip touch devices

  const cards = document.querySelectorAll('.tilt-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6; // Max 6deg tilt
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
})();


/* ==========================================================================
   PROJECT CATEGORY FILTERING
   ========================================================================== */
(function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.projects-grid .project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category') || '';
        if (filter === 'all' || cat.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
})();


/* ==========================================================================
   NAVIGATION & ACTIVE SCROLL SPY
   ========================================================================== */
(function initNav() {
  const nav      = document.querySelector('nav');
  const links    = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');
  const toggle   = document.querySelector('.nav-toggle');
  const linkList = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

  if (toggle) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      linkList.classList.toggle('open');
    });
    links.forEach(a => a.addEventListener('click', () => {
      toggle.classList.remove('open');
      linkList.classList.remove('open');
    }));
  }
})();


/* ==========================================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================================== */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = (i % 4) * 80;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(el => observer.observe(el));
})();


/* ==========================================================================
   CERTIFICATE MODAL POPUP
   ========================================================================== */
(function initCertModal() {
  const modal   = document.getElementById('certModal');
  const modalImg = document.getElementById('certModalImg');
  const modalCap = document.getElementById('certModalCaption');

  window.openCertModal = function (imgSrc, caption) {
    if (!modal) return;
    if (modalImg && imgSrc) modalImg.src = imgSrc;
    if (modalCap && caption) modalCap.textContent = caption;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeCertModal = function (e) {
    if (!modal) return;
    if (!e || e.currentTarget === modal || e.currentTarget.classList.contains('cert-modal-close')) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) window.closeCertModal(e);
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') window.closeCertModal();
  });
})();


/* ==========================================================================
   TYPING ANIMATION
   ========================================================================== */
(function initTyping() {
  const el = document.querySelector('.hero-role');
  if (!el) return;

  const phrases = [
    'Frontend Web Developer',
    'React & UI/UX Specialist',
    'UI/UX Designer & Researcher',
    'Digital Marketing Strategist',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let paused    = false;

  function tick() {
    const phrase = phrases[phraseIdx];

    if (!deleting && charIdx <= phrase.length) {
      el.textContent = phrase.slice(0, charIdx++);
    } else if (deleting && charIdx >= 0) {
      el.textContent = phrase.slice(0, charIdx--);
    }

    if (!deleting && charIdx > phrase.length) {
      paused = true;
      setTimeout(() => { deleting = true; paused = false; tick(); }, 1800);
      return;
    }
    if (deleting && charIdx < 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      charIdx = 0;
    }

    if (!paused) setTimeout(tick, deleting ? 45 : 90);
  }

  setTimeout(tick, 1200);
})();


/* ==========================================================================
   STAT COUNTER ANIMATION
   ========================================================================== */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const parse = (str) => parseFloat(str.replace(/[^0-9.]/g, ''));
  const suffix = (str) => str.replace(/[0-9.]/g, '');

  const animateCounter = (el) => {
    const target   = parse(el.textContent);
    const end      = suffix(el.textContent);
    const duration = 1200;
    const start    = performance.now();

    if (isNaN(target)) return;

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3);
      const value    = target * ease;
      el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + end;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));
})();


/* ==========================================================================
   INTERACTIVE 3D MODEL DRAG-TO-ROTATE ENGINE
   ========================================================================== */
(function initInteractive3DModel() {
  const container = document.getElementById('hero3dContainer');
  const wrapper = document.getElementById('hero3dWrapper');
  if (!container || !wrapper) return;

  let isDragging = false;
  let startX = 0, startY = 0;
  let currentRotX = 0, currentRotY = 0;
  let targetRotX = 0, targetRotY = 0;
  let autoRotateAngle = 0;
  let isIdle = true;
  let idleTimeout = null;

  function render3D() {
    if (isIdle && !isDragging) {
      autoRotateAngle += 0.025;
      targetRotY = Math.sin(autoRotateAngle) * 18; // Smooth 3D oscillating roll
      targetRotX = Math.cos(autoRotateAngle * 0.7) * 7;
    }

    currentRotX += (targetRotX - currentRotX) * 0.1;
    currentRotY += (targetRotY - currentRotY) * 0.1;

    wrapper.style.transform = `rotateX(${currentRotX.toFixed(2)}deg) rotateY(${currentRotY.toFixed(2)}deg) scale(1.03)`;
    requestAnimationFrame(render3D);
  }

  // Pointer Down (Mouse or Touch)
  function onPointerDown(e) {
    isDragging = true;
    isIdle = false;
    clearTimeout(idleTimeout);
    container.style.cursor = 'grabbing';
    startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    startY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
  }

  // Pointer Move (Mouse or Touch)
  function onPointerMove(e) {
    if (!isDragging) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || startX;
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || startY;

    const dx = clientX - startX;
    const dy = clientY - startY;

    targetRotY += dx * 0.45;
    targetRotX -= dy * 0.45;

    // Limit vertical rotation to [-45deg, 45deg]
    targetRotX = Math.max(-45, Math.min(45, targetRotX));

    startX = clientX;
    startY = clientY;
  }

  // Pointer Up
  function onPointerUp() {
    if (isDragging) {
      isDragging = false;
      container.style.cursor = 'grab';
      idleTimeout = setTimeout(() => { isIdle = true; }, 3500);
    }
  }

  container.addEventListener('mousedown', onPointerDown);
  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('mouseup', onPointerUp);

  container.addEventListener('touchstart', onPointerDown, { passive: true });
  window.addEventListener('touchmove', onPointerMove, { passive: true });
  window.addEventListener('touchend', onPointerUp);

  render3D();
})();
