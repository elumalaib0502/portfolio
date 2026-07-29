/* ==========================================================================
   PORTFOLIO INTERACTION ENGINE & ANIMATION SCRIPTS
   Author: Elumalai B - Data Analyst Portfolio
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Canvas Particle Background
  initParticles();

  // Initialize Custom Cursor & Spotlight
  initCursor();

  // Initialize Typing Effect
  initTypingEffect();

  // Initialize Scroll Controls & Navbar
  initScrollHandler();

  // Initialize Animated Counters & Skill Bars
  initScrollTriggeredAnimations();

  // Initialize Contact Form & Toast
  initContactForm();

  // Initialize Modals
  initModals();

  // Initialize AOS if loaded
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100
    });
  }
});

/* ==========================================================================
   1. PARTICLES ENGINE (Interactive Canvas Network)
   ========================================================================== */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(width / 18), 70);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 2 + 1;
      this.color = Math.random() > 0.3 ? '#00f0ff' : '#0072ff';
      this.alpha = Math.random() * 0.6 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Connect close particles with blue lines
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#00f0ff';
          ctx.globalAlpha = (1 - dist / 130) * 0.15;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. CUSTOM CURSOR & SPOTLIGHT ENGINE
   ========================================================================== */
function initCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const follower = document.querySelector('.custom-cursor-follower');
  const spotlight = document.querySelector('.mouse-spotlight');

  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

    if (spotlight) {
      spotlight.style.left = `${mouseX}px`;
      spotlight.style.top = `${mouseY}px`;
    }
  });

  function renderFollower() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;

    follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
    requestAnimationFrame(renderFollower);
  }
  renderFollower();

  // Hover states on interactive elements
  const hoverElements = document.querySelectorAll('a, button, .glass-card, .skill-card, .btn');
  hoverElements.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ==========================================================================
   3. TYPING ANIMATION (Typed.js Integration or Fallback)
   ========================================================================== */
function initTypingEffect() {
  const typedTarget = document.getElementById('typed');
  if (!typedTarget) return;

  const phrases = [
    'Aspiring Data Analyst',
    'Python & SQL Specialist',
    'Power BI & Dashboard Creator',
    'Machine Learning Enthusiast',
    'Statistical Problem Solver'
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      typedTarget.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typeSpeed = 40;
    } else {
      typedTarget.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typeSpeed = 100;
    }

    if (!isDeleting && charIdx === currentPhrase.length) {
      isDeleting = true;
      typeSpeed = 2000; // Pause at end of word
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typeSpeed = 500; // Pause before typing next
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* ==========================================================================
   4. SCROLL & NAVBAR HANDLER
   ========================================================================== */
function initScrollHandler() {
  const navbar = document.querySelector('.navbar');
  const progressBar = document.querySelector('.scroll-progress-bar');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll Event Listener
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;

    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }

    if (navbar) {
      if (scrollTop > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Active Nav Item highlighting on scroll
    const sections = document.querySelectorAll('section');
    sections.forEach((sec) => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      const secId = sec.getAttribute('id');

      if (scrollTop >= secTop && scrollTop < secTop + secHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${secId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Hamburger menu toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }
}

/* ==========================================================================
   5. SCROLL TRIGGERED ANIMATIONS (Stats & Skill Progress)
   ========================================================================== */
function initScrollTriggeredAnimations() {
  const statNumbers = document.querySelectorAll('.stat-number');
  const progressFills = document.querySelectorAll('.progress-fill');
  let animatedStats = false;
  let animatedSkills = false;

  const observerOptions = {
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // Trigger Stats Counter
      if (entry.target.classList.contains('stats-section') && entry.isIntersecting && !animatedStats) {
        animatedStats = true;
        statNumbers.forEach((stat) => {
          const target = parseInt(stat.getAttribute('data-target') || '0', 10);
          let count = 0;
          const duration = 2000;
          const step = Math.ceil(target / (duration / 30));

          const counterInterval = setInterval(() => {
            count += step;
            if (count >= target) {
              stat.textContent = `${target}+`;
              clearInterval(counterInterval);
            } else {
              stat.textContent = `${count}+`;
            }
          }, 30);
        });
      }

      // Trigger Skill Progress Fill
      if (entry.target.classList.contains('skills-section') && entry.isIntersecting && !animatedSkills) {
        animatedSkills = true;
        progressFills.forEach((fill) => {
          const percent = fill.getAttribute('data-percent') || '0%';
          fill.style.width = percent;
        });
      }
    });
  }, observerOptions);

  const statsSection = document.querySelector('.stats-section');
  const skillsSection = document.querySelector('.skills-section');

  if (statsSection) observer.observe(statsSection);
  if (skillsSection) observer.observe(skillsSection);
}

/* ==========================================================================
   6. CONTACT FORM & TOAST NOTIFICATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('toast');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Loading State
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending...`;
    submitBtn.disabled = true;

    setTimeout(() => {
      // Success State
      submitBtn.innerHTML = `<i class="fas fa-check"></i> Sent Successfully!`;
      submitBtn.style.background = '#10b981';

      showToast('Thank you, Elumalai B will respond to your message shortly!');
      form.reset();

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
      }, 3000);
    }, 1200);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');

  if (!toast) return;

  if (toastMsg) toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

/* ==========================================================================
   7. MODAL PREVIEW HANDLER
   ========================================================================== */
function initModals() {
  const modal = document.getElementById('preview-modal');
  const modalBody = document.getElementById('modal-body-content');
  const modalClose = document.getElementById('modal-close');

  if (!modal || !modalBody) return;

  // Open modal for project preview
  document.querySelectorAll('.open-project-modal').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const title = btn.getAttribute('data-title') || 'Project Preview';
      const desc = btn.getAttribute('data-desc') || '';
      const img = btn.getAttribute('data-img') || '';
      const tools = btn.getAttribute('data-tools') || '';

      modalBody.innerHTML = `
        <div style="text-align:center; margin-bottom:1.5rem;">
          <img src="${img}" alt="${title}" style="width:100%; max-height:380px; object-fit:cover; border-radius:12px; border:1px solid var(--border-glass);" />
        </div>
        <h2 class="gradient-text" style="font-size:1.8rem; margin-bottom:0.8rem;">${title}</h2>
        <div style="font-family:var(--font-code); color:var(--accent-cyan); margin-bottom:1rem; font-size:0.9rem;">
          <i class="fas fa-tools"></i> ${tools}
        </div>
        <p style="color:var(--text-secondary); line-height:1.7; font-size:1.05rem; margin-bottom:1.5rem;">${desc}</p>
        <div style="display:flex; gap:1rem; flex-wrap:wrap;">
          <a href="https://github.com/elumalaib946" target="_blank" class="btn btn-primary"><i class="fab fa-github"></i> View Repository</a>
          <a href="#contact" onclick="closeModal()" class="btn btn-outline"><i class="fas fa-envelope"></i> Request Access / Code</a>
        </div>
      `;

      modal.classList.add('active');
    });
  });

  // Open modal for resume view
  const viewResumeBtn = document.getElementById('view-resume-modal');
  if (viewResumeBtn) {
    viewResumeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modalBody.innerHTML = `
        <h2 class="gradient-text" style="font-size:1.8rem; margin-bottom:1rem; text-align:center;">Elumalai B - Official Resume</h2>
        <div style="text-align:center; margin-bottom:1.5rem;">
          <img src="assets/resume_preview.jpg" alt="Resume Preview" style="width:100%; max-width:800px; border-radius:12px; border:1px solid var(--border-glass);" />
        </div>
        <div style="display:flex; justify-content:center; gap:1rem;">
          <a href="assets/resume_preview.jpg" download="Elumalai_B_Resume.jpg" class="btn btn-primary"><i class="fas fa-download"></i> Download Resume Image</a>
          <button onclick="closeModal()" class="btn btn-outline"><i class="fas fa-times"></i> Close</button>
        </div>
      `;
      modal.classList.add('active');
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

function closeModal() {
  const modal = document.getElementById('preview-modal');
  if (modal) modal.classList.remove('active');
}
