// Import Lenis for smooth scrolling (will be included via CDN in HTML)
document.addEventListener("DOMContentLoaded", () => {
  
  // Initialize Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Register GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);
  
  // Custom Cursor/Glow Orb Follower
  const orb = document.querySelector('.glow-orb');
  if(orb) {
    window.addEventListener('mousemove', (e) => {
      gsap.to(orb, {
        x: e.clientX - 300,
        y: e.clientY - 300,
        duration: 2,
        ease: "power3.out"
      });
    });
  }

  // Preloader Animation
  const preloader = document.getElementById('preloader');
  const loaderProgress = document.querySelector('.loader-progress');
  
  if(preloader) {
    gsap.to(loaderProgress, {
      width: '100%',
      duration: 1.5,
      ease: "power4.inOut",
      onComplete: () => {
        gsap.to(preloader, {
          y: '-100%',
          duration: 1,
          ease: "power4.inOut",
          onComplete: initHeroAnimations
        });
      }
    });
  } else {
    initHeroAnimations();
  }

  // Hero Animations
  function initHeroAnimations() {
    const tl = gsap.timeline();
    
    // Navbar
    tl.from('nav', { y: -20, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.2);
    
    // Hero Elements
    tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.4);
    
    // Split text reveal for headline
    const headlineSpans = document.querySelectorAll('.hero-headline span.reveal-line');
    if(headlineSpans.length > 0) {
      tl.from(headlineSpans, { y: 100, opacity: 0, duration: 1, stagger: 0.15, ease: "power4.out" }, 0.5);
    } else {
      tl.from('.hero-headline', { y: 30, opacity: 0, duration: 1, ease: "power4.out" }, 0.5);
    }
    
    tl.from('.hero-desc', { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.8);
    tl.from('.hero-cta', { y: 20, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 1.0);
    tl.from('.hero-visual', { scale: 0.9, opacity: 0, duration: 1.5, ease: "power3.out" }, 0.6);
  }

  // Scroll Animations for sections
  const sections = document.querySelectorAll('.fade-up-section');
  sections.forEach(section => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
  });

  // Staggered layout for Service Cards
  gsap.from('.service-card', {
    scrollTrigger: {
      trigger: '#services',
      start: "top 75%",
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out"
  });

  // Number Counter Animation for Stats
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    
    ScrollTrigger.create({
      trigger: stat,
      start: "top 85%",
      onEnter: () => {
        gsap.to(stat, {
          innerHTML: target,
          duration: 2.5,
          ease: "power3.out",
          snap: { innerHTML: 1 },
          onUpdate: function() {
            stat.innerHTML = Math.round(this.targets()[0].innerHTML);
          }
        });
      },
      once: true
    });
  });

  // Process Timeline Scroll reveal
  const processSteps = document.querySelectorAll('.process-step');
  processSteps.forEach((step, index) => {
    gsap.from(step, {
      scrollTrigger: {
        trigger: step,
        start: "top 75%",
      },
      x: index % 2 === 0 ? -30 : 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    });
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  let isMenuOpen = false;

  if(menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      isMenuOpen = !isMenuOpen;
      if(isMenuOpen) {
        gsap.to(mobileMenu, { height: 'auto', opacity: 1, duration: 0.4, ease: "power3.out" });
        menuBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>';
      } else {
        gsap.to(mobileMenu, { height: 0, opacity: 0, duration: 0.3, ease: "power3.in" });
        menuBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>';
      }
    });

    // Close menu on link click
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        isMenuOpen = false;
        gsap.to(mobileMenu, { height: 0, opacity: 0, duration: 0.3, ease: "power3.in" });
        menuBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>';
      });
    });
  }

  // Navbar background change on scroll
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 50) {
      nav.classList.add('glass-panel');
      nav.classList.remove('bg-transparent', 'border-transparent');
      nav.classList.add('border-b', 'border-white/10');
    } else {
      nav.classList.remove('glass-panel', 'border-b', 'border-white/10');
      nav.classList.add('bg-transparent', 'border-transparent');
    }
  });
});
