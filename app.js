// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ── CUSTOM CURSOR ──
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorOutline) {
  window.addEventListener('mousemove', (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    gsap.to(cursorOutline, { x: e.clientX, y: e.clientY, duration: 0.15, ease: "power2.out" });
  });

  document.querySelectorAll('a, button, input, select, .lux-hover-target').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorOutline.classList.add('cursor-hover');
      cursorDot.style.opacity = '0';
    });
    el.addEventListener('mouseleave', () => {
      cursorOutline.classList.remove('cursor-hover');
      cursorDot.style.opacity = '1';
    });
  });
}

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('nav-scrolled');
    } else {
      navbar.classList.remove('nav-scrolled');
    }
  });
}

// ── PRELOADER & HERO REVEAL ──
window.addEventListener('load', () => {
  const master = gsap.timeline();

  // Step 1 — Preloader text slides up into view
  master.to('.preloader-text', {
    y: 0,
    duration: 0.8,
    ease: "power4.out"
  })
  // Step 2 — Progress bar fills
  .to('.preloader-bar', {
    width: "100%",
    duration: 1,
    ease: "power2.inOut"
  })
  // Step 3 — Preloader text slides out
  .to('.preloader-text', {
    y: "-120%",
    duration: 0.6,
    ease: "power3.in"
  }, "+=0.15")
  // Step 4 — Preloader curtain slides up
  .to('#preloader', {
    yPercent: -100,
    duration: 1,
    ease: "power4.inOut",
    onComplete: () => {
      document.getElementById('preloader').style.display = 'none';
    }
  })
  // Step 5 — Hero image grand zoom
  .fromTo('.hero-img',
    { scale: 1.2 },
    { scale: 1, duration: 2.5, ease: "power2.out" },
    "-=0.6"
  )
  // Step 6 — Navbar appears
  .fromTo('#navbar',
    { y: -40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
    "-=2"
  )
  // Step 7 — Title lines reveal (clip mask slide up)
  .to('.hero-title-line', {
    y: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power4.out"
  }, "-=1.8")
  // Step 8 — Subtexts and button fade in
  .to('.hero-text', {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out"
  }, "-=1.2")
  .to('.hero-btn', {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power3.out"
  }, "-=0.8")
  .to('.scroll-indicator', {
    opacity: 1,
    duration: 0.8,
    ease: "power3.out"
  }, "-=0.5");
});

// ── SCROLL REVEAL ANIMATIONS ──
gsap.utils.toArray('.reveal-up').forEach(elem => {
  gsap.fromTo(elem,
    { y: 50, opacity: 0, autoAlpha: 0 },
    {
      scrollTrigger: { trigger: elem, start: "top 88%", toggleActions: "play none none none" },
      y: 0, opacity: 1, autoAlpha: 1, duration: 1.2, ease: "power3.out"
    }
  );
});

gsap.utils.toArray('.reveal-left').forEach(elem => {
  gsap.fromTo(elem,
    { x: -60, opacity: 0, autoAlpha: 0 },
    {
      scrollTrigger: { trigger: elem, start: "top 85%", toggleActions: "play none none none" },
      x: 0, opacity: 1, autoAlpha: 1, duration: 1.2, ease: "power3.out"
    }
  );
});

gsap.utils.toArray('.reveal-right').forEach(elem => {
  gsap.fromTo(elem,
    { x: 60, opacity: 0, autoAlpha: 0 },
    {
      scrollTrigger: { trigger: elem, start: "top 85%", toggleActions: "play none none none" },
      x: 0, opacity: 1, autoAlpha: 1, duration: 1.2, ease: "power3.out"
    }
  );
});

// ── PARALLAX EFFECT ──
const parallaxImg = document.querySelector('#parallax-bg img');
if (parallaxImg) {
  gsap.to(parallaxImg, {
    yPercent: 15,
    ease: "none",
    scrollTrigger: {
      trigger: "#parallax-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5
    }
  });
}

// ── SMOOTH SCROLL for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});
