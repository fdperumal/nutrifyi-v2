(function () {
  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Demo Login modal
  const loginModal = document.getElementById('loginModal');
  const loginModalClose = document.getElementById('loginModalClose');
  const demoLoginForm = document.getElementById('demoLoginForm');
  const demoLoginEmail = document.getElementById('demoLoginEmail');
  const demoLoginError = document.getElementById('demoLoginError');
  const demoLoginSubmit = document.getElementById('demoLoginSubmit');
  const demoQuickBtn = document.getElementById('demoQuickBtn');
  const loginModalContactLink = document.getElementById('loginModalContactLink');

  if (loginModal) {
    let lastFocusedTrigger = null;

    const getDashboardUrl = () =>
      window.location.protocol === 'file:' ? 'dashboard/index.html' : '/dashboard/';

    const openLoginModal = (trigger) => {
      const activePromo = document.getElementById('promoModal');
      if (activePromo && activePromo.classList.contains('open')) {
        activePromo.classList.remove('open');
        activePromo.setAttribute('aria-hidden', 'true');
      }
      lastFocusedTrigger = trigger || document.activeElement;
      if (mobileMenu && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
      }
      if (demoLoginError) demoLoginError.textContent = '';
      if (demoLoginSubmit) {
        demoLoginSubmit.disabled = false;
        demoLoginSubmit.textContent = 'Sign in to dashboard →';
      }
      loginModal.classList.add('open');
      loginModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      if (demoLoginEmail) {
        demoLoginEmail.focus();
        demoLoginEmail.select();
      }
    };

    const closeLoginModal = (restoreFocus = true) => {
      if (!loginModal.classList.contains('open')) return;
      loginModal.classList.remove('open');
      loginModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (restoreFocus && lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    };

    const enterDemoDashboard = (email) => {
      try {
        window.sessionStorage.setItem('nutrifyi_demo_email', email);
      } catch (err) {
        // Ignore storage errors in restricted browsing modes
      }
      if (demoLoginSubmit) {
        demoLoginSubmit.disabled = true;
        demoLoginSubmit.textContent = 'Opening dashboard…';
      }
      window.location.href = getDashboardUrl();
    };

    document.querySelectorAll('[data-open-login]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openLoginModal(trigger);
      });
    });

    if (loginModalClose) {
      loginModalClose.addEventListener('click', () => closeLoginModal(true));
    }

    loginModal.addEventListener('click', (e) => {
      if (e.target === loginModal) closeLoginModal(true);
    });

    if (loginModalContactLink) {
      loginModalContactLink.addEventListener('click', () => closeLoginModal(false));
    }

    document.addEventListener('keydown', (e) => {
      if (!loginModal.classList.contains('open')) return;
      if (e.key === 'Escape') {
        closeLoginModal(true);
        return;
      }
      if (e.key === 'Tab') {
        const focusable = loginModal.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    if (demoLoginForm && demoLoginEmail) {
      demoLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const value = demoLoginEmail.value.trim();
        if (!value || !demoLoginEmail.checkValidity()) {
          if (demoLoginError) {
            demoLoginError.textContent = 'Please enter a valid email address, or use the one-click demo below.';
          }
          demoLoginEmail.focus();
          return;
        }
        if (demoLoginError) demoLoginError.textContent = '';
        enterDemoDashboard(value);
      });
    }

    if (demoQuickBtn) {
      demoQuickBtn.addEventListener('click', () => {
        if (demoLoginEmail) demoLoginEmail.value = 'sarah.miller@nutrifyi.co.za';
        enterDemoDashboard('sarah.miller@nutrifyi.co.za');
      });
    }
  }

  // 2027 New Year Promotional Popup (appears once per session when scrolling to #approach — "Small shifts that fit real life")
  const promoModal = document.getElementById('promoModal');
  const promoModalCard = document.getElementById('promoModalCard');
  const promoModalClose = document.getElementById('promoModalClose');
  const promoModalDismiss = document.getElementById('promoModalDismiss');
  const promoModalCta = document.getElementById('promoModalCta');
  const promoTriggerSection = document.getElementById('approach');

  if (promoModal) {
    const PROMO_SESSION_KEY = 'nutrifyi_promo_2027_dismissed';
    let promoLastFocused = null;
    let promoObserver = null;

    const isPromoDismissed = () => {
      try {
        return window.sessionStorage.getItem(PROMO_SESSION_KEY) === '1';
      } catch (err) {
        return false;
      }
    };

    const markPromoDismissed = () => {
      try {
        window.sessionStorage.setItem(PROMO_SESSION_KEY, '1');
      } catch (err) {
        // Ignore storage errors in restricted browsing modes
      }
    };

    const isLoginModalOpen = () =>
      Boolean(loginModal && loginModal.classList.contains('open'));

    const openPromoModal = () => {
      if (isPromoDismissed() || isLoginModalOpen() || promoModal.classList.contains('open')) {
        return;
      }
      promoLastFocused = document.activeElement;
      promoModal.classList.add('open');
      promoModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      if (promoModalCard && typeof promoModalCard.focus === 'function') {
        promoModalCard.focus();
      }
    };

    const closePromoModal = (restoreFocus = true) => {
      markPromoDismissed();
      if (promoObserver) {
        promoObserver.disconnect();
        promoObserver = null;
      }
      if (!promoModal.classList.contains('open')) return;
      promoModal.classList.remove('open');
      promoModal.setAttribute('aria-hidden', 'true');
      if (!isLoginModalOpen()) {
        document.body.classList.remove('modal-open');
      }
      if (restoreFocus && promoLastFocused && typeof promoLastFocused.focus === 'function') {
        promoLastFocused.focus();
      }
    };

    if (!isPromoDismissed() && promoTriggerSection && 'IntersectionObserver' in window) {
      promoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            openPromoModal();
            if (promoObserver) {
              promoObserver.disconnect();
              promoObserver = null;
            }
          }
        });
      }, { threshold: 0.2 });
      promoObserver.observe(promoTriggerSection);
    }

    if (promoModalClose) {
      promoModalClose.addEventListener('click', () => closePromoModal(true));
    }
    if (promoModalDismiss) {
      promoModalDismiss.addEventListener('click', () => closePromoModal(true));
    }
    if (promoModalCta) {
      promoModalCta.addEventListener('click', () => closePromoModal(false));
    }

    promoModal.addEventListener('click', (e) => {
      if (e.target === promoModal) closePromoModal(true);
    });

    document.addEventListener('keydown', (e) => {
      if (!promoModal.classList.contains('open')) return;
      if (e.key === 'Escape') {
        closePromoModal(true);
        return;
      }
      if (e.key === 'Tab') {
        const focusable = promoModal.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // Interactive "How it works" programme selector
  const programmes = {
    coaching: {
      img: 'assets/food-balanced-lunch.webp',
      alt: 'Balanced whole-food lunch plate',
      tag: 'Personal support',
      badge: '',
      title: '1-on-1 Coaching Programme',
      sub: 'Personal support, tailored to you.',
      desc: 'Work towards your health goals with individual guidance shaped around your needs, routines and real life. Build understanding, confidence and habits you can maintain.',
      bullets: [
        'Personal goals and guidance',
        'Support and accountability',
        'Practical, sustainable habits'
      ],
      cta: 'Ask about 1-on-1 coaching →',
      value: '1-on-1 Coaching Programme'
    },
    workplace: {
      img: 'assets/workplace-wellness.webp',
      alt: 'Workplace team enjoying a NutriFYI wellbeing session',
      tag: 'For organisations',
      badge: '',
      title: 'Employee Wellness Programme',
      sub: 'Healthier habits at work and beyond.',
      desc: 'Give your people practical, science-informed nutrition and wellbeing support that fits around working life and helps make healthier choices feel more achievable.',
      bullets: [
        'Employee wellbeing and awareness',
        'Healthier everyday routines',
        'Practical behaviour change'
      ],
      cta: 'Explore workplace support →',
      value: 'Employee Wellness Programme'
    },
    membership: {
      img: 'assets/food-meal-prep.webp',
      alt: 'Fresh weekly whole-food meal prep containers',
      tag: 'Self-guided',
      badge: '',
      title: 'NutriFYI Membership',
      comingSoon: true,
      sub: 'Learn at your own pace. Build a lifestyle that works for you.',
      desc: 'For people who want to feel better in everyday life, not just eat better. Explore nutrition, movement, stress, energy and mindset in your own time, with practical guidance you can return to whenever you need it.',
      bullets: [
        'Learn at your own pace',
        'Nutrition, movement and mindset',
        'Small steps that fit your life'
      ],
      cta: 'Ask about membership →',
      value: 'NutriFYI Membership'
    }
  };

  const fitResult = document.getElementById('fitResult');
  const programmeSelect = document.getElementById('programme');

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-programme]');
    if (trigger && programmeSelect) {
      programmeSelect.value = trigger.dataset.programme;
    }
  });

  function renderProgrammeCard(d) {
    const img = document.createElement('img');
    img.className = 'finder-photo';
    img.src = d.img;
    img.alt = d.alt;

    const body = document.createElement('div');
    body.className = 'finder-result-body';

    const tag = document.createElement('span');
    tag.className = 'pill-tag pill-tag-compact';
    tag.textContent = d.tag;
    body.appendChild(tag);

    const badge = document.createElement('span');
    badge.className = 'pill-tag pill-honey pill-tag-compact pill-tag-inline';
    badge.textContent = 'Coming soon';
    if (!d.comingSoon) badge.classList.add('hidden');
    body.appendChild(badge);

    const heading = document.createElement('h3');
    heading.textContent = d.title;
    body.appendChild(heading);

    const sub = document.createElement('div');
    sub.className = 'sub';
    sub.textContent = d.sub;
    body.appendChild(sub);

    const desc = document.createElement('p');
    desc.className = 'finder-result-desc';
    desc.textContent = d.desc;
    body.appendChild(desc);

    const ul = document.createElement('ul');
    d.bullets.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    body.appendChild(ul);

    const cta = document.createElement('a');
    cta.href = '#contact';
    cta.className = 'btn btn-primary';
    cta.dataset.programme = d.value;
    cta.textContent = d.cta;
    body.appendChild(cta);

    fitResult.replaceChildren(img, body);
  }

  document.querySelectorAll('.finder-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      const d = programmes[key];
      if (!d || !fitResult) return;

      document.querySelectorAll('.finder-opt').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProgrammeCard(d);
    });
  });

  // Netlify Forms AJAX submission (with graceful mailto fallback when tested locally)
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  if (form && statusEl) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }

      const body = new URLSearchParams(new FormData(form)).toString();
      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:';

      if (isLocal) {
        form.classList.add('hidden');
        statusEl.className = 'form-status success';
        statusEl.innerHTML = '<strong>Thank you.</strong> We’ll reply within one working day. <br><small>(Local preview mode — live Netlify Forms submission activates automatically once deployed to Netlify.)</small>';
        return;
      }

      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body
        });
        if (res.ok) {
          form.classList.add('hidden');
          statusEl.className = 'form-status success';
          statusEl.innerHTML = '<strong>Thank you.</strong> We’ll reply within one working day.';
        } else {
          throw new Error('Submission failed');
        }
      } catch (err) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Get in touch';
        }
        statusEl.className = 'form-status error';
        statusEl.innerHTML = 'Something went wrong sending your message. Please email <a href="mailto:hello@nutrifyi.co.za" class="form-status-link">hello@nutrifyi.co.za</a> directly.';
      }
    });
  }


  // Website v2: Scroll-Assembled Balanced Bowl (Single WebP Sprite Atlas + HiDPI Canvas + Inline Preloader)
  (function initBowlRunway() {
    const bowlRunway = document.getElementById('bowlRunway');
    if (!bowlRunway) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progressBar = document.getElementById('scrollProgress');
    const bowlGroup = document.getElementById('dishBowlGroup');
    const dishCanvas = document.getElementById('dishCanvas');
    const dishFront = document.getElementById('dishFront');
    const dropCanvas = document.getElementById('dropCanvas');
    const ctx = dropCanvas ? dropCanvas.getContext('2d') : null;
    const bowlLoader = document.getElementById('bowlLoader');
    const bowls = [2, 3, 4, 5].map(n => document.querySelector(`[data-bowl="${n}"]`));

    const SPRITES = [{"stage":2,"k":"leaf","l":42.369,"t":37.251,"w":8.358,"sq":0.62,"d":0,"r":-41.9,"ax":1471,"ay":2,"aw":115,"ah":152},{"stage":2,"k":"leaf","l":39.898,"t":40.661,"w":7.267,"sq":0.62,"d":0.022,"r":-51.3,"ax":1876,"ay":2,"aw":100,"ah":140},{"stage":2,"k":"leaf","l":54.797,"t":43.537,"w":6.759,"sq":0.62,"d":0.028,"r":-16.1,"ax":516,"ay":220,"aw":93,"ah":125},{"stage":2,"k":"leaf","l":57.195,"t":45.455,"w":5.887,"sq":0.62,"d":0.012,"r":0.9,"ax":1067,"ay":220,"aw":81,"ah":106},{"stage":2,"k":"leaf","l":28.561,"t":43.857,"w":8.648,"sq":0.62,"d":0.024,"r":-8.0,"ax":1245,"ay":2,"aw":119,"ah":162},{"stage":2,"k":"leaf","l":37.936,"t":46.094,"w":7.413,"sq":0.62,"d":0.038,"r":-49.1,"ax":225,"ay":220,"aw":102,"ah":129},{"stage":2,"k":"leaf","l":36.555,"t":46.626,"w":6.613,"sq":0.62,"d":0.073,"r":39.2,"ax":611,"ay":220,"aw":91,"ah":124},{"stage":2,"k":"leaf","l":50.363,"t":49.503,"w":7.485,"sq":0.62,"d":0.067,"r":-33.2,"ax":120,"ay":220,"aw":103,"ah":131},{"stage":2,"k":"leaf","l":34.52,"t":50.994,"w":6.686,"sq":0.62,"d":0.111,"r":53.7,"ax":973,"ay":220,"aw":92,"ah":114},{"stage":2,"k":"leaf","l":25.654,"t":52.592,"w":5.814,"sq":0.62,"d":0.12,"r":-12.4,"ax":1150,"ay":220,"aw":80,"ah":95},{"stage":2,"k":"leaf","l":19.767,"t":48.757,"w":8.358,"sq":0.62,"d":0.157,"r":-54.4,"ax":495,"ay":2,"aw":115,"ah":191},{"stage":2,"k":"leaf","l":40.189,"t":48.331,"w":9.012,"sq":0.62,"d":0.163,"r":-25.2,"ax":369,"ay":2,"aw":124,"ah":211},{"stage":2,"k":"leaf","l":34.811,"t":53.125,"w":6.468,"sq":0.62,"d":0.133,"r":-45.9,"ax":1690,"ay":2,"aw":89,"ah":142},{"stage":2,"k":"leaf","l":25.654,"t":51.314,"w":8.285,"sq":0.62,"d":0.156,"r":37.9,"ax":738,"ay":2,"aw":114,"ah":177},{"stage":2,"k":"leaf","l":36.846,"t":52.592,"w":9.012,"sq":0.62,"d":0.161,"r":9.8,"ax":612,"ay":2,"aw":124,"ah":190},{"stage":2,"k":"leaf","l":22.602,"t":55.149,"w":7.267,"sq":0.62,"d":0.201,"r":-15.3,"ax":1588,"ay":2,"aw":100,"ah":152},{"stage":2,"k":"leaf","l":20.422,"t":56.534,"w":7.849,"sq":0.62,"d":0.209,"r":-52.5,"ax":1013,"ay":2,"aw":108,"ah":167},{"stage":2,"k":"leaf","l":37.5,"t":58.558,"w":6.759,"sq":0.62,"d":0.192,"r":-35.3,"ax":1781,"ay":2,"aw":93,"ah":142},{"stage":2,"k":"leaf","l":38.154,"t":59.517,"w":7.776,"sq":0.62,"d":0.242,"r":-8.7,"ax":329,"ay":220,"aw":107,"ah":129},{"stage":2,"k":"leaf","l":37.064,"t":61.115,"w":8.43,"sq":0.62,"d":0.233,"r":10.3,"ax":2,"ay":220,"aw":116,"ah":138},{"stage":2,"k":"leaf","l":23.547,"t":60.263,"w":7.485,"sq":0.62,"d":0.254,"r":-24.0,"ax":1366,"ay":2,"aw":103,"ah":157},{"stage":2,"k":"leaf","l":25.727,"t":60.795,"w":8.721,"sq":0.62,"d":0.288,"r":23.9,"ax":1123,"ay":2,"aw":120,"ah":166},{"stage":2,"k":"grain","l":49.201,"t":47.798,"w":0.727,"sq":1,"d":0.2,"r":13.4,"ax":1180,"ay":428,"aw":10,"ah":12},{"stage":2,"k":"grain","l":64.026,"t":56.321,"w":1.09,"sq":1,"d":0.215,"r":67.5,"ax":382,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":64.535,"t":56.641,"w":1.09,"sq":1,"d":0.227,"r":-38.2,"ax":399,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":64.39,"t":56.854,"w":1.09,"sq":1,"d":0.241,"r":-68.7,"ax":416,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":61.701,"t":57.706,"w":1.09,"sq":1,"d":0.222,"r":46.3,"ax":433,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":65.77,"t":58.026,"w":0.799,"sq":1,"d":0.216,"r":-2.0,"ax":1204,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":67.151,"t":57.919,"w":0.945,"sq":1,"d":0.215,"r":30.3,"ax":787,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":57.413,"t":58.239,"w":0.945,"sq":1,"d":0.248,"r":13.1,"ax":802,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":52.907,"t":58.984,"w":1.09,"sq":1,"d":0.256,"r":-33.5,"ax":450,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":69.695,"t":59.197,"w":0.799,"sq":1,"d":0.253,"r":17.0,"ax":1217,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":55.523,"t":59.197,"w":0.799,"sq":1,"d":0.252,"r":-7.9,"ax":1230,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":53.924,"t":59.73,"w":0.945,"sq":1,"d":0.267,"r":80.0,"ax":817,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":53.198,"t":59.837,"w":0.945,"sq":1,"d":0.256,"r":29.5,"ax":832,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":60.828,"t":59.837,"w":1.09,"sq":1,"d":0.243,"r":36.3,"ax":467,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":61.483,"t":60.476,"w":0.799,"sq":1,"d":0.271,"r":88.8,"ax":1243,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":67.442,"t":60.582,"w":0.945,"sq":1,"d":0.282,"r":-38.8,"ax":847,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":60.974,"t":60.582,"w":1.09,"sq":1,"d":0.268,"r":30.4,"ax":484,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":75.654,"t":60.902,"w":1.09,"sq":1,"d":0.257,"r":-6.9,"ax":501,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":72.82,"t":61.754,"w":1.09,"sq":1,"d":0.267,"r":-68.9,"ax":518,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":67.66,"t":62.393,"w":0.945,"sq":1,"d":0.267,"r":48.3,"ax":862,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":50.581,"t":62.5,"w":0.945,"sq":1,"d":0.273,"r":-45.4,"ax":877,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":53.198,"t":62.713,"w":0.799,"sq":1,"d":0.288,"r":66.9,"ax":1256,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":64.026,"t":62.607,"w":1.09,"sq":1,"d":0.279,"r":-9.1,"ax":535,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":72.529,"t":62.713,"w":0.945,"sq":1,"d":0.302,"r":69.0,"ax":892,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":66.715,"t":62.713,"w":1.09,"sq":1,"d":0.317,"r":65.5,"ax":552,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":55.887,"t":62.926,"w":0.945,"sq":1,"d":0.299,"r":-15.2,"ax":907,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":67.515,"t":62.926,"w":1.09,"sq":1,"d":0.306,"r":69.2,"ax":569,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":60.974,"t":62.926,"w":1.09,"sq":1,"d":0.334,"r":-62.8,"ax":586,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":72.602,"t":63.565,"w":0.945,"sq":1,"d":0.307,"r":-48.2,"ax":922,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":68.968,"t":63.459,"w":1.09,"sq":1,"d":0.313,"r":-2.7,"ax":603,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":65.116,"t":63.672,"w":0.945,"sq":1,"d":0.331,"r":-42.7,"ax":937,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":58.576,"t":64.098,"w":0.945,"sq":1,"d":0.311,"r":-14.6,"ax":952,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":60.102,"t":64.311,"w":0.945,"sq":1,"d":0.33,"r":11.9,"ax":967,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":74.564,"t":64.418,"w":1.09,"sq":1,"d":0.357,"r":34.3,"ax":620,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":50.436,"t":64.418,"w":1.235,"sq":1,"d":0.344,"r":21.2,"ax":229,"ay":428,"aw":17,"ah":17},{"stage":2,"k":"grain","l":49.128,"t":64.737,"w":1.235,"sq":1,"d":0.354,"r":-80.3,"ax":248,"ay":428,"aw":17,"ah":17},{"stage":2,"k":"grain","l":46.512,"t":65.057,"w":0.945,"sq":1,"d":0.367,"r":50.4,"ax":982,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":71.584,"t":64.95,"w":1.09,"sq":1,"d":0.37,"r":53.6,"ax":637,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":64.099,"t":65.27,"w":0.945,"sq":1,"d":0.354,"r":-18.2,"ax":997,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":52.689,"t":65.27,"w":1.235,"sq":1,"d":0.347,"r":24.2,"ax":267,"ay":428,"aw":17,"ah":17},{"stage":2,"k":"grain","l":78.343,"t":65.696,"w":0.799,"sq":1,"d":0.349,"r":-77.9,"ax":1269,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":76.962,"t":65.803,"w":0.799,"sq":1,"d":0.359,"r":-60.8,"ax":1282,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":77.544,"t":65.483,"w":1.235,"sq":1,"d":0.368,"r":-80.5,"ax":286,"ay":428,"aw":17,"ah":17},{"stage":2,"k":"grain","l":71.657,"t":65.696,"w":1.09,"sq":1,"d":0.358,"r":-62.8,"ax":654,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":68.75,"t":65.803,"w":1.09,"sq":1,"d":0.366,"r":-24.6,"ax":671,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":52.907,"t":66.016,"w":0.945,"sq":1,"d":0.367,"r":67.4,"ax":1012,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":75.581,"t":66.335,"w":0.799,"sq":1,"d":0.395,"r":-63.3,"ax":1295,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":70.203,"t":66.229,"w":0.945,"sq":1,"d":0.384,"r":-27.5,"ax":1027,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":57.049,"t":66.442,"w":0.799,"sq":1,"d":0.392,"r":-67.9,"ax":1308,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":71.076,"t":66.442,"w":1.09,"sq":1,"d":0.416,"r":88.8,"ax":688,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":58.43,"t":66.548,"w":0.945,"sq":1,"d":0.404,"r":-2.9,"ax":1042,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":58.14,"t":66.548,"w":1.235,"sq":1,"d":0.393,"r":-71.6,"ax":305,"ay":428,"aw":17,"ah":17},{"stage":2,"k":"grain","l":62.282,"t":66.868,"w":0.945,"sq":1,"d":0.407,"r":-42.3,"ax":1057,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":51.89,"t":66.974,"w":0.945,"sq":1,"d":0.431,"r":-60.9,"ax":1072,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":51.09,"t":67.081,"w":1.09,"sq":1,"d":0.402,"r":81.2,"ax":705,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":70.058,"t":67.081,"w":1.235,"sq":1,"d":0.426,"r":-63.6,"ax":324,"ay":428,"aw":17,"ah":17},{"stage":2,"k":"grain","l":62.645,"t":67.294,"w":1.09,"sq":1,"d":0.431,"r":-85.1,"ax":722,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":59.23,"t":67.614,"w":0.945,"sq":1,"d":0.434,"r":86.1,"ax":1087,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":63.372,"t":68.786,"w":0.799,"sq":1,"d":0.451,"r":35.3,"ax":1321,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":59.811,"t":68.892,"w":0.945,"sq":1,"d":0.431,"r":-24.0,"ax":1102,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":47.602,"t":68.786,"w":1.09,"sq":1,"d":0.431,"r":48.9,"ax":739,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":47.02,"t":69.105,"w":0.872,"sq":1,"d":0.45,"r":50.2,"ax":773,"ay":428,"aw":12,"ah":14},{"stage":2,"k":"grain","l":64.608,"t":69.638,"w":0.799,"sq":1,"d":0.446,"r":-49.9,"ax":1334,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":53.052,"t":69.531,"w":1.235,"sq":1,"d":0.469,"r":87.3,"ax":343,"ay":428,"aw":17,"ah":17},{"stage":2,"k":"grain","l":48.038,"t":69.851,"w":0.799,"sq":1,"d":0.475,"r":55.1,"ax":1347,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":54.288,"t":70.916,"w":0.799,"sq":1,"d":0.477,"r":43.2,"ax":1360,"ay":428,"aw":11,"ah":11},{"stage":2,"k":"grain","l":66.061,"t":71.129,"w":0.945,"sq":1,"d":0.457,"r":3.2,"ax":1418,"ay":428,"aw":13,"ah":9},{"stage":2,"k":"grain","l":59.157,"t":71.236,"w":1.09,"sq":1,"d":0.466,"r":-84.8,"ax":756,"ay":428,"aw":15,"ah":15},{"stage":2,"k":"grain","l":57.34,"t":71.449,"w":0.945,"sq":1,"d":0.457,"r":-39.7,"ax":1117,"ay":428,"aw":13,"ah":13},{"stage":2,"k":"grain","l":53.997,"t":71.768,"w":0.945,"sq":1,"d":0.47,"r":34.7,"ax":1132,"ay":428,"aw":13,"ah":13},{"stage":3,"k":"heavy","l":34.375,"t":43.643,"w":5.814,"sq":1,"d":0.018,"r":-2.6,"ax":139,"ay":360,"aw":80,"ah":64},{"stage":3,"k":"heavy","l":39.462,"t":46.733,"w":2.035,"sq":1,"d":0.033,"r":24.4,"ax":896,"ay":360,"aw":28,"ah":44},{"stage":3,"k":"heavy","l":27.762,"t":47.905,"w":6.177,"sq":1,"d":0.049,"r":-6.8,"ax":2,"ay":360,"aw":85,"ah":66},{"stage":3,"k":"heavy","l":22.747,"t":51.207,"w":2.544,"sq":1,"d":0.035,"r":-13.7,"ax":1822,"ay":360,"aw":35,"ah":28},{"stage":3,"k":"heavy","l":24.927,"t":49.183,"w":3.924,"sq":1,"d":0.049,"r":-14.8,"ax":1818,"ay":220,"aw":54,"ah":75},{"stage":3,"k":"heavy","l":42.587,"t":49.29,"w":4.433,"sq":1,"d":0.082,"r":20.0,"ax":1874,"ay":220,"aw":61,"ah":71},{"stage":3,"k":"heavy","l":32.776,"t":51.74,"w":3.561,"sq":1,"d":0.106,"r":-1.0,"ax":713,"ay":360,"aw":49,"ah":48},{"stage":3,"k":"heavy","l":30.305,"t":53.338,"w":3.852,"sq":1,"d":0.114,"r":15.0,"ax":1580,"ay":360,"aw":53,"ah":35},{"stage":3,"k":"heavy","l":22.238,"t":53.232,"w":3.343,"sq":1,"d":0.106,"r":8.0,"ax":926,"ay":360,"aw":46,"ah":43},{"stage":3,"k":"heavy","l":41.715,"t":53.445,"w":3.27,"sq":1,"d":0.155,"r":14.1,"ax":531,"ay":360,"aw":45,"ah":52},{"stage":3,"k":"heavy","l":27.253,"t":53.871,"w":3.343,"sq":1,"d":0.164,"r":-1.1,"ax":367,"ay":360,"aw":46,"ah":56},{"stage":3,"k":"heavy","l":39.39,"t":53.232,"w":4.724,"sq":1,"d":0.156,"r":14.5,"ax":221,"ay":360,"aw":65,"ah":64},{"stage":3,"k":"heavy","l":23.401,"t":55.788,"w":5.087,"sq":1,"d":0.178,"r":15.0,"ax":1344,"ay":360,"aw":70,"ah":38},{"stage":3,"k":"heavy","l":29.433,"t":56.641,"w":2.834,"sq":1,"d":0.219,"r":-5.2,"ax":764,"ay":360,"aw":39,"ah":47},{"stage":3,"k":"heavy","l":30.959,"t":54.936,"w":4.578,"sq":1,"d":0.134,"r":53.6,"ax":1632,"ay":220,"aw":63,"ah":77},{"stage":3,"k":"heavy","l":28.561,"t":55.149,"w":5.378,"sq":1,"d":0.203,"r":-39.6,"ax":1373,"ay":220,"aw":74,"ah":84},{"stage":3,"k":"heavy","l":32.558,"t":56.534,"w":5.451,"sq":1,"d":0.218,"r":-41.9,"ax":1555,"ay":220,"aw":75,"ah":83},{"stage":3,"k":"heavy","l":35.974,"t":59.624,"w":4.942,"sq":1,"d":0.314,"r":36.8,"ax":1303,"ay":220,"aw":68,"ah":86},{"stage":3,"k":"heavy","l":29.506,"t":61.648,"w":5.305,"sq":1,"d":0.319,"r":39.2,"ax":704,"ay":220,"aw":73,"ah":117},{"stage":3,"k":"heavy","l":43.532,"t":62.074,"w":3.924,"sq":1,"d":0.299,"r":7.9,"ax":1859,"ay":360,"aw":54,"ah":27},{"stage":3,"k":"heavy","l":39.608,"t":62.82,"w":3.27,"sq":1,"d":0.288,"r":2.4,"ax":1505,"ay":360,"aw":45,"ah":36},{"stage":3,"k":"heavy","l":41.788,"t":63.991,"w":4.578,"sq":1,"d":0.294,"r":-24.3,"ax":974,"ay":360,"aw":63,"ah":43},{"stage":3,"k":"heavy","l":44.622,"t":63.672,"w":5.596,"sq":1,"d":0.342,"r":7.5,"ax":288,"ay":360,"aw":77,"ah":58},{"stage":3,"k":"heavy","l":48.619,"t":64.631,"w":3.488,"sq":1,"d":0.338,"r":21.7,"ax":1206,"ay":360,"aw":48,"ah":40},{"stage":3,"k":"heavy","l":39.535,"t":66.016,"w":3.27,"sq":1,"d":0.349,"r":18.6,"ax":1416,"ay":360,"aw":45,"ah":38},{"stage":3,"k":"heavy","l":50.436,"t":67.72,"w":3.488,"sq":1,"d":0.379,"r":-14.4,"ax":1635,"ay":360,"aw":48,"ah":33},{"stage":3,"k":"heavy","l":47.892,"t":67.507,"w":2.98,"sq":1,"d":0.37,"r":-10.4,"ax":1301,"ay":360,"aw":41,"ah":39},{"stage":3,"k":"heavy","l":41.424,"t":67.827,"w":5.087,"sq":1,"d":0.384,"r":4.3,"ax":641,"ay":360,"aw":70,"ah":51},{"stage":3,"k":"heavy","l":39.898,"t":69.638,"w":1.308,"sq":1,"d":0.399,"r":-4.0,"ax":362,"ay":428,"aw":18,"ah":16},{"stage":3,"k":"heavy","l":43.823,"t":67.827,"w":5.305,"sq":1,"d":0.408,"r":20.5,"ax":415,"ay":360,"aw":73,"ah":53},{"stage":3,"k":"heavy","l":51.744,"t":70.384,"w":3.634,"sq":1,"d":0.431,"r":-2.1,"ax":1770,"ay":360,"aw":50,"ah":29},{"stage":3,"k":"heavy","l":49.491,"t":70.703,"w":3.198,"sq":1,"d":0.455,"r":20.2,"ax":1972,"ay":360,"aw":44,"ah":26},{"stage":3,"k":"heavy","l":40.407,"t":71.023,"w":3.052,"sq":1,"d":0.463,"r":20.9,"ax":74,"ay":428,"aw":42,"ah":21},{"stage":3,"k":"heavy","l":47.384,"t":71.342,"w":2.834,"sq":1,"d":0.48,"r":1.6,"ax":118,"ay":428,"aw":39,"ah":21},{"stage":4,"k":"heavy","l":53.27,"t":48.97,"w":26.526,"sq":1,"d":0.001,"r":-24.1,"ax":2,"ay":2,"aw":365,"ah":216},{"stage":4,"k":"heavy","l":47.674,"t":53.764,"w":4.433,"sq":1,"d":0.208,"r":-15.8,"ax":578,"ay":360,"aw":61,"ah":52},{"stage":4,"k":"heavy","l":40.334,"t":54.19,"w":7.558,"sq":1,"d":0.213,"r":15.0,"ax":1449,"ay":220,"aw":104,"ah":84},{"stage":4,"k":"heavy","l":45.422,"t":57.493,"w":2.907,"sq":1,"d":0.242,"r":-1.3,"ax":1463,"ay":360,"aw":40,"ah":37},{"stage":4,"k":"heavy","l":37.936,"t":59.624,"w":2.616,"sq":1,"d":0.287,"r":2.8,"ax":2,"ay":428,"aw":36,"ah":22},{"stage":4,"k":"heavy","l":52.035,"t":59.73,"w":1.453,"sq":1,"d":0.293,"r":0.9,"ax":1915,"ay":360,"aw":20,"ah":27},{"stage":4,"k":"heavy","l":42.733,"t":58.558,"w":3.779,"sq":1,"d":0.325,"r":14.2,"ax":842,"ay":360,"aw":52,"ah":45},{"stage":4,"k":"heavy","l":45.858,"t":59.624,"w":1.89,"sq":1,"d":0.329,"r":3.0,"ax":1552,"ay":360,"aw":26,"ah":36},{"stage":4,"k":"heavy","l":48.91,"t":59.091,"w":2.834,"sq":1,"d":0.357,"r":-11.2,"ax":490,"ay":360,"aw":39,"ah":53},{"stage":4,"k":"heavy","l":39.026,"t":61.222,"w":2.326,"sq":1,"d":0.401,"r":0.4,"ax":159,"ay":428,"aw":32,"ah":20},{"stage":4,"k":"heavy","l":46.948,"t":60.582,"w":3.27,"sq":1,"d":0.415,"r":13.0,"ax":1123,"ay":360,"aw":45,"ah":41},{"stage":4,"k":"heavy","l":41.497,"t":61.541,"w":2.398,"sq":1,"d":0.451,"r":-2.8,"ax":1937,"ay":360,"aw":33,"ah":27},{"stage":4,"k":"heavy","l":37.791,"t":61.541,"w":2.98,"sq":1,"d":0.462,"r":0.3,"ax":1727,"ay":360,"aw":41,"ah":32},{"stage":4,"k":"heavy","l":50.291,"t":62.607,"w":3.125,"sq":1,"d":0.48,"r":9.6,"ax":1256,"ay":360,"aw":43,"ah":40},{"stage":5,"k":"heavy","l":58.067,"t":60.795,"w":13.953,"sq":1,"d":0,"r":1.7,"ax":779,"ay":220,"aw":192,"ah":116},{"stage":5,"k":"heavy","l":73.328,"t":49.503,"w":11.41,"sq":1,"d":0.104,"r":22.1,"ax":854,"ay":2,"aw":157,"ah":170},{"stage":5,"k":"grain","l":35.102,"t":45.135,"w":2.907,"sq":1,"d":0.218,"r":67.8,"ax":1685,"ay":360,"aw":40,"ah":33},{"stage":5,"k":"grain","l":30.596,"t":47.905,"w":5.959,"sq":1,"d":0.237,"r":-43.3,"ax":1039,"ay":360,"aw":82,"ah":43},{"stage":5,"k":"grain","l":42.733,"t":49.929,"w":0.799,"sq":1,"d":0.231,"r":79.8,"ax":1388,"ay":428,"aw":11,"ah":10},{"stage":5,"k":"grain","l":44.041,"t":51.101,"w":0.945,"sq":1,"d":0.251,"r":-65.3,"ax":1147,"ay":428,"aw":13,"ah":13},{"stage":5,"k":"grain","l":26.672,"t":49.183,"w":4.142,"sq":1,"d":0.232,"r":-10.4,"ax":1937,"ay":220,"aw":57,"ah":68},{"stage":5,"k":"grain","l":74.128,"t":54.297,"w":0.654,"sq":1,"d":0.239,"r":-46.7,"ax":1433,"ay":428,"aw":9,"ah":9},{"stage":5,"k":"grain","l":31.395,"t":54.936,"w":2.326,"sq":1,"d":0.248,"r":30.5,"ax":40,"ay":428,"aw":32,"ah":22},{"stage":5,"k":"grain","l":34.884,"t":53.338,"w":3.488,"sq":1,"d":0.286,"r":71.5,"ax":89,"ay":360,"aw":48,"ah":66},{"stage":5,"k":"grain","l":55.669,"t":57.067,"w":0.727,"sq":1,"d":0.27,"r":38.9,"ax":1192,"ay":428,"aw":10,"ah":12},{"stage":5,"k":"grain","l":68.387,"t":59.411,"w":1.09,"sq":1,"d":0.299,"r":-64.3,"ax":1401,"ay":428,"aw":15,"ah":10},{"stage":5,"k":"grain","l":40.116,"t":60.263,"w":0.581,"sq":1,"d":0.317,"r":84.2,"ax":1444,"ay":428,"aw":8,"ah":9},{"stage":5,"k":"grain","l":42.805,"t":60.156,"w":1.163,"sq":1,"d":0.3,"r":81.5,"ax":1162,"ay":428,"aw":16,"ah":13},{"stage":5,"k":"grain","l":33.14,"t":60.156,"w":2.471,"sq":1,"d":0.316,"r":-2.3,"ax":193,"ay":428,"aw":34,"ah":18},{"stage":5,"k":"grain","l":29.506,"t":60.05,"w":2.544,"sq":1,"d":0.349,"r":59.8,"ax":805,"ay":360,"aw":35,"ah":46},{"stage":5,"k":"grain","l":34.012,"t":62.5,"w":0.945,"sq":1,"d":0.325,"r":-12.3,"ax":1373,"ay":428,"aw":13,"ah":11},{"stage":5,"k":"grain","l":63.009,"t":68.466,"w":0.654,"sq":1,"d":0.348,"r":-29.0,"ax":1454,"ay":428,"aw":9,"ah":9},{"stage":5,"k":"grain","l":70.712,"t":66.655,"w":2.471,"sq":1,"d":0.344,"r":-32.7,"ax":1170,"ay":360,"aw":34,"ah":41},{"stage":5,"k":"grain","l":64.317,"t":69.318,"w":0.799,"sq":1,"d":0.375,"r":-86.5,"ax":1465,"ay":428,"aw":11,"ah":7},{"stage":5,"k":"grain","l":64.608,"t":71.875,"w":1.308,"sq":1,"d":0.377,"r":-10.7,"ax":1478,"ay":428,"aw":18,"ah":7},{"stage":5,"k":"leaf","l":41.86,"t":49.29,"w":4.433,"sq":0.62,"d":0.286,"r":-20.2,"ax":1697,"ay":220,"aw":61,"ah":77},{"stage":5,"k":"leaf","l":45.058,"t":49.929,"w":5.015,"sq":0.62,"d":0.377,"r":1.5,"ax":1232,"ay":220,"aw":69,"ah":90},{"stage":5,"k":"leaf","l":55.378,"t":52.592,"w":5.523,"sq":0.62,"d":0.399,"r":58.2,"ax":438,"ay":220,"aw":76,"ah":126},{"stage":5,"k":"leaf","l":49.927,"t":56.001,"w":4.07,"sq":0.62,"d":0.497,"r":56.6,"ax":1760,"ay":220,"aw":56,"ah":77}];
    const ATLAS_SRC = 'assets/bowl_side/items-atlas.webp';
    const KIND = {
      heavy: { dur: 0.24, bounce: 1, sway: 0, shadow: 0.3 },
      leaf: { dur: 0.35, bounce: 0, sway: 1, shadow: 0.18 },
      grain: { dur: 0.22, bounce: 0, sway: 0, shadow: 0 }
    };
    const SETTLE = 0.06;
    const SINKS = (stage) => stage === 2;
    const SINK = 0.09;
    const FADE_LEN = 0.10;
    const kindOf = (p) => KIND[p.k] || KIND.heavy;
    const fadeStart = [2, 3, 4, 5].map(st => {
      const list = SPRITES.filter(p => p.stage === st);
      const maxEnd = list.length ? Math.max(...list.map(p => p.d + kindOf(p).dur)) + 0.02 : 0.5;
      return Math.min(1 - FADE_LEN - 0.02, maxEnd);
    });

    const pieces = SPRITES.map((p, i) => ({
      ...p, seed: (i * 2.399) % 6.283, kind: kindOf(p)
    }));
    const stagePieces = [2, 3, 4, 5].map(st => pieces.filter(p => p.stage === st));

    // Sprite sheet: preloaded from <head> (<link rel="preload">), so this Image reuses that early download.
    // The page is never locked. Until the sheet is ready the bowl holds its current stage (with a small
    // loader on the bowl), then plays the drops forward to catch up with the visitor's scroll position.
    // Reduced-motion visitors never see falling pieces, so the sheet is not loaded for them at all.
    const atlasImg = new Image();
    let atlasReady = false;   // decoded and drawable
    let atlasFailed = false;  // error or timed out: fall back to the photo cross-fade only
    let catchingUp = false;   // replaying drops to catch up after a hold
    let photosExpired = false; // last-resort: stop waiting for stage photos after PHOTO_TIMEOUT
    let shownS = 0;           // stage progress actually displayed (0..4)
    let lastFrameTime = 0;
    let lastTargetS = 0;
    const CATCH_UP_RATE = 1.1;     // stages per second while replaying drops after a late sheet
    const ATLAS_TIMEOUT = 20000;   // after this, stop waiting for the sprite sheet (photos only)
    const PHOTO_TIMEOUT = 60000;   // after this, stop waiting for stage photos too

    // A stage photo counts as ready once it has loaded (or failed, so we never wait forever)
    const photoOk = (img) => !img || img.dataset.failed === '1' || (img.complete && img.naturalWidth > 0 && !img.hasAttribute('data-src'));
    [bowls[0], bowls[1], bowls[2], bowls[3]].forEach((img) => {
      if (!img) return;
      img.addEventListener('load', () => requestFrame());
      img.addEventListener('error', () => { img.dataset.failed = '1'; requestFrame(); });
    });
    // Highest stage the bowl may show: needs the sprite sheet (or its fallback) and every photo up to that stage
    function stageLimit() {
      if (reduced || photosExpired) return 4;
      if (!atlasReady && !atlasFailed) return 0;
      let k = 0;
      for (let i = 0; i < 4; i++) { if (photoOk(bowls[i])) k = i + 1; else break; }
      return k;
    }

    // Stage 3-5 photos wait until the sprite sheet is in, so they don't compete with it for bandwidth
    function loadLaterPhotos() {
      document.querySelectorAll('.dish-base-img[data-src]').forEach((img) => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    }

    function setWaiting(on) {
      if (dishCanvas) dishCanvas.classList.toggle('is-waiting', on);
      if (bowlLoader) bowlLoader.setAttribute('aria-hidden', on ? 'false' : 'true');
    }

    function onAtlasReady() {
      if (atlasReady || atlasFailed) return;
      if (!atlasImg.naturalWidth) { onAtlasFailed(); return; }
      atlasReady = true;
      loadLaterPhotos();
      setWaiting(false);
      requestFrame();
    }

    function onAtlasFailed() {
      if (atlasReady || atlasFailed) return;
      atlasFailed = true;
      loadLaterPhotos();
      setWaiting(false);
      requestFrame();
    }

    if (reduced) {
      loadLaterPhotos();
    } else {
      try { atlasImg.fetchPriority = 'high'; } catch (e) {}
      atlasImg.decoding = 'async';
      atlasImg.addEventListener('load', () => {
        const ready = typeof atlasImg.decode === 'function' ? atlasImg.decode().catch(() => {}) : Promise.resolve();
        ready.then(onAtlasReady);
      }, { once: true });
      atlasImg.addEventListener('error', onAtlasFailed, { once: true });
      atlasImg.src = ATLAS_SRC;
      window.setTimeout(onAtlasFailed, ATLAS_TIMEOUT);
      window.setTimeout(() => { photosExpired = true; requestFrame(); }, PHOTO_TIMEOUT);
    }

    const callouts = Array.from(document.querySelectorAll('.ing-callout'));
    const stageDots = Array.from(document.querySelectorAll('.stage-dot'));
    const stageEyebrow = document.getElementById('bowlStepEyebrow');
    const stageTitle = document.getElementById('bowlStepTitle');
    const stageBenefit = document.getElementById('bowlStepBenefit');
    const backdropWords = Array.from(document.querySelectorAll('.stage-backdrop-word'));
    const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
    const finaleStage = document.getElementById('finaleDishStage');

    const stageMeta = [
      { eyebrow: 'Scroll to build', title: 'Clean stoneware bowl', benefit: 'Scroll down to see how small layers build a balanced meal' },
      { eyebrow: '01 · Foundation', title: 'Leafy greens & tricolor quinoa', benefit: 'Slow-release energy, fibre & everyday micronutrients' },
      { eyebrow: '02 · Colour & crunch', title: 'Roasted sweet potato, cucumber & edamame', benefit: 'Plant fibre, hydration & vibrant antioxidants' },
      { eyebrow: '03 · Sustained energy', title: 'Seared salmon & roasted chickpeas', benefit: 'Omega-3s & balanced protein for steady focus' },
      { eyebrow: '04 · The finishing touch', title: 'Avocado, seeds, microgreens & lemon', benefit: 'Healthy fats & bright everyday flavour' }
    ];

    const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

    if (finaleStage && 'IntersectionObserver' in window) {
      const finaleIO = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
      }, { threshold: 0.2 });
      finaleIO.observe(finaleStage);
    } else if (finaleStage) {
      finaleStage.classList.add('revealed');
    }

    const sections = ['story', 'approach', 'how', 'employers', 'contact']
      .map(id => document.getElementById(id)).filter(Boolean);

    let lastActiveStage = -1;
    let ticking = false;
    let cW = 0;
    let cH = 0;

    function syncCanvasSize() {
      if (!dropCanvas || !dishCanvas) return;
      const w = dishCanvas.clientWidth;
      const h = dishCanvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (dropCanvas.width !== pw || dropCanvas.height !== ph) {
        dropCanvas.width = pw;
        dropCanvas.height = ph;
      }
      cW = w;
      cH = h;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function renderFrame(now) {
      const sy = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) progressBar.style.transform = `scaleX(${clamp(sy / maxScroll)})`;

      const rect = bowlRunway.getBoundingClientRect();
      const travel = Math.max(1, bowlRunway.offsetHeight - window.innerHeight);
      const pct = clamp(-rect.top / travel);
      const targetS = clamp(pct / 0.93) * 4;
      lastTargetS = targetS;

      // Decide which stage progress to show
      const time = typeof now === 'number' ? now : performance.now();
      const dt = lastFrameTime ? Math.min(0.1, (time - lastFrameTime) / 1000) : 0;
      lastFrameTime = time;
      // Never run ahead of what has downloaded: hold at the last ready stage, then replay forward
      const limit = stageLimit();
      const desired = Math.min(targetS, limit);
      const held = targetS > limit + 0.001;
      if (held) catchingUp = true;
      if (desired <= shownS) {
        shownS = desired;
      } else if (catchingUp) {
        shownS = Math.min(desired, shownS + CATCH_UP_RATE * dt);
      } else {
        shownS = desired;
      }
      if (!held && desired - shownS < 0.005) catchingUp = false;
      setWaiting(held && rect.bottom > 0 && rect.top < window.innerHeight);
      const s = shownS;

      const ts = [0, 1, 2, 3].map(i => clamp(s - i));
      ts.forEach((t, i) => {
        const arrived = stagePieces[i].length
          ? stagePieces[i].reduce((a, p) => a + clamp((t - p.d - p.kind.dur) / 0.1), 0) / stagePieces[i].length
          : 1;
        const photoIn = reduced
          ? (t >= 0.5 ? 1 : 0)
          : Math.max(clamp((t - fadeStart[i]) / FADE_LEN), SINKS(i + 2) ? arrived * 0.85 : 0);
        if (bowls[i]) bowls[i].style.opacity = photoIn.toFixed(3);
      });

      if (!reduced && ctx) {
        syncCanvasSize();
        ctx.clearRect(0, 0, cW, cH);

        if (atlasReady && cW > 0 && cH > 0) {
          try {
          pieces.forEach((p) => {
            const t = ts[p.stage - 2];
            const K = p.kind;
            const pT = (t - p.d) / K.dur;
            const fs = fadeStart[p.stage - 2];
            const sinks = SINKS(p.stage);
            const gone = sinks ? p.d + K.dur + SINK : fs + FADE_LEN;
            if (pT <= 0 || t >= gone) return;

            const fp = clamp(pT);
            const dw = (p.w / 100) * cW;
            const dh = dw * (p.ah / p.aw);
            const baseX = (p.l / 100) * cW;
            const baseY = (p.t / 100) * cH;

            const fall = K.sway ? fp * (0.55 + 0.45 * fp) : fp * fp;
            const startY = -(baseY + dh + 12);
            let y = startY * (1 - fall);
            let x = 0;
            let rot = p.r * Math.pow(1 - fp, 2);
            let sx = 1;
            if (K.sway) {
              const amp = (1 - fp) * Math.max(6, dh * 0.35);
              x = Math.sin(fp * 7 + p.seed) * amp;
              rot += Math.sin(fp * 9 + p.seed) * 14 * (1 - fp);
              sx = 0.82 + 0.18 * Math.abs(Math.cos(fp * 5 + p.seed));
            }
            if (K.bounce) {
              const q = clamp((t - p.d - K.dur) / SETTLE);
              if (q > 0 && q < 1) y -= Math.sin(q * Math.PI) * (1 - q) * Math.min(6, dh * 0.12);
            }
            const stretch = !K.sway && fp < 1 ? 1 + 0.06 * fp : 1;
            const flat = clamp((fp - 0.5) / 0.5);
            const lie = 1 + (p.sq - 1) * (flat * flat * (3 - 2 * flat));
            const sink = sinks ? clamp((t - p.d - K.dur) / SINK) : 0;
            y += sink * Math.min(10, dh * 0.25);
            const shrink = 1 - 0.06 * sink;
            const fadeIn = clamp(pT / 0.1);
            const fadeOut = sinks ? 1 - sink * sink : 1 - clamp((t - fs) / FADE_LEN);
            const alpha = fadeIn * fadeOut;
            if (alpha <= 0.002) return;

            // Soft contact shadow on food below
            if (K.shadow) {
              const shAlpha = K.shadow * fp * fp * fadeOut;
              if (shAlpha > 0.005) {
                const shRx = dw * 0.42;
                const shRy = Math.max(2, cH * 0.016);
                const shCx = baseX + dw * 0.5;
                const shCy = baseY + dh * 0.84;
                ctx.save();
                ctx.globalAlpha = shAlpha;
                ctx.fillStyle = 'rgba(70, 45, 20, 0.55)';
                ctx.beginPath();
                ctx.ellipse(shCx, shCy, shRx, shRy, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              }
            }

            // Draw sprite from single preloaded WebP atlas
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(baseX + x + dw * 0.5, baseY + y + dh * 0.5);
            ctx.rotate((rot * Math.PI) / 180);
            ctx.scale(sx * shrink, stretch * lie * shrink);
            ctx.drawImage(atlasImg, p.ax, p.ay, p.aw, p.ah, -dw * 0.5, -dh * 0.5, dw, dh);
            ctx.restore();
          });
          } catch (err) {
            // never let a drawing problem stop the rest of the frame (photos, captions, nav)
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            atlasReady = false;
            atlasFailed = true;
          }
        }

        if (bowlGroup) {
          const impact = (t) => {
            const d = t - 0.26;
            if (d < 0 || d > 0.14) return 0;
            return Math.sin((d / 0.14) * Math.PI) * (1 - (d / 0.14) * 0.4);
          };
          const bounce = Math.max(...ts.map(impact));
          const ty = bounce * 3;
          const sx = 1 + bounce * 0.008;
          const syScale = 1 - bounce * 0.01;
          bowlGroup.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${syScale.toFixed(4)})`;
          if (dishFront) dishFront.style.transform = bowlGroup.style.transform;
        }
      }

      const activeIdx = Math.min(4, Math.max(0, Math.round(s)));
      callouts.forEach(c => {
        const st = parseInt(c.dataset.callout, 10);
        const stageNum = activeIdx + 1;
        c.classList.toggle('shown', s >= st - 1.75);
        c.classList.toggle('active', stageNum === st);
      });

      backdropWords.forEach((w, i) => {
        if (reduced) {
          w.style.opacity = i === activeIdx ? '1' : '0';
          w.style.transform = 'translate3d(-50%, 0, 0)';
        } else {
          const diff = s - i;
          const op = clamp(1 - Math.abs(diff) * 1.45);
          const dy = -diff * 14;
          w.style.opacity = op.toFixed(3);
          w.style.transform = `translate3d(-50%, ${dy.toFixed(1)}px, 0)`;
        }
      });

      if (activeIdx !== lastActiveStage) {
        lastActiveStage = activeIdx;
        const m = stageMeta[activeIdx];
        if (stageEyebrow) stageEyebrow.textContent = m.eyebrow;
        if (stageTitle) stageTitle.textContent = m.title;
        if (stageBenefit) stageBenefit.textContent = m.benefit;
        stageDots.forEach((dot, i) => {
          dot.classList.toggle('active', i === activeIdx);
          dot.classList.toggle('done', i < activeIdx);
        });
      }

      let activeId = '';
      sections.forEach(sec => {
        if (sec.getBoundingClientRect().top <= window.innerHeight * 0.4) activeId = sec.id;
      });
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + activeId));
    }

    function requestFrame() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame((now) => {
        ticking = false;
        renderFrame(now);
        if (catchingUp && shownS < Math.min(lastTargetS, stageLimit()) - 0.001) requestFrame(); // keep replaying until we catch up
      });
    }
    const onScroll = requestFrame;

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    renderFrame();
    if (!reduced && !atlasReady && atlasImg.complete && atlasImg.naturalWidth) onAtlasReady();
  })();
})();
