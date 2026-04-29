// ═══════════════════════════════════════════════════
//  TESTIMONIALS DATA (from index.html)
// ═══════════════════════════════════════════════════
const TESTIMONIALS = [
  { name: 'Priya Sharma',    role: 'Product Manager',    initials: 'PS', text: 'Sharad transformed our product with razor-sharp UX decisions. He went far beyond deliverables — he became a strategic partner.' },
  { name: 'Alex Chen',       role: 'Startup Founder',    initials: 'AC', text: 'Working with Sharad was the inflection point for our product. He asks the right questions before touching any tools.' },
  { name: 'Meera Nair',      role: 'CEO, FinTech',       initials: 'MN', text: 'Our conversion rate doubled after Sharad\'s redesign. His ability to translate business goals into intuitive UX is rare.' },
  { name: 'Jordan Lee',      role: 'Engineering Lead',   initials: 'JL', text: 'Best design handoffs I\'ve ever received. Documentation, specs, edge cases — all covered. Made our sprints fly.' },
  { name: 'Sara Malik',      role: 'Head of Growth',     initials: 'SM', text: 'Sharad understands both design and metrics. He doesn\'t just make things look good — he makes them perform.' },
  { name: 'Ravi Patel',      role: 'Co-founder',         initials: 'RP', text: 'I was skeptical about the redesign timeline. Sharad delivered a stunning design system in 3 weeks that scaled for 2 years.' },
  { name: 'Nina Johansson',  role: 'Design Director',    initials: 'NJ', text: 'One of the most systems-thinking designers I\'ve worked with. He sees the whole product, not just the screen in front of him.' },
  { name: 'Carlos Mendez',   role: 'VP Product',         initials: 'CM', text: 'Sharad\'s research depth is unmatched. He surfaced insights our team had missed for months, in just 2 weeks.' },
  { name: 'Aisha Okonkwo',   role: 'UX Researcher',      initials: 'AO', text: 'A collaborator who genuinely listens. Sharad synthesizes feedback beautifully and always finds the insight behind the noise.' },
  { name: 'Tom Fraser',      role: 'B2B SaaS Founder',   initials: 'TF', text: 'The design system Sharad built has saved us hundreds of engineering hours. It\'s the foundation everything runs on.' },
  { name: 'Divya Reddy',     role: 'Creative Director',  initials: 'DR', text: 'Sharad has an eye for craft that\'s genuinely rare. The micro-interactions, the typography, the spacing — everything intentional.' },
  { name: 'Liam O\'Brien',   role: 'Agency Partner',     initials: 'LO', text: 'We brought Sharad in for a rebrand. He delivered a visual identity that our client said "finally captured who we are."' },
];

// ═══════════════════════════════════════════════════
//  BUILD TESTIMONIALS
// ═══════════════════════════════════════════════════
(function buildTestimonials() {
  const rowsEl = document.getElementById('test-rows');
  const rows = [[], [], []];
  TESTIMONIALS.forEach((t, i) => rows[i % 3].push(t));

  rows.forEach((row, ri) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'testimonials-row';
    rowEl.setAttribute('aria-label', `Testimonials row ${ri + 1}`);

    [...row, ...row].forEach(t => {
      const card = document.createElement('div');
      card.className = 'testimonial-card';
      card.setAttribute('tabindex', '0');
      card.innerHTML = `
        <div class="testimonial-stars" aria-label="5 stars">★★★★★</div>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar" aria-hidden="true">${t.initials}</div>
          <div>
            <span class="testimonial-name">${t.name}</span>
            <span class="testimonial-role">${t.role}</span>
          </div>
        </div>
      `;
      rowEl.appendChild(card);
    });
    rowsEl.appendChild(rowEl);
  });
})();

// ═══════════════════════════════════════════════════
//  GSAP SETUP
// ═══════════════════════════════════════════════════
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin);
const easeExpo = "expo.out";

// ─── CUSTOM CURSOR ──────────────────────────────
const cursorDot  = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
let mx = window.innerWidth / 2, my = window.innerHeight / 2;
let rx = mx, ry = my;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursorDot.style.left = mx + 'px';
  cursorDot.style.top  = my + 'px';
});

(function loopRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top  = ry + 'px';
  requestAnimationFrame(loopRing);
})();

document.querySelectorAll('a, button, .project-item, .stacked-card, .testimonial-card, .magnetic-btn').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// ─── PROGRESS BAR ───────────────────────────────
const pb = document.getElementById('progress-bar');
ScrollTrigger.create({
  start: 'top top',
  end: 'bottom bottom',
  onUpdate: s => {
    const pct = Math.round(s.progress * 100);
    pb.style.width = pct + '%';
    pb.setAttribute('aria-valuenow', pct);
  }
});

// ─── THREE.JS WEBGL BACKGROUND ──────────────────
(function initWebGL() {
  const canvas = document.getElementById('hero-canvas');
  const W = window.innerWidth, H = window.innerHeight;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W, H);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(55, W / H, 0.1, 1000);
  cam.position.z = 24;

  const pGeo = new THREE.BufferGeometry();
  const pCount = 1800;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount * 3; i++) {
    pPos[i] = (Math.random() - 0.5) * 80;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xe8ff47, size: 0.06, transparent: true, opacity: 0.35 });
  const pMesh = new THREE.Points(pGeo, pMat);
  scene.add(pMesh);

  const rGeo = new THREE.TorusGeometry(7, 0.015, 4, 100);
  const rMat = new THREE.MeshBasicMaterial({ color: 0xe8ff47, opacity: 0.07, transparent: true, wireframe: true });
  const ringMesh = new THREE.Mesh(rGeo, rMat);
  scene.add(ringMesh);

  const rGeo2 = new THREE.TorusGeometry(11, 0.01, 4, 120);
  const rMat2 = new THREE.MeshBasicMaterial({ color: 0xffffff, opacity: 0.03, transparent: true, wireframe: true });
  const ring2 = new THREE.Mesh(rGeo2, rMat2);
  ring2.rotation.x = Math.PI / 3;
  scene.add(ring2);

  let scroll = 0;
  window.addEventListener('scroll', () => { scroll = window.scrollY; });

  let t = 0;
  let tRX = 0, tRY = 0;
  document.addEventListener('mousemove', e => {
    tRX = (e.clientY / window.innerHeight - 0.5) * 0.4;
    tRY = (e.clientX / window.innerWidth  - 0.5) * 0.4;
  });

  // ─── THREE.JS THEME UPDATE LISTENER ──────────────────
  window.addEventListener('themeChanged', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    
    // Update material colors for light vs dark mode
    pMat.color.setHex(isLight ? 0x9db316 : 0xe8ff47);
    rMat.color.setHex(isLight ? 0x9db316 : 0xe8ff47);
    rMat2.color.setHex(isLight ? 0x000000 : 0xffffff);
    rMat2.opacity = isLight ? 0.05 : 0.03;
  });

  (function animate() {
    requestAnimationFrame(animate);
    t += 0.008;
    ringMesh.rotation.z += 0.003;
    ring2.rotation.y += 0.002;
    ring2.rotation.x += 0.001;
    pMesh.rotation.y += 0.0003;
    pMesh.rotation.x = Math.sin(t * 0.1) * 0.04;
    cam.position.y = -scroll * 0.004;
    renderer.render(scene, cam);
  })();

  window.addEventListener('resize', () => {
    const nW = innerWidth, nH = innerHeight;
    cam.aspect = nW / nH; cam.updateProjectionMatrix();
    renderer.setSize(nW, nH);
  });

  ScrollTrigger.create({
    trigger: '#hero', start: 'top top', end: 'bottom top',
    onUpdate: s => gsap.set(canvas, { opacity: 1 - s.progress * 0.85 })
  });
})();

// ─── LOADER ─────────────────────────────────────
let pct = { v: 0 };
gsap.to(pct, {
  v: 100,
  duration: 2.4,
  ease: 'power2.inOut',
  onUpdate() {
    const n = Math.round(pct.v);
    document.getElementById('ld-pct').textContent = n;
    document.getElementById('ld-bar').style.width = n + '%';
  },
  onComplete() {
    gsap.timeline()
      .to('#ld-pct', { yPercent: -100, opacity: 0, duration: 0.6, ease: easeExpo })
      .to('#loader', {
        yPercent: -100, duration: 1.1, ease: easeExpo,
        onComplete() { document.getElementById('loader').style.display = 'none'; }
      }, '-=0.2')
      .fromTo('#main-nav', { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: easeExpo }, '-=0.5')
      .fromTo('.hero-tag', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, ease: easeExpo }, '-=0.4')
      .fromTo('#line1', { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: easeExpo }, '-=0.35')
      .fromTo('#line3', { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: easeExpo }, '-=0.8')
      .fromTo('.hero-subtitle', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: easeExpo }, '-=0.4');
  }
});

// ─── SCROLL REVEALS ─────────────────────────────
gsap.utils.toArray('.section-reveal').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, y: 60 },
    {
      opacity: 1, y: 0, duration: 1.2, ease: easeExpo,
      scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' }
    }
  );
});

// ─── NAV BLUR ON SCROLL ─────────────────────────
ScrollTrigger.create({
  start: '80px top',
  onEnter: () => gsap.to('#main-nav', { background: 'rgba(5,5,8,0.85)', backdropFilter: 'blur(20px)', duration: 0.4 }),
  onLeaveBack: () => gsap.to('#main-nav', { background: 'transparent', backdropFilter: 'blur(0px)', duration: 0.4 })
});

// ─── 3D CARD TILT ───────────────────────────────
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    gsap.to(card, { rotateX: -dy * 10, rotateY: dx * 10, z: 30, duration: 0.4, ease: 'power2.out', transformPerspective: 600 });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { rotateX: 0, rotateY: 0, z: 0, duration: 0.6, ease: easeExpo });
  });
});

// ─── HERO PARALLAX ──────────────────────────────
gsap.to('.hero-title', {
  yPercent: -30, ease: 'none',
  scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
});
gsap.to('.hero-subtitle', {
  yPercent: -10, opacity: 0, ease: 'none',
  scrollTrigger: { trigger: '#hero', start: '30% top', end: 'bottom top', scrub: true }
});

// ─── CONTACT HEADING ENTRANCE ───────────────────
gsap.fromTo('.contact-heading',
  { opacity: 0, y: 80, skewY: 4 },
  {
    opacity: 1, y: 0, skewY: 0, duration: 1.4, ease: easeExpo,
    scrollTrigger: { trigger: '#contact', start: 'top 70%' }
  }
);

// ─── FOOTER REVEAL ──────────────────────────────
gsap.fromTo('footer',
  { opacity: 0 },
  { opacity: 1, duration: 1, scrollTrigger: { trigger: 'footer', start: 'top 90%' } }
);

// ─── SMOOTH SCROLL ──────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = anchor.getAttribute('href');
    if (target && target !== '#') {
      e.preventDefault();
      gsap.to(window, { duration: 1.6, scrollTo: { y: target, offsetY: 80 }, ease: easeExpo });
    }
  });
});

// ─── MAGNETIC BUTTONS ───────────────────────────
document.querySelectorAll('.magnetic-btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.28;
    const dy = (e.clientY - cy) * 0.28;
    gsap.to(btn, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: easeExpo });
  });
});

// ─── PROJECT ITEMS STAGGER ──────────────────────
gsap.fromTo('.project-item',
  { opacity: 0, x: -40 },
  {
    opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: easeExpo,
    scrollTrigger: { trigger: '.projects-list', start: 'top 70%' }
  }
);

// ─── PROCESS STEPS STAGGER ──────────────────────
gsap.fromTo('.process-step',
  { opacity: 0, x: -60 },
  {
    opacity: 1, x: 0, duration: 1, stagger: 0.15, ease: easeExpo,
    scrollTrigger: { trigger: '.process-steps', start: 'top 70%' }
  }
);

// ─── TESTIMONIALS SECTION HEADING ───────────────
gsap.fromTo('.testimonials-header',
  { opacity: 0, y: 50 },
  {
    opacity: 1, y: 0, duration: 1.1, ease: easeExpo,
    scrollTrigger: { trigger: '#testimonials', start: 'top 80%' }
  }
);

// ─── STACKED CARDS ANIMATION ────────────────────
document.addEventListener("DOMContentLoaded", (event) => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
        const cards = document.querySelectorAll('.stacked-card');
        const baseTop = 120; 

        cards.forEach((card, index) => {
            const offsetTop = baseTop + (index * 20);
            card.style.top = `${offsetTop}px`;

            // 1. INCOMING CARD (The "0.5" Peek Effect)
            if (index > 0) {
                gsap.fromTo(card, 
                    { 
                        opacity: 1, // Forces cards further down to stay invisible
                        filter: "blur(2px)",
                        y: 40 // Slides up slightly for a polished feel
                    },
                    {
                        opacity: 1,
                        filter: "blur(0px)",
                        y: 0,
                        ease: "none",
                        scrollTrigger: {
                            trigger: card,
                            // Strict curtain: Only reveal when the card hits the bottom 15% of the screen
                            start: "top 55%", 
                            end: `top ${offsetTop + 100}`, 
                            scrub: true,
                        }
                    }
                );
            }

            // 2. OUTGOING CARD (The Stack Effect)
            if (index === cards.length - 1) return;

            gsap.to(card, {
                scale: 0.9,
                opacity: 0.9,
                filter: "blur(4px)", 
                ease: "none",
                scrollTrigger: {
                    trigger: cards[index + 1],
                    start: "top 45%", // Wait for the incoming card to get higher before blurring the current one
                    end: `top ${offsetTop + 20}`, 
                    scrub: true, 
                }
            });
        });
    });
});

// ─── THEME TOGGLE LOGIC ──────────────────────────────
const themeToggle = document.getElementById('theme-toggle');

// Check local storage for saved theme, default to 'dark'
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

// Initialize Three.js colors immediately on load
window.dispatchEvent(new Event('themeChanged'));

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Notify Three.js to update colors
    window.dispatchEvent(new Event('themeChanged'));
});

// ─── HAMBURGER MENU LOGIC ────────────────────────────
const hamburgerBtn = document.querySelector('.hamburger-btn');
const navLinksContainer = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

// Toggle menu on click
hamburgerBtn.addEventListener('click', () => {
    const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
    hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
    hamburgerBtn.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
    
    document.body.style.overflow = isExpanded ? 'auto' : 'hidden';
});

// Close menu when clicking a link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navLinksContainer.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = 'auto';
    });
});