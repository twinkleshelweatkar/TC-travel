(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Toast Helper ----------
  window.tcToast = (message, type = 'info') => {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const colors = {
      success: 'bg-emerald-950 text-emerald-50 border-emerald-700',
      error: 'bg-rose-950 text-rose-50 border-rose-700',
      info: 'bg-ocean-950 text-white border-white/15',
    };
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto px-4 py-3 rounded-2xl border shadow-2xl text-xs font-semibold flex items-center gap-2.5 transform translate-x-6 opacity-0 transition-all duration-300 ${colors[type] || colors.info}`;
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('translate-x-6', 'opacity-0');
    });
    setTimeout(() => {
      toast.classList.add('translate-x-6', 'opacity-0');
      setTimeout(() => toast.remove(), 320);
    }, 3600);
  };

  // ---------- Sticky Header Scroll Transition ----------
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');
  const scrollRing = document.getElementById('scroll-ring');
  const readingBar = document.getElementById('reading-progress-bar');
  const heroBgImg = document.querySelector('.hero-bg-img');

  const onScroll = () => {
    const y = window.scrollY || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, y / docHeight) : 0;

    if (header && header.dataset.transparent === 'true') {
      if (y > 60) {
        header.classList.remove('header-transparent');
        header.classList.add('header-solid');
      } else {
        header.classList.add('header-transparent');
        header.classList.remove('header-solid');
      }
    }

    if (backToTop) {
      if (y > 420) {
        backToTop.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      } else {
        backToTop.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      }
    }

    if (scrollRing) {
      const circumference = 132;
      scrollRing.style.strokeDashoffset = String(circumference - circumference * progress);
    }

    if (readingBar) {
      readingBar.style.width = `${(progress * 100).toFixed(1)}%`;
    }

    if (heroBgImg && !prefersReduced && y < window.innerHeight) {
      heroBgImg.style.transform = `scale(1.06) translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---------- Mobile Drawer ----------
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.classList.toggle('hidden');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.querySelector('.menu-open-icon')?.classList.toggle('hidden', isOpen);
      mobileToggle.querySelector('.menu-close-icon')?.classList.toggle('hidden', !isOpen);
    });
  }

  // ---------- Sign Out ----------
  document.querySelectorAll('[data-logout-btn]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.tcToast('Signed out successfully.', 'info');
      setTimeout(() => (window.location.href = '/'), 350);
    });
  });

  // ---------- Animated Hero Flight-Path Glider ----------
  const flightPath = document.getElementById('hero-flight-path');
  const glider = document.querySelector('.flight-glider');
  if (flightPath && glider && !prefersReduced && typeof flightPath.getTotalLength === 'function') {
    const totalLen = flightPath.getTotalLength();
    let startTs = null;
    const duration = 6800;

    const animateFlight = (ts) => {
      if (!startTs) startTs = ts;
      const t = ((ts - startTs) % duration) / duration;
      const eased = 0.5 - 0.5 * Math.cos(t * Math.PI * 2); // gentle ease
      const dist = eased * totalLen;
      const pt = flightPath.getPointAtLength(dist);
      const ahead = flightPath.getPointAtLength(Math.min(totalLen, dist + 2));
      const behind = flightPath.getPointAtLength(Math.max(0, dist - 2));
      const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
      glider.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
      requestAnimationFrame(animateFlight);
    };
    requestAnimationFrame(animateFlight);
  }

  // ---------- Scroll Reveal Observer ----------
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window && !prefersReduced) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // ---------- Animated KPI Counters ----------
  const counters = document.querySelectorAll('.counter');
  if (counters.length && 'IntersectionObserver' in window) {
    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target || 0);
          const decimals = Number(el.dataset.decimals || 0);
          const suffix = el.dataset.suffix || '';
          const start = performance.now();
          const dur = 1200;
          const step = (now) => {
            const p = Math.min(1, (now - start) / dur);
            const ease = 1 - Math.pow(1 - p, 3);
            const val = target * ease;
            el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val)) + suffix;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          countObs.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((c) => countObs.observe(c));
  }

  // ---------- Subtle 3D Tilt on Package Cards ----------
  if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateY(${(x * 4).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ---------- Home Category Filter Pills ----------
  const filterPills = document.querySelectorAll('[data-filter-cat]');
  const homeGrid = document.getElementById('home-packages-grid');
  if (filterPills.length && homeGrid) {
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const cat = pill.dataset.filterCat;
        filterPills.forEach((p) => {
          const active = p === pill;
          p.setAttribute('aria-selected', String(active));
          p.className = `filter-pill shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-300 cursor-pointer ${
            active
              ? 'bg-ocean-950 text-white border-ocean-950 shadow-soft'
              : 'bg-white text-ocean-900 border-sand-200 hover:border-coral-500'
          }`;
        });

        homeGrid.querySelectorAll('.pkg-card').forEach((card) => {
          const match = cat === 'All' || card.dataset.category === cat;
          card.style.display = match ? '' : 'none';
          if (match) {
            card.classList.add('in-view');
          }
        });
      });
    });
  }

  // ---------- FAQ Accordion ----------
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const panel = item?.querySelector('.faq-panel');
      const icon = item?.querySelector('.faq-icon');
      const isOpen = panel?.classList.contains('open');
      if (panel) panel.classList.toggle('open', !isOpen);
      if (icon) {
        icon.classList.toggle('rotate-45', !isOpen);
        icon.classList.toggle('bg-coral-600', !isOpen);
        icon.classList.toggle('text-white', !isOpen);
      }
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // ---------- Copy Link Buttons (Blog Share) ----------
  document.querySelectorAll('[data-copy-link]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copyLink);
        window.tcToast('Article link copied to clipboard!', 'success');
      } catch {
        window.tcToast('Copy the URL from your browser address bar.', 'info');
      }
    });
  });

  // ---------- Wishlist Drawer (localStorage) ----------
  const WISHLIST_KEY = 'tc_wishlist';
  const getWishlist = () => {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
    } catch {
      return [];
    }
  };
  const saveWishlist = (list) => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    syncWishlistUI();
  };

  const syncWishlistUI = () => {
    const list = getWishlist();
    const badge = document.getElementById('wishlist-count');
    if (badge) {
      badge.textContent = String(list.length);
      badge.classList.toggle('hidden', list.length === 0);
    }
    document.querySelectorAll('.wishlist-btn').forEach((btn) => {
      const saved = list.some((i) => i.slug === btn.dataset.slug);
      btn.classList.toggle('saved', saved);
    });
    const itemsWrap = document.getElementById('wishlist-items');
    if (itemsWrap) {
      if (!list.length) {
        itemsWrap.innerHTML = `<p class="text-sm text-slate-500 text-center py-10">Tap the heart icon on any trip to save it here for later.</p>`;
      } else {
        itemsWrap.innerHTML = list
          .map(
            (item) => `<div class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-ivory-50 border border-sand-200">
              <a href="/packages/${encodeURIComponent(item.slug)}" class="font-bold text-sm text-ocean-950 hover:text-coral-600 line-clamp-1">${item.title.replace(/</g, '&lt;')}</a>
              <button type="button" data-remove-wish="${item.slug}" class="text-xs font-bold text-slate-400 hover:text-rose-600 px-2 py-1 cursor-pointer">&times;</button>
            </div>`
          )
          .join('');
        itemsWrap.querySelectorAll('[data-remove-wish]').forEach((rb) => {
          rb.addEventListener('click', () => {
            saveWishlist(getWishlist().filter((x) => x.slug !== rb.dataset.removeWish));
          });
        });
      }
    }
  };

  document.querySelectorAll('.wishlist-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const slug = btn.dataset.slug;
      const title = btn.dataset.title || slug;
      const list = getWishlist();
      const idx = list.findIndex((i) => i.slug === slug);
      if (idx >= 0) {
        list.splice(idx, 1);
        window.tcToast('Removed from saved trips.', 'info');
      } else {
        list.push({ slug, title });
        window.tcToast('Saved to your trip wishlist!', 'success');
      }
      saveWishlist(list);
    });
  });

  const wishDrawer = document.getElementById('wishlist-drawer');
  const wishPanel = document.getElementById('wishlist-panel');
  const openWish = () => {
    if (!wishDrawer || !wishPanel) return;
    wishDrawer.classList.remove('hidden');
    requestAnimationFrame(() => wishPanel.classList.remove('translate-x-full'));
  };
  const closeWish = () => {
    if (!wishDrawer || !wishPanel) return;
    wishPanel.classList.add('translate-x-full');
    setTimeout(() => wishDrawer.classList.add('hidden'), 280);
  };
  document.getElementById('wishlist-open-btn')?.addEventListener('click', openWish);
  document.getElementById('wishlist-close-btn')?.addEventListener('click', closeWish);
  wishDrawer?.querySelector('.wishlist-backdrop')?.addEventListener('click', closeWish);
  syncWishlistUI();

  // ---------- Newsletter Form ----------
  const newsForm = document.getElementById('newsletter-form');
  if (newsForm) {
    newsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = newsForm.querySelector('input[name="email"]').value.trim();
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        window.tcToast(data.message, 'success');
        newsForm.reset();
      } else {
        window.tcToast(data.error || 'Could not subscribe.', 'error');
      }
    });
  }

  // ---------- Contact & GDPR Forms ----------
  const bindInquiryForm = (formId, statusId) => {
    const form = document.getElementById(formId);
    const statusEl = document.getElementById(statusId);
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(form).entries());
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        window.tcToast(data.message, 'success');
        if (statusEl) {
          statusEl.textContent = data.message;
          statusEl.classList.remove('hidden');
        }
        form.reset();
      } else {
        window.tcToast(data.error || 'Submission failed.', 'error');
      }
    });
  };
  bindInquiryForm('contact-form', 'contact-status');
  bindInquiryForm('gdpr-form', 'gdpr-status');

  // ---------- GDPR Cookie Consent Manager ----------
  const CONSENT_KEY = 'tc_cookie_consent';
  const banner = document.getElementById('cookie-banner');
  const modal = document.getElementById('cookie-modal');

  const persistConsent = async (prefs) => {
    let consentId = 'tc-' + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
    try {
      const existing = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
      if (existing?.consent_id) consentId = existing.consent_id;
    } catch {}

    const record = {
      consent_id: consentId,
      essential: true,
      analytics: Boolean(prefs.analytics),
      marketing: Boolean(prefs.marketing),
      preferences: Boolean(prefs.preferences),
      saved_at: new Date().toISOString(),
    };
    localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
    document.cookie = `tc_consent=${encodeURIComponent(JSON.stringify({ a: record.analytics ? 1 : 0, m: record.marketing ? 1 : 0, p: record.preferences ? 1 : 0 }))}; path=/; max-age=31536000; SameSite=Lax`;

    banner?.classList.add('hidden');
    modal?.classList.add('hidden');

    fetch('/api/consent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    }).catch(() => {});

    window.tcToast('Cookie preferences saved.', 'success');
  };

  const openModal = () => {
    if (!modal) return;
    try {
      const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) || '{}');
      document.getElementById('consent-analytics').checked = Boolean(saved.analytics);
      document.getElementById('consent-marketing').checked = Boolean(saved.marketing);
      document.getElementById('consent-preferences').checked = Boolean(saved.preferences);
    } catch {}
    modal.classList.remove('hidden');
  };

  if (banner && !localStorage.getItem(CONSENT_KEY)) {
    setTimeout(() => banner.classList.remove('hidden'), 900);
  }

  document.getElementById('cookie-accept-all')?.addEventListener('click', () =>
    persistConsent({ analytics: true, marketing: true, preferences: true })
  );
  document.getElementById('cookie-modal-accept-all')?.addEventListener('click', () =>
    persistConsent({ analytics: true, marketing: true, preferences: true })
  );
  document.getElementById('cookie-reject-optional')?.addEventListener('click', () =>
    persistConsent({ analytics: false, marketing: false, preferences: false })
  );
  document.getElementById('cookie-customize-btn')?.addEventListener('click', openModal);
  document.getElementById('open-cookie-settings')?.addEventListener('click', openModal);
  document.getElementById('cookie-modal-close')?.addEventListener('click', () => modal?.classList.add('hidden'));
  modal?.querySelector('.cookie-modal-backdrop')?.addEventListener('click', () => modal?.classList.add('hidden'));
  document.getElementById('cookie-save-prefs')?.addEventListener('click', () =>
    persistConsent({
      analytics: document.getElementById('consent-analytics')?.checked,
      marketing: document.getElementById('consent-marketing')?.checked,
      preferences: document.getElementById('consent-preferences')?.checked,
    })
  );
})();
