/**
 * GERALDO ZEYYAD PORTFOLIO - MAIN JS
 * Lenis Inertia Scroll + GSAP ScrollTrigger + Editorial Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. SMOOTH INERTIA SCROLL (LENIS + GSAP SCROLLTRIGGER)
  let lenis = null;
  const hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';

  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true
    });

    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // 3. NAVBAR SCROLL EFFECT
  const nav = document.querySelector('.site-nav');
  function handleNavScroll() {
    if (!nav) return;
    const scrollPos = lenis ? lenis.scroll : window.scrollY;
    if (scrollPos > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  if (lenis) {
    lenis.on('scroll', handleNavScroll);
  } else {
    window.addEventListener('scroll', handleNavScroll, { passive: true });
  }
  handleNavScroll();

  // Smooth Anchor Links & Back to Top via Lenis
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(targetEl, { duration: 1.2 });
        } else {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.4 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // 4. MASKED TEXT LINE SPLITTER (02 ABOUT US)
  function splitIntoMaskedLines(el) {
    if (!el) return [];
    const originalText = el.textContent.trim().replace(/\s+/g, ' ');
    const words = originalText.split(' ');
    el.innerHTML = words.map(w => `<span class="split-word" style="display:inline-block;">${w}</span>`).join(' ');

    const wordSpans = Array.from(el.querySelectorAll('.split-word'));
    const lines = [];
    let currentLine = [];
    let currentTop = null;

    wordSpans.forEach(span => {
      const top = span.offsetTop;
      if (currentTop === null || Math.abs(top - currentTop) <= 4) {
        currentLine.push(span.textContent);
        if (currentTop === null) currentTop = top;
      } else {
        lines.push(currentLine.join(' '));
        currentLine = [span.textContent];
        currentTop = top;
      }
    });
    if (currentLine.length > 0) {
      lines.push(currentLine.join(' '));
    }

    el.innerHTML = lines
      .map(line => `<span class="mask-line"><span class="mask-line-inner">${line}</span></span>`)
      .join('');

    return el.querySelectorAll('.mask-line-inner');
  }

  // 5. GSAP SCROLL-TRIGGERED ANIMATIONS
  function initAnimations() {
    if (!hasGSAP) {
      // Fallback if GSAP fails to load
      document.querySelectorAll('.fade-up, .about-reveal-item, .work-card, .service-item').forEach(el => {
        el.classList.add('in-view');
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    // Hero subtle curtain depth on scroll
    const heroContent = document.querySelector('.hero-content');
    const heroBg = document.querySelector('.hero-bg-image');
    if (heroContent) {
      gsap.to(heroContent, {
        y: -50,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top bottom',
          end: 'top top',
          scrub: true
        }
      });
    }
    if (heroBg) {
      gsap.to(heroBg, {
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top bottom',
          end: 'top top',
          scrub: true
        }
      });
    }

    // 02 About Us: Masked Headline Line Slide-Up
    const aboutHeadline = document.getElementById('aboutHeadline');
    if (aboutHeadline) {
      const lineInners = splitIntoMaskedLines(aboutHeadline);
      gsap.fromTo(
        lineInners,
        { y: '100%' },
        {
          y: '0%',
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutHeadline,
            start: 'top 82%',
            once: true
          }
        }
      );
    }

    // 02 About Us: Staggered Fade-Up for bio, Read more button, and profile photo card
    const aboutItems = document.querySelectorAll('.about-reveal-item');
    if (aboutItems.length > 0) {
      gsap.fromTo(
        aboutItems,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-grid',
            start: 'top 82%',
            once: true
          }
        }
      );
    }

    // 03 Selected Works: Scroll Reveal for each card
    document.querySelectorAll('.work-card').forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true
          }
        }
      );
    });

    // 04 Services: Dark Section Row Reveal
    const serviceItems = document.querySelectorAll('.service-item');
    if (serviceItems.length > 0) {
      serviceItems.forEach((item, idx) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: idx * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              once: true
            }
          }
        );
      });
    }

    // Generic .fade-up elements (Section headers, Process, Testimonials, Footer)
    document.querySelectorAll('.fade-up').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        }
      );
    });

    ScrollTrigger.refresh();
  }

  // Wait for web fonts so line-wrapping measurement is exact
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(initAnimations);
  } else {
    initAnimations();
  }

  // 5b. WORKS COUNT (kept in sync with the number of project cards)
  const workCards = document.querySelectorAll('.work-card');
  const worksCountEl = document.getElementById('worksCount');
  if (worksCountEl) {
    worksCountEl.textContent = String(workCards.length);
  }

  // 6. TESTIMONIALS SLIDER
  const testimonials = [
    {
      quote: "“Sejak website-nya online, pemesanan kami jauh lebih rapi. Pelanggan bisa lihat paket dan dekorasi langsung tanpa harus chat satu-satu.”",
      author: "Hj. Utami",
      role: "Owner, Utami Catering Bandung"
    },
    {
      quote: "“Katalognya akhirnya bisa diurutkan dan difilter sesuai jenis instrumen. Pelanggan lebih cepat menemukan produk yang dicari.”",
      author: "Tim Dinasti Musik",
      role: "Klien, Dinasti Musik"
    },
    {
      quote: "“20 unit villa sekarang tersimpan rapi di satu website. Tim kami tinggal memperbarui ketersediaan kamar tanpa ribet.”",
      author: "Manajemen Greanvilla",
      role: "Greanvilla Jogja"
    }
  ];

  let currentTestimonial = 0;
  const quoteEl = document.getElementById('testimonialQuote');
  const authorEl = document.getElementById('testimonialAuthor');
  const roleEl = document.getElementById('testimonialRole');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');

  function renderTestimonial(index) {
    if (!quoteEl || !authorEl || !roleEl) return;

    quoteEl.style.opacity = '0';
    quoteEl.style.transform = 'translateY(15px)';

    setTimeout(() => {
      quoteEl.textContent = testimonials[index].quote;
      authorEl.textContent = testimonials[index].author;
      roleEl.textContent = testimonials[index].role;

      quoteEl.style.transition = 'all 0.4s ease';
      quoteEl.style.opacity = '1';
      quoteEl.style.transform = 'translateY(0)';
    }, 200);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
      renderTestimonial(currentTestimonial);
    });

    nextBtn.addEventListener('click', () => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      renderTestimonial(currentTestimonial);
    });
  }

  // 8. MOBILE DRAWER MENU
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-drawer-links a');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('active');
      mobileToggle.textContent = mobileDrawer.classList.contains('active') ? 'Close' : 'Menu';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
        mobileToggle.textContent = 'Menu';
      });
    });
  }

  // 9. HIDE FLOATING WHATSAPP WHILE THE MOBILE DRAWER IS OPEN
  const waFloat = document.querySelector('.wa-float');
  if (waFloat && mobileDrawer) {
    const syncWaFloat = () => {
      waFloat.style.opacity = mobileDrawer.classList.contains('active') ? '0' : '1';
      waFloat.style.pointerEvents = mobileDrawer.classList.contains('active') ? 'none' : 'auto';
    };
    if (mobileToggle) {
      mobileToggle.addEventListener('click', syncWaFloat);
    }
    mobileLinks.forEach(link => link.addEventListener('click', syncWaFloat));
  }
});
