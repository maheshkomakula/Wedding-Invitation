/* ==========================================================================
   TRADITIONAL INDIAN WEDDING INVITATION — CONFIGURATION & INTERACTIVITY
   ==========================================================================
   Edit ONLY the WEDDING_CONFIG object below to customize the entire website.
   All sections, countdown, maps, events, gallery, and WhatsApp sharing
   update automatically from this single configuration.
   ========================================================================== */

const WEDDING_CONFIG = {
  // 1. Couple & Parents Details
  brideName: 'Vyshnavi',
  groomName: 'Sridhar Swamy',
  brideParents: "[Bride's Mother Name] & [Bride's Father Name]",
  groomParents: "[Groom's Mother Name] & [Groom's Father Name]",

  // 2. Wedding Date & Muhurtham Details
  weddingDateDisplay: '[Wedding Date]',
  weddingDay: '[Wedding Day]',
  muhurthamTime: '[Muhurtham Time]',

  // ISO-8601 date & time used by the live countdown timer (YYYY-MM-DDTHH:MM:SS+05:30).
  // Replace this placeholder with your actual wedding date and Muhurtham time.
  countdownTargetISO: '2027-02-14T10:30:00+05:30',

  // 3. Wedding Venue & Google Maps Details
  venueName: '[Wedding Venue Name]',
  venueAddress: '[Street Address / Landmark]',
  venueCityState: '[City, State]',
  // Enter your exact venue name & address, or "latitude,longitude" for Google Maps:
  googleMapsQuery: '[Wedding Venue Name, City, State]',
  // Optional: paste a direct Google Maps share link (leave "" to auto-build from googleMapsQuery):
  googleMapsUrl: '',

  // 4. Deployed Website URL (used in WhatsApp sharing)
  // Replace with your live Netlify URL (e.g. "https://your-wedding.netlify.app"),
  // or leave "" to automatically use the current page URL once deployed.
  websiteUrl: '[Website URL]',

  // 5. Family Messages
  blessingsShort:
    'With warm regards, blessings, and boundless joy from both families.',
  familyInvitationMessage:
    '"May the sacred bond of marriage bring endless joy, harmony, and prosperity to both families. We warmly await your gracious presence to shower your love and blessings upon the couple."',

  // 6. Wedding Events
  // Set enabled: false (or leave date, time, and venue empty "") to hide any event
  // you are not hosting. Only events with details are displayed.
  events: [
    {
      id: 'haldi',
      name: 'Haldi Ceremony',
      tag: 'Auspicious Ritual',
      enabled: true,
      date: '[Haldi Date]',
      time: '[Haldi Time]',
      venue: '[Haldi Venue]',
      icon: 'haldi'
    },
    {
      id: 'wedding',
      name: 'Wedding Ceremony',
      tag: 'Sacred Muhurtham',
      enabled: true,
      date: '[Wedding Date]',
      time: '[Muhurtham Time]',
      venue: '[Wedding Venue Name]',
      icon: 'wedding'
    },
    {
      id: 'reception',
      name: 'Reception',
      tag: 'Grand Celebration',
      enabled: true,
      date: '[Reception Date]',
      time: '[Reception Time]',
      venue: '[Reception Venue]',
      icon: 'reception'
    }
  ],

  // 7. Photo Gallery
  // Add, remove, or replace photos inside assets/photos/ and update this list.
  gallery: [
    {
      src: 'assets/photos/couple-1.jpg',
      alt: 'Traditional Indian bride and groom beneath a floral mandap',
      category: 'Couple Portrait',
      caption: 'Under the Sacred Mandap'
    },
    {
      src: 'assets/photos/couple-2.jpg',
      alt: 'Indian couple walking together in a heritage palace courtyard',
      category: 'Pre-Wedding',
      caption: 'A Walk Together Forever'
    },
    {
      src: 'assets/photos/engagement.jpg',
      alt: 'Traditional brass engagement thal with marigold petals, kumkum, and gold rings',
      category: 'Engagement',
      caption: 'The Ring & Blessing Ceremony'
    },
    {
      src: 'assets/photos/hero-image.jpg',
      alt: 'Deep maroon and gold silk wedding backdrop with marigolds and glowing diyas',
      category: 'Traditional Decor',
      caption: 'Marigolds, Silk & Warm Diyas'
    },
    {
      src: 'assets/photos/family.jpg',
      alt: 'Joyful family celebration in a sunlit courtyard decorated with marigold garlands',
      category: 'Family Moments',
      caption: 'Warmth of Family & Blessings'
    },
    {
      src: 'assets/photos/venue.jpg',
      alt: 'Twilight view of a heritage wedding courtyard with fairy lights and mandap',
      category: 'Memorable Moments',
      caption: 'An Evening of Celebration'
    }
  ]
};

/* ==========================================================================
   ICON LIBRARY FOR WEDDING EVENTS (COPYRIGHT-FREE INLINE SVG)
   ========================================================================== */
const EVENT_ICONS = {
  haldi: `
    <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <path d="M8 18h20c0 6.5-4.5 11-10 11S8 24.5 8 18Z" fill="rgba(201,164,92,0.22)"/>
      <path d="M12 18c0-3 2.7-5 6-5s6 2 6 5" stroke-linecap="round"/>
      <path d="M18 7v3M12 9l1.5 2.5M24 9l-1.5 2.5" stroke-linecap="round"/>
    </svg>
  `,
  mehendi: `
    <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <path d="M18 6c-5 5-8 10-8 15a8 8 0 0 0 16 0c0-5-3-10-8-15Z" fill="rgba(201,164,92,0.22)"/>
      <path d="M18 11v16M18 17l-4-3M18 21l4-3" stroke-linecap="round"/>
    </svg>
  `,
  sangeet: `
    <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <path d="M14 25V10l13-3v15" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="11" cy="25" r="3.2" fill="rgba(201,164,92,0.28)"/>
      <circle cx="24" cy="22" r="3.2" fill="rgba(201,164,92,0.28)"/>
    </svg>
  `,
  wedding: `
    <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <path d="M18 6c-2.8 4.2-2.8 8.4 0 12 2.8-3.6 2.8-7.8 0-12Z" fill="rgba(201,164,92,0.32)"/>
      <path d="M18 18c-5-2-8.5-5.5-10-10 4.5 1.2 8 4.8 10 10Z"/>
      <path d="M18 18c5-2 8.5-5.5 10-10-4.5 1.2-8 4.8-10 10Z"/>
      <path d="M10 22h16l-2 7H12l-2-7Z" fill="rgba(201,164,92,0.18)" stroke-linejoin="round"/>
    </svg>
  `,
  reception: `
    <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
      <path d="M18 7l2.6 5.4 6 .8-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.3-4.2 6-.8L18 7Z" fill="rgba(201,164,92,0.25)" stroke-linejoin="round"/>
      <path d="M9 28h18" stroke-linecap="round"/>
    </svg>
  `
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyWeddingConfig();
  initCountdown();
  renderEvents();
  initVenueAndMaps();
  renderGalleryAndLightbox();
  initWhatsAppShare();
  const musicController = initMusicPlayer();
  initEnvelopeOpening(musicController);
  initHeroLetterExtraction();
  initCurtainUnfold();
  initNavigation();
  initScrollReveal();
});

/* ==========================================================================
   0. ANIMATED WEDDING ENVELOPE OPENING
   ========================================================================== */
function launchPetalShower(container) {
  if (!container) return;
  const palette = ['#F2AE00', '#F25C05', '#8B2635', '#FFF8EC', '#E6CB8B'];
  const petalCount = 26;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < petalCount; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'wedding-petal';
    const angleSpread = (Math.random() - 0.5) * 280;
    const dropY = 120 + Math.random() * 240;
    const startOffset = (Math.random() - 0.5) * 18;

    petal.style.setProperty('--petal-x', `${50 + startOffset}%`);
    petal.style.setProperty('--petal-y', `${46 + (Math.random() - 0.5) * 8}%`);
    petal.style.setProperty('--petal-dx', `${angleSpread.toFixed(0)}px`);
    petal.style.setProperty('--petal-dy', `${(i % 3 === 0 ? -dropY * 0.55 : dropY).toFixed(0)}px`);
    petal.style.setProperty('--petal-rot', `${Math.round((Math.random() - 0.5) * 520)}deg`);
    petal.style.setProperty('--petal-size', `${(9 + Math.random() * 7).toFixed(1)}px`);
    petal.style.setProperty('--petal-dur', `${(1.35 + Math.random() * 0.75).toFixed(2)}s`);
    petal.style.setProperty('--petal-delay', `${(Math.random() * 0.25).toFixed(2)}s`);
    petal.style.setProperty('--petal-color', palette[i % palette.length]);
    fragment.appendChild(petal);
  }

  container.textContent = '';
  container.appendChild(fragment);
}

function initEnvelopeOpening(musicController) {
  const overlay = document.getElementById('envelope-overlay');
  const openBtn = document.getElementById('envelope-open-btn');
  const petalLayer = document.getElementById('envelope-petal-layer');

  if (!overlay || !openBtn) {
    document.body.classList.add('hero-revealed');
    return;
  }

  let opened = false;
  document.body.classList.add('envelope-locked');
  overlay.setAttribute('tabindex', '-1');
  overlay.focus({ preventScroll: true });

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function finishOpening() {
    overlay.hidden = true;
    document.body.classList.remove('envelope-locked');
    document.body.classList.add('hero-revealed');
    if (petalLayer) petalLayer.textContent = '';
    const heroBtn = document.getElementById('open-invitation-btn');
    if (heroBtn && typeof heroBtn.focus === 'function') {
      heroBtn.focus({ preventScroll: true });
    }
  }

  openBtn.addEventListener('click', () => {
    if (opened) return;
    opened = true;

    // Start wedding song directly from the user's envelope-open tap/click
    if (musicController && typeof musicController.start === 'function') {
      musicController.start();
    }

    if (prefersReducedMotion) {
      finishOpening();
      return;
    }

    overlay.classList.add('is-opening');
    launchPetalShower(petalLayer);

    window.setTimeout(() => {
      overlay.classList.add('is-opened');
      document.body.classList.add('hero-revealed');
    }, 1150);

    window.setTimeout(() => {
      finishOpening();
    }, 1850);
  });
}

/* ==========================================================================
   0A. EXTRACT V & S FROM COUPLE NAMES TO FORM MONOGRAM LOGO
   ========================================================================== */
function initHeroLetterExtraction() {
  const namesHeading = document.querySelector('.hero-names');
  const monogramDivider = document.querySelector('.hero-monogram-divider');
  const monogramSlot = document.querySelector('.hero-monogram-slot');
  if (!namesHeading || !monogramDivider || !monogramSlot) return;

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let extracted = false;
  let fallbackTimer = null;

  function triggerExtraction() {
    if (extracted) return;
    extracted = true;
    if (fallbackTimer) {
      window.clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }

    const initV = namesHeading.querySelector('.init-v');
    const initS = namesHeading.querySelector('.init-s');

    if (initV && initS) {
      const slotRect = monogramSlot.getBoundingClientRect();
      const vRect = initV.getBoundingClientRect();
      const sRect = initS.getBoundingClientRect();

      if (slotRect.width > 0 && vRect.width > 0 && sRect.width > 0) {
        const slotCx = slotRect.left + slotRect.width / 2;
        const slotCy = slotRect.top + slotRect.height / 2;
        const dxV = (vRect.left + vRect.width / 2) - slotCx;
        const dyV = (vRect.top + vRect.height / 2) - slotCy;
        const dxS = (sRect.left + sRect.width / 2) - slotCx;
        const dyS = (sRect.top + sRect.height / 2) - slotCy;

        monogramDivider.style.setProperty('--extract-vx', `${dxV.toFixed(1)}px`);
        monogramDivider.style.setProperty('--extract-vy', `${dyV.toFixed(1)}px`);
        monogramDivider.style.setProperty('--extract-sx', `${dxS.toFixed(1)}px`);
        monogramDivider.style.setProperty('--extract-sy', `${dyS.toFixed(1)}px`);
      }
    }

    document.body.classList.add('is-logo-forming');
  }

  if (prefersReducedMotion) {
    document.body.classList.add('is-logo-forming');
    return;
  }

  namesHeading.addEventListener('animationend', (event) => {
    if (event.animationName === 'heroNameExpand') {
      triggerExtraction();
    }
  });

  function armFallbackIfRevealed() {
    if (extracted || fallbackTimer) return;
    if (
      document.body.classList.contains('hero-revealed') ||
      !document.body.classList.contains('envelope-locked')
    ) {
      fallbackTimer = window.setTimeout(triggerExtraction, 3850);
    }
  }

  if ('MutationObserver' in window) {
    const observer = new MutationObserver(() => {
      armFallbackIfRevealed();
      if (extracted) observer.disconnect();
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  armFallbackIfRevealed();
}

/* ==========================================================================
   0B. SILK CURTAINS UNVEIL & POST-UNFOLD PETAL RAIN
   ========================================================================== */
function launchCurtainPetalRain(container) {
  if (!container) return;
  const palette = ['#F2AE00', '#F25C05', '#8B2635', '#FFF8EC', '#E6CB8B'];
  const petalCount = 34;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < petalCount; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'curtain-petal';
    const xPos = 3 + ((i * 29 + Math.random() * 11) % 94);
    const drift = (Math.random() - 0.5) * 140;

    petal.style.setProperty('--rain-x', `${xPos.toFixed(1)}%`);
    petal.style.setProperty('--rain-drift', `${drift.toFixed(0)}px`);
    petal.style.setProperty('--rain-rot', `${Math.round((Math.random() - 0.5) * 640)}deg`);
    petal.style.setProperty('--rain-size', `${(10 + Math.random() * 7).toFixed(1)}px`);
    petal.style.setProperty('--rain-dur', `${(2.4 + Math.random() * 1.25).toFixed(2)}s`);
    petal.style.setProperty('--rain-delay', `${(Math.random() * 0.65).toFixed(2)}s`);
    petal.style.setProperty('--rain-color', palette[i % palette.length]);
    fragment.appendChild(petal);
  }

  container.textContent = '';
  container.appendChild(fragment);
}

function initCurtainUnfold() {
  const unfoldWrap = document.getElementById('invitation-unfold-wrap');
  const openBtn = document.getElementById('open-invitation-btn');
  const curtainStage = document.getElementById('curtain-stage');
  const petalLayer = document.getElementById('curtain-petal-layer');

  if (!unfoldWrap || !openBtn) return;

  let unfolded = false;
  let isAnimating = false;
  document.body.classList.add('invitation-locked');

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealImmediately(targetSelector) {
    unfolded = true;
    unfoldWrap.hidden = false;
    document.body.classList.remove('invitation-locked');
    const targetEl = document.querySelector(targetSelector || '#invitation');
    if (targetEl && typeof targetEl.scrollIntoView === 'function') {
      targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function triggerCurtainUnfold(targetSelector) {
    if (unfolded) {
      revealImmediately(targetSelector);
      return;
    }
    if (isAnimating) return;

    if (prefersReducedMotion || !curtainStage) {
      revealImmediately(targetSelector);
      return;
    }

    isAnimating = true;
    curtainStage.hidden = false;
    curtainStage.classList.remove('is-parting', 'is-active');

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        curtainStage.classList.add('is-active');
      });
    });

    // Step 1 (while closed curtains cover screen): unfold DOM & position at target
    window.setTimeout(() => {
      unfoldWrap.hidden = false;
      document.body.classList.remove('invitation-locked');
      unfoldWrap.classList.add('is-unfolding');

      const targetEl = document.querySelector(targetSelector || '#invitation');
      if (targetEl && typeof targetEl.scrollIntoView === 'function') {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }, 340);

    // Step 2: Curtains part slowly left & right to unfold the invitation
    window.setTimeout(() => {
      curtainStage.classList.add('is-parting');
    }, 450);

    // Step 3: AFTER curtains finish unfolding, shower falling petals
    window.setTimeout(() => {
      launchCurtainPetalRain(petalLayer);
    }, 2500);

    // Step 4: Clean up curtain overlay
    window.setTimeout(() => {
      curtainStage.hidden = true;
      curtainStage.classList.remove('is-active', 'is-parting');
      unfolded = true;
      isAnimating = false;
    }, 2850);

    // Clear finished petals gently after rain finishes
    window.setTimeout(() => {
      if (petalLayer) petalLayer.textContent = '';
    }, 6800);
  }

  openBtn.addEventListener('click', (event) => {
    event.preventDefault();
    triggerCurtainUnfold('#invitation');
  });

  // Ensure clicking any locked section link in the header also unfolds curtains cleanly
  document.querySelectorAll('.nav-link[href^="#"]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href === '#home') return;
    link.addEventListener('click', (event) => {
      if (!unfolded) {
        event.preventDefault();
        triggerCurtainUnfold(href);
      }
    });
  });

  // Unlock if the page opens directly to a deep-link hash inside the invitation
  const initialHash = window.location.hash;
  if (initialHash && initialHash !== '#home' && document.querySelector(initialHash)) {
    revealImmediately(initialHash);
  }
}

/* ==========================================================================
   1. POPULATE TEXT & META FROM WEDDING_CONFIG
   ========================================================================== */
function applyWeddingConfig() {
  const coupleNames = `${WEDDING_CONFIG.brideName} & ${WEDDING_CONFIG.groomName}`;

  const valueMap = {
    brideName: WEDDING_CONFIG.brideName,
    groomName: WEDDING_CONFIG.groomName,
    coupleNames,
    coupleNamesShort: coupleNames,
    brideParents: WEDDING_CONFIG.brideParents,
    groomParents: WEDDING_CONFIG.groomParents,
    weddingDateDisplay: WEDDING_CONFIG.weddingDateDisplay,
    weddingDay: WEDDING_CONFIG.weddingDay,
    muhurthamTime: WEDDING_CONFIG.muhurthamTime,
    venueName: WEDDING_CONFIG.venueName,
    venueAddress: WEDDING_CONFIG.venueAddress,
    venueCityState: WEDDING_CONFIG.venueCityState,
    blessingsShort: WEDDING_CONFIG.blessingsShort,
    familyInvitationMessage: WEDDING_CONFIG.familyInvitationMessage
  };

  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config');
    if (!key || !Object.prototype.hasOwnProperty.call(valueMap, key)) return;
    const val = String(valueMap[key]);
    if (el.classList.contains('hero-split-name') && val.length > 0) {
      const initSpan = document.createElement('span');
      initSpan.className = key === 'brideName' ? 'name-init init-v' : 'name-init init-s';
      initSpan.textContent = val.charAt(0);
      const restSpan = document.createElement('span');
      restSpan.className = 'name-rest';
      restSpan.textContent = val.slice(1);
      el.replaceChildren(initSpan, restSpan);
    } else {
      el.textContent = val;
    }
  });

  // Update Document Title & Open Graph Metadata
  const pageTitle = `Wedding Invitation | ${coupleNames}`;
  const pageDesc = `Together with our families, we joyfully invite you to celebrate the wedding of ${WEDDING_CONFIG.brideName} and ${WEDDING_CONFIG.groomName} on ${WEDDING_CONFIG.weddingDateDisplay}.`;

  document.title = pageTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', pageDesc);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', pageTitle);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', pageDesc);
}

/* ==========================================================================
   2. REAL-TIME WEDDING COUNTDOWN TIMER
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const statusEl = document.getElementById('countdown-status');
  const captionEl = document.getElementById('countdown-caption');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const targetStr = (WEDDING_CONFIG.countdownTargetISO || '').trim();
  const targetDate = targetStr ? new Date(targetStr) : null;
  const isValidDate = targetDate instanceof Date && !Number.isNaN(targetDate.getTime());

  const pad = (num) => String(Math.max(0, Math.floor(num))).padStart(2, '0');

  function setCardValues(d, h, m, s) {
    daysEl.textContent = pad(d);
    hoursEl.textContent = pad(h);
    minutesEl.textContent = pad(m);
    secondsEl.textContent = pad(s);
  }

  function isSameCalendarDay(a, b) {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  if (!isValidDate) {
    setCardValues(0, 0, 0, 0);
    if (captionEl) {
      captionEl.textContent =
        'Update countdownTargetISO in script.js with your wedding date and time.';
    }
    return;
  }

  if (captionEl) {
    captionEl.textContent = `${WEDDING_CONFIG.weddingDateDisplay} • ${WEDDING_CONFIG.muhurthamTime}`;
  }

  let intervalId = null;

  function updateTimer() {
    const now = new Date();
    const diffMs = targetDate.getTime() - now.getTime();

    if (diffMs > 0) {
      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setCardValues(days, hours, minutes, seconds);
      if (statusEl) {
        statusEl.hidden = true;
        statusEl.textContent = '';
      }
      return;
    }

    // Target time has arrived or passed
    setCardValues(0, 0, 0, 0);

    if (statusEl) {
      statusEl.hidden = false;
      if (isSameCalendarDay(now, targetDate)) {
        statusEl.textContent = 'Today is our special day!';
      } else {
        statusEl.textContent = 'Thank you for celebrating with us!';
        if (intervalId !== null) {
          clearInterval(intervalId);
          intervalId = null;
        }
      }
    }
  }

  updateTimer();
  intervalId = window.setInterval(updateTimer, 1000);
}

/* ==========================================================================
   3. WEDDING EVENTS RENDERING (ONLY DISPLAYS CONFIGURED EVENTS)
   ========================================================================== */
function renderEvents() {
  const eventsSection = document.getElementById('events');
  const eventsGrid = document.getElementById('events-grid');
  const navEventsItem = document.getElementById('nav-item-events');

  if (!eventsSection || !eventsGrid) return;

  const activeEvents = (WEDDING_CONFIG.events || []).filter((evt) => {
    if (!evt || evt.enabled === false) return false;
    const hasDetails =
      (evt.date && evt.date.trim() !== '') ||
      (evt.time && evt.time.trim() !== '') ||
      (evt.venue && evt.venue.trim() !== '');
    return Boolean(hasDetails);
  });

  if (activeEvents.length === 0) {
    eventsSection.hidden = true;
    if (navEventsItem) navEventsItem.hidden = true;
    return;
  }

  eventsSection.hidden = false;
  if (navEventsItem) navEventsItem.hidden = false;

  const fragment = document.createDocumentFragment();

  activeEvents.forEach((evt) => {
    const card = document.createElement('article');
    card.className = evt.id === 'wedding' ? 'event-card event-card-featured reveal' : 'event-card reveal';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'event-icon-wrap';
    iconWrap.innerHTML = EVENT_ICONS[evt.icon] || EVENT_ICONS.wedding;

    const title = document.createElement('h3');
    title.className = 'event-title';
    title.textContent = evt.name;

    const list = document.createElement('ul');
    list.className = 'event-details';

    const rows = [
      { label: 'Date', value: evt.date },
      { label: 'Time', value: evt.time },
      { label: 'Venue', value: evt.venue }
    ];

    rows.forEach((row) => {
      if (!row.value || row.value.trim() === '') return;
      const li = document.createElement('li');
      li.className = 'event-detail-row';

      const labelSpan = document.createElement('span');
      labelSpan.className = 'event-detail-label';
      labelSpan.textContent = row.label;

      const valueSpan = document.createElement('span');
      valueSpan.textContent = row.value;

      li.append(labelSpan, valueSpan);
      list.appendChild(li);
    });

    if (evt.tag && evt.tag.trim() !== '') {
      const tagBadge = document.createElement('span');
      tagBadge.className = 'event-tag';
      tagBadge.textContent = evt.tag;
      card.append(iconWrap, tagBadge, title, list);
    } else {
      card.append(iconWrap, title, list);
    }
    fragment.appendChild(card);
  });

  eventsGrid.replaceChildren(fragment);
}

/* ==========================================================================
   4. VENUE & GOOGLE MAPS INTEGRATION
   ========================================================================== */
function initVenueAndMaps() {
  const directionsBtn = document.getElementById('get-directions-btn');

  const rawQuery = (WEDDING_CONFIG.googleMapsQuery || '').trim();
  const fallbackQuery = `${WEDDING_CONFIG.venueName}, ${WEDDING_CONFIG.venueAddress}, ${WEDDING_CONFIG.venueCityState}`;
  const queryText = rawQuery || fallbackQuery;

  // Strip square brackets when checking if placeholder is still unedited
  const isPlaceholderQuery = /^\[.*\]$/.test(queryText);
  const cleanSearchQuery = isPlaceholderQuery ? 'India' : queryText;

  const explicitUrl = (WEDDING_CONFIG.googleMapsUrl || '').trim();
  const mapsDirectionsUrl =
    explicitUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cleanSearchQuery)}`;

  if (directionsBtn) {
    directionsBtn.href = mapsDirectionsUrl;
  }
}

/* ==========================================================================
   5. PHOTO GALLERY & ACCESSIBLE LIGHTBOX
   ========================================================================== */
function renderGalleryAndLightbox() {
  const grid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!grid) return;

  const photos = WEDDING_CONFIG.gallery || [];
  let currentIndex = 0;
  let lastTriggerEl = null;

  const fragment = document.createDocumentFragment();

  photos.forEach((photo, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-trigger';
    button.setAttribute('aria-label', `View photo: ${photo.caption || photo.alt}`);

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.alt || photo.caption || 'Wedding photograph';
    img.className = 'gallery-img';
    img.loading = 'lazy';

    const overlay = document.createElement('div');
    overlay.className = 'gallery-overlay';

    if (photo.category) {
      const cat = document.createElement('span');
      cat.className = 'gallery-category';
      cat.textContent = photo.category;
      overlay.appendChild(cat);
    }

    if (photo.caption) {
      const cap = document.createElement('span');
      cap.className = 'gallery-caption';
      cap.textContent = photo.caption;
      overlay.appendChild(cap);
    }

    button.append(img, overlay);
    button.addEventListener('click', () => openLightbox(index, button));
    item.appendChild(button);
    fragment.appendChild(item);
  });

  grid.replaceChildren(fragment);

  if (!lightbox || !lightboxImage || !lightboxCaption) return;

  function showPhoto(index) {
    if (photos.length === 0) return;
    currentIndex = (index + photos.length) % photos.length;
    const item = photos[currentIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt || item.caption || 'Wedding photograph';
    lightboxCaption.textContent = item.caption || '';
  }

  function openLightbox(index, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    showPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lightboxImage.removeAttribute('src');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => showPhoto(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showPhoto(currentIndex + 1));

  let touchStartX = 0;
  lightbox.addEventListener(
    'touchstart',
    (event) => {
      if (event.changedTouches && event.changedTouches.length > 0) {
        touchStartX = event.changedTouches[0].clientX;
      }
    },
    { passive: true }
  );

  lightbox.addEventListener(
    'touchend',
    (event) => {
      if (lightbox.hidden || !event.changedTouches || event.changedTouches.length === 0) {
        return;
      }
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 45) {
        showPhoto(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    },
    { passive: true }
  );

  const focusableControls = [closeBtn, prevBtn, nextBtn].filter(Boolean);

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      showPhoto(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      showPhoto(currentIndex + 1);
    } else if (event.key === 'Tab' && focusableControls.length > 0) {
      const currentIdx = focusableControls.indexOf(document.activeElement);
      if (event.shiftKey) {
        if (currentIdx <= 0) {
          event.preventDefault();
          focusableControls[focusableControls.length - 1].focus();
        }
      } else if (currentIdx === focusableControls.length - 1 || currentIdx === -1) {
        event.preventDefault();
        focusableControls[0].focus();
      }
    }
  });
}

/* ==========================================================================
   6. WHATSAPP INVITATION SHARING
   ========================================================================== */
function initWhatsAppShare() {
  const shareBtn = document.getElementById('whatsapp-share-btn');
  if (!shareBtn) return;

  const configuredUrl = (WEDDING_CONFIG.websiteUrl || '').trim();
  const isPlaceholderUrl = /^\[.*\]$/.test(configuredUrl);
  const isPublicHosted =
    window.location.protocol.startsWith('http') &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1';

  const shareUrl =
    configuredUrl && !isPlaceholderUrl
      ? configuredUrl
      : isPublicHosted
        ? window.location.origin + window.location.pathname
        : configuredUrl || window.location.href;

  const message = `We warmly invite you to celebrate the wedding of ${WEDDING_CONFIG.brideName} and ${WEDDING_CONFIG.groomName} on ${WEDDING_CONFIG.weddingDateDisplay}. Please visit our wedding invitation website for venue details and photographs: ${shareUrl}`;

  shareBtn.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
}

/* ==========================================================================
   7. BACKGROUND MUSIC CONTROL (AUTO-PLAYS ON OPEN; PAUSE BUTTON STOPS IT)
   ========================================================================== */
function initMusicPlayer() {
  const audio = document.getElementById('bg-music');
  const toggleBtn = document.getElementById('music-toggle-btn');
  const labelEl = document.getElementById('music-fab-label');

  if (!audio || !toggleBtn || !labelEl) return;

  let isPlaying = !audio.paused;
  let manuallyPaused = false;
  const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];

  function setButtonState(playing) {
    isPlaying = playing;
    toggleBtn.classList.toggle('is-playing', playing);
    toggleBtn.setAttribute('aria-pressed', String(playing));
    toggleBtn.setAttribute(
      'aria-label',
      playing ? 'Pause wedding background music' : 'Play wedding background music'
    );
    labelEl.textContent = playing ? 'Pause Music' : 'Play Music';
  }

  function removeUnlockListeners() {
    unlockEvents.forEach((evt) => {
      document.removeEventListener(evt, handleFirstInteraction, true);
    });
  }

  function startPlayback() {
    if (manuallyPaused) return;
    if (!audio.paused) {
      setButtonState(true);
      removeUnlockListeners();
      return;
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (manuallyPaused) {
            audio.pause();
            setButtonState(false);
            return;
          }
          setButtonState(true);
          removeUnlockListeners();
        })
        .catch(() => {
          setButtonState(false);
        });
    } else {
      setButtonState(true);
      removeUnlockListeners();
    }
  }

  function handleFirstInteraction(event) {
    if (manuallyPaused) return;
    if (toggleBtn.contains(event.target)) return;
    startPlayback();
  }

  toggleBtn.addEventListener('click', () => {
    if (!audio.paused || isPlaying) {
      manuallyPaused = true;
      removeUnlockListeners();
      audio.pause();
      setButtonState(false);
      return;
    }

    manuallyPaused = false;
    startPlayback();
  });

  audio.addEventListener('play', () => {
    if (manuallyPaused) {
      audio.pause();
      setButtonState(false);
      return;
    }
    setButtonState(true);
    removeUnlockListeners();
  });

  audio.addEventListener('pause', () => {
    if (!audio.ended) setButtonState(false);
  });

  audio.addEventListener('ended', () => {
    if (!audio.loop) setButtonState(false);
  });

  audio.addEventListener(
    'canplay',
    () => {
      if (!manuallyPaused && audio.paused) {
        startPlayback();
      }
    },
    { once: true }
  );

  // Start immediately on open; if blocked by browser autoplay policy,
  // automatically start on the visitor's first tap/click anywhere on the page.
  setButtonState(!audio.paused);
  if (audio.paused) {
    unlockEvents.forEach((evt) => {
      document.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true });
    });
    startPlayback();
  }

  return {
    start: () => {
      manuallyPaused = false;
      startPlayback();
    }
  };
}

/* ==========================================================================
   8. NAVIGATION MENU & ACTIVE SECTION HIGHLIGHTING
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(open) {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.classList.contains('open')) return;
      if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  // Header scroll styling
  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  // Active navigation link highlighting
  const sections = ['home', 'invitation', 'events', 'venue', 'gallery', 'family']
    .map((id) => document.getElementById(id))
    .filter((section) => section && !section.hidden);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.getAttribute('data-section') === activeId;
            link.classList.toggle('active', matches);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ==========================================================================
   9. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length === 0) return;

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.05,
      rootMargin: '0px 0px -10px 0px'
    }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}
