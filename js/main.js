(function () {
  const WA_NUMBER = '918777219678';
  const openWhatsApp = (msg) => {
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  };

  // Year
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
      link.addEventListener('click', () => mainNav.classList.remove('open'));
    });
  }

  // Rotating hero service word
  const wordEl = document.getElementById('rotating-word');
  if (wordEl) {
    const words = ['Aya Service', 'Home Nursing', 'Elderly Care', 'Interior Design'];
    let wi = 0;
    setInterval(() => {
      wordEl.style.opacity = '0';
      setTimeout(() => {
        wi = (wi + 1) % words.length;
        wordEl.textContent = words[wi];
        wordEl.style.opacity = '1';
      }, 260);
    }, 2600);
  }

  // Hero Slideshow with dots
  const slides = Array.from(document.querySelectorAll('#hero-slides img'));
  const dotsWrap = document.getElementById('slider-dots');
  if (slides.length > 0 && dotsWrap) {
    let current = 0;
    const dots = slides.map((_, idx) => {
      const btn = document.createElement('button');
      btn.setAttribute('aria-label', 'Slide ' + (idx + 1));
      if (idx === 0) btn.classList.add('active');
      btn.addEventListener('click', () => goTo(idx));
      dotsWrap.appendChild(btn);
      return btn;
    });
    const goTo = (idx) => {
      slides[current].classList.remove('show');
      dots[current].classList.remove('active');
      current = idx;
      slides[current].classList.add('show');
      dots[current].classList.add('active');
    };
    setInterval(() => goTo((current + 1) % slides.length), 4200);
  }

  // Scroll Progress Bar + Active Nav + Reveal
  const bar = document.getElementById('scroll-bar');
  const navLinks = Array.from(document.querySelectorAll('#main-nav a[href^="#"]'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const reveals = Array.from(document.querySelectorAll('.reveal'));

  const onScroll = () => {
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && docH > 0) bar.style.width = Math.min(100, (scrollY / docH) * 100) + '%';

    let activeId = 'home';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollY + 120) activeId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
    });

    const trigger = window.innerHeight - 50;
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < trigger) el.classList.add('visible');
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);
  onScroll();

  // Service Picker Buttons -> scroll to form & preselect
  document.querySelectorAll('.pick-service').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sv = document.getElementById('sv');
      const form = document.getElementById('enquiry-form');
      if (sv && btn.dataset.service) sv.value = btn.dataset.service;
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // Gallery Filters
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

  // Gallery Lightbox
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
