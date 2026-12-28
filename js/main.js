(function () {
  const WA_NUMBER = '918777219678';
  const openWhatsApp = (msg) => {
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  };

  // Dynamic Year
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Mobile Menu
  const menuBtn = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth Rotating Service Word in Hero
  const wordEl = document.getElementById('rotating-word');
  if (wordEl) {
    const words = ['Aya Service', 'Home Nursing', 'Elderly Care', 'Interior Design'];
    let wi = 0;
    setInterval(() => {
      wordEl.style.opacity = '0';
      wordEl.style.transform = 'translateY(-6px)';
      setTimeout(() => {
        wi = (wi + 1) % words.length;
        wordEl.textContent = words[wi];
        wordEl.style.transform = 'translateY(6px)';
        requestAnimationFrame(() => {
          wordEl.style.opacity = '1';
          wordEl.style.transform = 'translateY(0)';
        });
      }, 260);
    }, 2800);
  }

  // Interactive Hero Slideshow with Animated Progress Bar + Bengali Titles
  const slides = Array.from(document.querySelectorAll('#hero-slides .slide'));
  const dotsWrap = document.getElementById('slider-dots');
  const prevBtn = document.getElementById('slide-prev');
  const nextBtn = document.getElementById('slide-next');
  const sliderFrame = document.getElementById('hero-slider-frame');
  const progressFill = document.getElementById('slider-progress-fill');
  const SLIDE_MS = 4800;

  if (slides.length > 0 && dotsWrap) {
    let current = 0;
    let timer = null;

    const captionBar = document.getElementById('slider-caption-bar');
    const syncCaption = (idx) => {
      if (!captionBar) return;
      const cap = slides[idx]?.querySelector('.slide-caption');
      captionBar.innerHTML = cap ? cap.innerHTML : '';
    };
    syncCaption(0);


    const restartProgress = () => {
      if (!progressFill) return;
      progressFill.style.transition = 'none';
      progressFill.style.width = '0%';
      void progressFill.offsetWidth;
      progressFill.style.transition = `width ${SLIDE_MS}ms linear`;
      progressFill.style.width = '100%';
    };

    const dots = slides.map((_, idx) => {
      const btn = document.createElement('button');
      btn.setAttribute('aria-label', 'Slide ' + (idx + 1));
      if (idx === 0) btn.classList.add('active');
      btn.addEventListener('click', () => { goTo(idx); resetTimer(); });
      dotsWrap.appendChild(btn);
      return btn;
    });

    const goTo = (idx) => {
      slides[current].classList.remove('show');
      dots[current].classList.remove('active');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('show');
      dots[current].classList.add('active');
      syncCaption(current);
      restartProgress();
    };

    const startTimer = () => {
      restartProgress();
      timer = setInterval(() => goTo(current + 1), SLIDE_MS);
    };
    const stopTimer = () => {
      if (timer) clearInterval(timer);
      if (progressFill) progressFill.style.transition = 'none';
    };
    const resetTimer = () => { stopTimer(); startTimer(); };

    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });
    if (sliderFrame) {
      sliderFrame.addEventListener('mouseenter', stopTimer);
      sliderFrame.addEventListener('mouseleave', startTimer);
    }
    startTimer();
  }

  // 3D Tilt + Dynamic Specular Light Glare on Hero Slider & 3D Cards
  if (window.matchMedia('(pointer: fine)').matches) {
    if (sliderFrame) {
      sliderFrame.addEventListener('mousemove', (e) => {
        const r = sliderFrame.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        sliderFrame.style.transform = `rotateY(${(x - 0.5) * 10}deg) rotateX(${-(y - 0.5) * 10}deg)`;
        sliderFrame.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        sliderFrame.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      });
      sliderFrame.addEventListener('mouseleave', () => {
        sliderFrame.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

    document.querySelectorAll('.tilt-3d').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-8px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 3D Scroll Reveal via IntersectionObserver
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Scroll Progress Bar + Header Shadow + Active Nav + Smart Page Scroll Button
  const bar = document.getElementById('scroll-bar');
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('#main-nav a[href^="#"]'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const pageScrollBtn = document.getElementById('page-scroll-btn');

  const onScroll = () => {
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && docH > 0) bar.style.width = Math.min(100, (scrollY / docH) * 100) + '%';
    if (header) header.classList.toggle('scrolled', scrollY > 30);

    let activeId = 'home';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollY + 130) activeId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
    });

    if (pageScrollBtn) {
      if (scrollY > 360) {
        pageScrollBtn.textContent = '↑';
        pageScrollBtn.setAttribute('aria-label', 'Scroll to Top');
        pageScrollBtn.setAttribute('title', 'Back to Top');
        pageScrollBtn.dataset.dir = 'up';
      } else {
        pageScrollBtn.textContent = '↓';
        pageScrollBtn.setAttribute('aria-label', 'Scroll Down');
        pageScrollBtn.setAttribute('title', 'Scroll to Services');
        pageScrollBtn.dataset.dir = 'down';
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);
  onScroll();

  if (pageScrollBtn) {
    pageScrollBtn.addEventListener('click', () => {
      if (pageScrollBtn.dataset.dir === 'up') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const services = document.getElementById('services');
        if (services) services.scrollIntoView({ behavior: 'smooth' });
        else window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
      }
    });
  }

  // Service Picker Buttons -> Scroll to Form & Preselect
  document.querySelectorAll('.pick-service').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sv = document.getElementById('sv');
      const form = document.getElementById('enquiry-form');
      if (sv && btn.dataset.service) sv.value = btn.dataset.service;
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // Gallery Category Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const tiles = document.querySelectorAll('.gallery-tile');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      tiles.forEach((tile) => {
        const match = filter === 'all' || tile.dataset.cat === filter;
        tile.classList.toggle('hidden', !match);
        if (match) tile.classList.add('visible');
      });
    });
  });

  // Gallery Full-Screen Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightImg = document.getElementById('lightbox-img');
  const lightCap = document.getElementById('lightbox-cap');
  const lightClose = document.getElementById('lightbox-close');
  tiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const img = tile.querySelector('img');
      const title = tile.querySelector('strong')?.textContent || '';
      if (img && lightbox && lightImg) {
        lightImg.src = img.currentSrc || img.src;
        if (lightCap) lightCap.textContent = title;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      }
    });
  });
  const closeLight = () => {
    if (lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  };
  if (lightClose) lightClose.addEventListener('click', closeLight);
  if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLight(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLight(); });

  // FAQ Accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    if (q) {
      q.addEventListener('click', () => {
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach((i) => {
          i.classList.remove('open');
          i.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('open');
          q.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // Quick Chat Widget
  const chatToggle = document.getElementById('chat-toggle');
  const chatBox = document.getElementById('quick-chat');
  const chatClose = document.getElementById('chat-close');
  if (chatToggle && chatBox) {
    chatToggle.addEventListener('click', () => {
      const open = chatBox.classList.toggle('open');
      chatBox.setAttribute('aria-hidden', String(!open));
    });
    if (chatClose) chatClose.addEventListener('click', () => chatBox.classList.remove('open'));
    chatBox.querySelectorAll('a[data-msg]').forEach((a) => {
      a.addEventListener('click', () => openWhatsApp('Hello M/s Baidya Enterprises, I want to enquire about ' + a.dataset.msg + '.'));
    });
  }

  // Contact Form -> WhatsApp
  const form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nm = document.getElementById('nm').value.trim();
      const ph = document.getElementById('ph').value.trim();
      const sv = document.getElementById('sv').value;
      const ms = document.getElementById('ms').value.trim();
      const text = `New Website Enquiry - M/s Baidya Enterprises
Name: ${nm}
Phone: ${ph}
Service: ${sv}
Details: ${ms || 'Please contact me.'}`;
      openWhatsApp(text);
    });
  }
})();
