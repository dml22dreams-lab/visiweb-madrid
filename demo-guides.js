/* VisiWeb Madrid · textos indicativos exclusivos de demo.html
   Se inyectan en el iframe de panel/preview/ sin modificar esa carpeta. */
(function () {
  'use strict';

  var FORCE_PLAN = 'gastro-premium';
  var PLAN_CLASSES = ['plan-basico', 'plan-basico-plus', 'plan-gastro-premium', 'plan-digitalizacion-total'];

  var COPY = {
    es: {
      salesBannerDetail: 'Así quedaría tu local. Esta demo es interactiva.',
      reviewsDemo: 'Reseñas de demostración',
      gbpDemo: 'Vista previa',
      gbpSubtitle: 'Vista previa de ejemplo. El teléfono, la dirección y las opiniones son ficticios.',
      mapSearchHint: 'En la web del local, este mapa abre la ruta.',
      bookDemoNote: 'Vista previa. El mensaje solo sale si abres WhatsApp.',
      reserveCallHint: 'En esta demo el número es de ejemplo.',
      demoCallNote: 'Número de ejemplo. En la web del local, este botón llama de verdad.',
      demoRouteNote: 'Dirección de ejemplo. En la web del local, esto abre la ruta.',
      demoSaveNote: 'Vista previa. En la ficha real, esto guarda el local en Google.',
      demoNotice: 'Maqueta de ejemplo de VisiWeb Madrid. El negocio, los precios, los horarios y las reseñas son ficticios.',
      demoCreditLead: 'Web demo desarrollada por',
      demoRibbon: 'Web de demostración'
    },
    en: {
      salesBannerDetail: 'This is how your place would look. This demo is interactive.',
      reviewsDemo: 'Sample reviews',
      gbpDemo: 'Preview',
      gbpSubtitle: 'Sample preview. The phone, address and reviews are fictional.',
      mapSearchHint: 'On the real site, this map opens the route.',
      bookDemoNote: 'Preview. The message only leaves if you open WhatsApp.',
      reserveCallHint: 'The number in this demo is a sample.',
      demoCallNote: 'Sample number. On the real site, this button places the call.',
      demoRouteNote: 'Sample address. On the real site, this opens the route.',
      demoSaveNote: 'Preview. On the real listing, this saves the place in Google.',
      demoNotice: 'Sample website by VisiWeb Madrid. The business, prices, opening hours and reviews are fictional.',
      demoCreditLead: 'Demo website built by',
      demoRibbon: 'Demo website'
    },
    fr: {
      salesBannerDetail: 'Voici à quoi ressemblerait votre établissement. Cette démo est interactive.',
      reviewsDemo: 'Avis de démonstration',
      gbpDemo: 'Aperçu',
      gbpSubtitle: 'Aperçu d’exemple. Le téléphone, l’adresse et les avis sont fictifs.',
      mapSearchHint: 'Sur le site du restaurant, cette carte ouvre l’itinéraire.',
      bookDemoNote: 'Aperçu. Le message ne part que si vous ouvrez WhatsApp.',
      reserveCallHint: 'Dans cette démo, le numéro est un exemple.',
      demoCallNote: 'Numéro d’exemple. Sur le site du restaurant, ce bouton passe vraiment l’appel.',
      demoRouteNote: 'Adresse d’exemple. Sur le site du restaurant, cela ouvre l’itinéraire.',
      demoSaveNote: 'Aperçu. Sur la fiche réelle, cela enregistre le lieu dans Google.',
      demoNotice: 'Maquette d’exemple de VisiWeb Madrid. Le commerce, les prix, les horaires et les avis sont fictifs.',
      demoCreditLead: 'Site démo développé par',
      demoRibbon: 'Site de démonstration'
    }
  };

  var PLAN_COPY = {
    basico: {
      es: {
        demoCreditPlan: '· Realizada con el Plan Básico',
        planBadge: 'Plan Básico'
      },
      en: {
        demoCreditPlan: '· Built with the Basic Plan',
        planBadge: 'Basic Plan'
      },
      fr: {
        demoCreditPlan: '· Réalisé avec le Plan Basique',
        planBadge: 'Plan Basique'
      }
    },
    'basico-plus': {
      es: {
        demoCreditPlan: '· Realizada con el Plan Básico Plus',
        planBadge: 'Plan Básico Plus'
      },
      en: {
        demoCreditPlan: '· Built with the Basic Plus Plan',
        planBadge: 'Basic Plus Plan'
      },
      fr: {
        demoCreditPlan: '· Réalisé avec le Plan Basique Plus',
        planBadge: 'Plan Basique Plus'
      }
    },
    'gastro-premium': {
      es: {
        demoCreditPlan: '· Realizada con el Plan Gastro Premium',
        planBadge: 'Plan Gastro Premium'
      },
      en: {
        demoCreditPlan: '· Built with the Gastro Premium Plan',
        planBadge: 'Gastro Premium Plan'
      },
      fr: {
        demoCreditPlan: '· Réalisé avec le Plan Gastro Premium',
        planBadge: 'Plan Gastro Premium'
      }
    },
    'digitalizacion-total': {
      es: {
        demoCreditPlan: '· Realizada con el Plan Digitalización Total',
        planBadge: 'Plan Digitalización Total'
      },
      en: {
        demoCreditPlan: '· Built with the Total Digitalization Plan',
        planBadge: 'Total Digitalization Plan'
      },
      fr: {
        demoCreditPlan: '· Réalisé avec le Plan Digitalisation Totale',
        planBadge: 'Plan Digitalisation Totale'
      }
    }
  };

  var STORE_LANG = 'visiweb-demo-lang';

  var state = {
    lang: 'es',
    mesa: false,
    frame: null,
    noteTimer: 0,
    remountTimer: 0,
    observer: null,
    langObserver: null,
    isMutating: false,
    lastPreviewSrc: '',
    onLangChange: null,
    syncingLang: false,
    applyingLang: false
  };

  function normalizeLang(value) {
    var raw = String(value || '').toLowerCase().slice(0, 2);
    if (raw === 'en' || raw === 'fr' || raw === 'es') return raw;
    return '';
  }

  function persistSharedLang(code) {
    code = normalizeLang(code);
    if (!code) return;
    try { window.sessionStorage.setItem(STORE_LANG, code); } catch (e) { /* ignore */ }
    try { window.localStorage.setItem(STORE_LANG, code); } catch (e) { /* ignore */ }
  }

  function writeFrameLangStore(win, code) {
    code = normalizeLang(code);
    if (!win || !code) return;
    try { win.localStorage.setItem(STORE_LANG, code); } catch (e) { /* ignore */ }
    try { win.sessionStorage.setItem(STORE_LANG, code); } catch (e) { /* ignore */ }
  }

  function notifyParentLang(win, doc) {
    var code = readFrameLang(doc);
    if (!code || !win || !win.parent || win.parent === win) return;
    try {
      win.parent.postMessage({
        type: 'visiweb-lang',
        lang: code,
        page: state.mesa ? 'mesa' : 'web'
      }, location.origin);
    } catch (e) { /* ignore */ }
  }

  function forceLangInDoc(doc, win, code) {
    code = normalizeLang(code);
    if (!code || !doc || !win) return false;
    if (readFrameLang(doc) === code) return true;

    writeFrameLangStore(win, code);
    persistSharedLang(code);

    var btn = doc.getElementById('btn-lang-toggle') || doc.getElementById('btn-lang');
    var menu = doc.getElementById('lang-menu');
    if (!btn) return false;

    var dropdown = btn.classList.contains('has-menu') || btn.getAttribute('aria-haspopup') === 'listbox';
    if (dropdown && menu) {
      var wasHidden = !!menu.hidden;
      if (wasHidden) {
        try { btn.click(); } catch (e) { return false; }
      }
      var option = menu.querySelector('[data-lang="' + code + '"]');
      if (option) {
        state.applyingLang = true;
        try { option.click(); } catch (e2) { /* ignore */ }
        state.applyingLang = false;
        return readFrameLang(doc) === code;
      }
      if (wasHidden && !menu.hidden) {
        try { doc.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true })); } catch (e3) { /* ignore */ }
        try { doc.dispatchEvent(new MouseEvent('click', { bubbles: true })); } catch (e4) { /* ignore */ }
      }
      return false;
    }

    /* Toggle de 2 idiomas: el ciclo es animado; el shell recarga con ?lang=. */
    return false;
  }

  function applyLangToFrame(frame, code) {
    code = normalizeLang(code);
    if (!code || !frameDocReady(frame)) return false;
    var win = frame.contentWindow;
    var doc = frame.contentDocument;
    if (readFrameLang(doc) === code) {
      persistSharedLang(code);
      return true;
    }
    installLangBridge(win, doc);
    writeFrameLangStore(win, code);
    persistSharedLang(code);
    state.applyingLang = true;
    try {
      if (doc.documentElement) doc.documentElement.lang = code;
      win.postMessage({ type: 'visiweb:set-lang', lang: code }, location.origin);
    } catch (e) { /* ignore */ }
    state.applyingLang = false;
    /* No force-click del menú de idioma: congela móvil. El preview aplica visiweb:set-lang. */
    return true;
  }

  function installLangBridge(win, doc) {
    if (!win || !doc || win.__visiwebDemoLangBridge) return;
    win.__visiwebDemoLangBridge = true;

    win.addEventListener('message', function (event) {
      if (event.origin !== location.origin) return;
      var data = event.data;
      if (!data || typeof data !== 'object' || data.type !== 'visiweb:set-lang') return;
      var code = normalizeLang(data.lang);
      if (!code || state.applyingLang) return;
      if (readFrameLang(doc) === code) {
        persistSharedLang(code);
        return;
      }
      writeFrameLangStore(win, code);
      persistSharedLang(code);
    });

    if (doc.documentElement.getAttribute('data-demo-lang-bridge') !== '1') {
      doc.documentElement.setAttribute('data-demo-lang-bridge', '1');
      doc.documentElement.addEventListener('langchange', function () {
        if (state.applyingLang || state.syncingLang) return;
        notifyParentLang(win, doc);
      });
    }
  }

  function t(key) {
    var planPack = PLAN_COPY[FORCE_PLAN] && PLAN_COPY[FORCE_PLAN][state.lang];
    if (planPack && planPack[key]) return planPack[key];
    var planEs = PLAN_COPY[FORCE_PLAN] && PLAN_COPY[FORCE_PLAN].es;
    if (planEs && planEs[key]) return planEs[key];
    return (COPY[state.lang] && COPY[state.lang][key]) || COPY.es[key] || '';
  }

  function normalizePlan(value) {
    var raw = String(value || '').toLowerCase().trim();
    if (raw === '120' || raw === 'basico' || raw === 'básico') return 'basico';
    if (raw === '220' || raw === 'basico-plus' || raw === 'básico-plus' || raw === 'basico_plus') return 'basico-plus';
    if (raw === '390' || raw === 'gastro-premium' || raw === 'gastro_premium') return 'gastro-premium';
    if (raw === '790' || raw === 'digitalizacion-total' || raw === 'digitalización-total') return 'digitalizacion-total';
    return FORCE_PLAN || 'gastro-premium';
  }

  function stopWatch() {
    if (!state.observer) return;
    try { state.observer.disconnect(); } catch (e) { /* ignore */ }
    state.observer = null;
  }

  function stopLangWatch() {
    if (!state.langObserver) return;
    try { state.langObserver.disconnect(); } catch (e) { /* ignore */ }
    state.langObserver = null;
  }

  function applyPlanAttrs(doc, plan) {
    if (!doc || !doc.documentElement) return;
    var root = doc.documentElement;
    var body = doc.body;
    var i;
    root.setAttribute('data-plan', plan);
    for (i = 0; i < PLAN_CLASSES.length; i++) root.classList.remove(PLAN_CLASSES[i]);
    root.classList.add('plan-' + plan);
    if (body) {
      for (i = 0; i < PLAN_CLASSES.length; i++) body.classList.remove(PLAN_CLASSES[i]);
      body.classList.add('plan-' + plan);
    }
  }

  function lockPlan(win, doc) {
    if (!win) return;
    try { win.FORCE_PLAN = FORCE_PLAN; } catch (e) { /* ignore */ }

    var demo = win.VISIWEB_DEMO;
    if (demo && typeof demo === 'object') {
      try { demo.plan = FORCE_PLAN; } catch (e) { /* ignore */ }
    }

    applyPlanAttrs(doc, FORCE_PLAN);
  }

  function watchPlan(doc) {
    stopWatch();
    if (!doc || !doc.documentElement) return;
    var root = doc.documentElement;
    state.isMutating = false;
    state.observer = new MutationObserver(function () {
      if (state.isMutating) return;
      var needsPlan = root.getAttribute('data-plan') !== FORCE_PLAN;
      var needsClass = !root.classList.contains('plan-' + FORCE_PLAN);
      if (!needsPlan && !needsClass) return;
      state.isMutating = true;
      state.observer.disconnect();
      try {
        applyPlanAttrs(doc, FORCE_PLAN);
      } finally {
        state.isMutating = false;
        if (state.observer) {
          state.observer.observe(root, {
            attributes: true,
            attributeFilter: ['data-plan', 'class']
          });
        }
      }
    });
    state.observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-plan', 'class']
    });
  }

  function readFrameLang(doc) {
    if (!doc || !doc.documentElement) return '';
    return normalizeLang(doc.documentElement.lang || doc.documentElement.getAttribute('lang'));
  }

  function applyFrameLang(next, fromFrame) {
    var code = normalizeLang(next);
    if (!code || code === state.lang) return false;
    state.lang = code;
    persistSharedLang(code);
    syncParentBanner();
    if (fromFrame && !state.applyingLang && typeof state.onLangChange === 'function') {
      state.syncingLang = true;
      try { state.onLangChange(code); } finally { state.syncingLang = false; }
    }
    return true;
  }

  function refreshInjectedTexts(doc) {
    if (!doc) return;
    var keys = [
      'reviewsDemo', 'gbpDemo', 'gbpSubtitle', 'mapSearchHint', 'bookDemoNote',
      'bookDemoNoteEventos', 'reserveCallHint', 'demoNotice', 'demoCreditPlan'
    ];
    var i;
    for (i = 0; i < keys.length; i++) {
      var key = keys[i];
      var text = key === 'bookDemoNoteEventos' ? t('bookDemoNote') : t(key);
      setGuideText(doc, key, text);
    }
    var credit = doc.querySelector('footer [data-i18n="developedBy"]');
    if (credit) credit.textContent = t('demoCreditLead');
  }

  function onFrameLangSignal(doc) {
    var code = readFrameLang(doc);
    if (!code) return;
    if (!applyFrameLang(code, true)) {
      refreshInjectedTexts(doc);
      return;
    }
    if (state.mesa) injectMesa(doc);
    else injectWeb(doc);
  }

  function watchLang(doc) {
    stopLangWatch();
    if (!doc || !doc.documentElement) return;
    var win = state.frame && state.frame.contentWindow;
    if (win) installLangBridge(win, doc);
    var root = doc.documentElement;
    if (root.getAttribute('data-demo-lang-watch') !== '1') {
      root.setAttribute('data-demo-lang-watch', '1');
      root.addEventListener('langchange', function () {
        if (state.applyingLang || state.syncingLang) return;
        onFrameLangSignal(doc);
      });
    }
    state.langObserver = new MutationObserver(function () {
      if (state.applyingLang || state.syncingLang) return;
      onFrameLangSignal(doc);
    });
    state.langObserver.observe(root, {
      attributes: true,
      attributeFilter: ['lang']
    });
    var wanted = normalizeLang(state.lang);
    var frameLang = readFrameLang(doc);
    if (wanted && frameLang && frameLang !== wanted) {
      applyLangToFrame(state.frame, wanted);
      return;
    }
    onFrameLangSignal(doc);
  }

  function frameDocReady(frame) {
    if (!frame) return false;
    try {
      var win = frame.contentWindow;
      var doc = frame.contentDocument;
      if (!win || !doc || !doc.body) return false;
      var href = String(win.location.href || '');
      if (!href || href === 'about:blank') return false;
      return true;
    } catch (e) {
      return false;
    }
  }

  function showNote(doc, key) {
    var note = doc.getElementById('demo-action-note');
    if (!note) return;
    note.textContent = t(key);
    note.hidden = false;
    clearTimeout(state.noteTimer);
    state.noteTimer = setTimeout(function () { note.hidden = true; }, 3400);
  }

  function guardClicks(doc, selector, key) {
    Array.prototype.forEach.call(doc.querySelectorAll(selector), function (node) {
      if (node.getAttribute('data-demo-guide-guard') === '1') return;
      node.setAttribute('data-demo-guide-guard', '1');
      node.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        showNote(doc, key);
      }, true);
    });
  }

  function isPreviewPath(href) {
    return /\/panel\/preview(\/|$)/i.test(String(href || ''));
  }

  function guardLegalNavigation(doc, win) {
    if (!doc || doc.documentElement.getAttribute('data-demo-legal-guard') === '1') return;
    doc.documentElement.setAttribute('data-demo-legal-guard', '1');

    doc.addEventListener('click', function (event) {
      var link = event.target && event.target.closest ? event.target.closest('a') : null;
      if (!link) return;
      if (link.hasAttribute('data-legal')) {
        event.preventDefault();
        return;
      }
      var href = link.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#') return;
      if (/aviso-legal|politica-privacidad|politica-cookies|index\.html/i.test(href) || href === '/' || href === './') {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);

    try {
      if (win && !isPreviewPath(win.location.href) && String(win.location.href) !== 'about:blank') {
        if (state.frame && state.lastPreviewSrc) state.frame.src = state.lastPreviewSrc;
      } else if (win) {
        state.lastPreviewSrc = win.location.href;
      }
    } catch (e) { /* ignore */ }
  }

  function pill(text) {
    var span = document.createElement('span');
    span.className = 'demo-guide-pill';
    span.setAttribute('data-demo-guide', '1');
    span.textContent = text;
    return span;
  }

  function noteP(text, extraClass) {
    var p = document.createElement('p');
    p.className = 'demo-guide-note' + (extraClass ? ' ' + extraClass : '');
    p.setAttribute('data-demo-guide', '1');
    p.textContent = text;
    return p;
  }

  function ensureStyle(doc) {
    if (doc.getElementById('demo-guides-style')) return;
    var style = doc.createElement('style');
    style.id = 'demo-guides-style';
    style.textContent = [
      '.demo-guide-pill{display:inline-flex;align-items:center;border-radius:999px;border:1px solid #cbd5e1;padding:.25rem .625rem;font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#334155}',
      '.dark .demo-guide-pill{border-color:#475569;color:#cbd5e1}',
      '.demo-guide-note{margin-top:.75rem;font-size:.875rem;line-height:1.625;color:#475569}',
      '.dark .demo-guide-note{color:#94a3b8}',
      '.demo-guide-note.is-xs{margin-top:1rem;font-size:.75rem;line-height:1.625;color:#64748b}',
      '.demo-guide-map-hint{display:block;margin-bottom:.5rem;text-align:right;font-size:.75rem;font-weight:500;color:#57534e}',
      '@media (min-width:640px){.demo-guide-map-hint{position:absolute;right:1rem;top:1rem;z-index:10;margin:0;border-radius:999px;border:1px solid #e7e5e4;background:rgba(255,255,255,.95);padding:.375rem .75rem;color:#44403c;box-shadow:0 1px 2px rgba(0,0,0,.05);backdrop-filter:blur(4px)}.dark .demo-guide-map-hint{border-color:#44403c;background:rgba(28,25,23,.95);color:#e7e5e4}}',
      '#demo-action-note{position:fixed;left:50%;z-index:80;max-width:min(22rem,calc(100% - 2rem));transform:translateX(-50%);border-radius:.85rem;border:1px solid rgb(124 74 39 / .22);background:#f7f1ea;color:#7c4a27;padding:.7rem .95rem;text-align:center;font-size:.78rem;font-weight:500;line-height:1.4;box-shadow:0 12px 28px -16px rgb(124 74 39 / .45);bottom:1.25rem;pointer-events:none}',
      '@media (max-width:767px){#demo-action-note{bottom:calc(5.25rem + env(safe-area-inset-bottom))}}',
      '.demo-guide-footer-notice{max-width:28rem;margin:0 auto;font-size:11px;line-height:1.6;color:#a3a3a3}',
      '.dark .demo-guide-footer-notice{color:#78716c}',
      '.demo-guide-call-hint{display:block;margin-top:.125rem;font-size:.75rem;color:#78716c}',
      '#legal-modal{position:fixed!important;inset:0!important;z-index:95!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:.75rem!important;box-sizing:border-box!important}',
      '#legal-modal[hidden]{display:none!important}',
      '.legal-modal-panel{position:relative!important;z-index:1!important;width:min(36rem,calc(100% - 1.5rem))!important;max-width:calc(100% - 1.5rem)!important;max-height:min(78%,36rem)!important;max-height:min(78dvh,36rem)!important;overflow:auto!important;box-sizing:border-box!important;margin:0 auto!important}',
      '.legal-modal-backdrop{position:absolute!important;inset:0!important}'
    ].join('');
    (doc.head || doc.documentElement).appendChild(style);
  }

  function ensureActionNote(doc) {
    if (doc.getElementById('demo-action-note')) return;
    var note = doc.createElement('p');
    note.id = 'demo-action-note';
    note.hidden = true;
    note.setAttribute('data-demo-guide', '1');
    doc.body.appendChild(note);
  }

  function setGuideText(doc, key, text) {
    Array.prototype.forEach.call(doc.querySelectorAll('[data-demo-guide-key="' + key + '"]'), function (node) {
      node.textContent = (key === 'demoCreditPlan' ? ' ' : '') + text;
    });
  }

  function wrapTitleWithBadge(doc, titleId, badgeKey) {
    var title = doc.getElementById(titleId);
    if (!title || !title.parentNode) return;
    var existing = doc.querySelector('[data-demo-guide-key="' + badgeKey + '"]');
    if (existing) {
      existing.textContent = t(badgeKey);
      return;
    }
    var wrap = doc.createElement('div');
    wrap.className = 'flex flex-wrap items-baseline justify-between gap-3';
    wrap.setAttribute('data-demo-guide-wrap', '1');
    title.parentNode.insertBefore(wrap, title);
    wrap.appendChild(title);
    var badge = pill(t(badgeKey));
    badge.setAttribute('data-demo-guide', '1');
    badge.setAttribute('data-demo-guide-key', badgeKey);
    wrap.appendChild(badge);
  }

  function ensureNode(doc, key, create) {
    var node = doc.querySelector('[data-demo-guide-key="' + key + '"]');
    if (node) {
      if (key === 'demoCreditPlan') node.textContent = ' ' + t(key);
      else node.textContent = t(key);
      return node;
    }
    node = create();
    node.setAttribute('data-demo-guide', '1');
    node.setAttribute('data-demo-guide-key', key);
    return node;
  }

  function injectWeb(doc) {
    wrapTitleWithBadge(doc, 'reviews-title', 'reviewsDemo');
    wrapTitleWithBadge(doc, 'gbp-title', 'gbpDemo');

    var gbpTitle = doc.getElementById('gbp-title');
    if (gbpTitle) {
      var gbpHost = gbpTitle.closest('[data-demo-guide-wrap]') || gbpTitle.parentNode;
      if (gbpHost && gbpHost.parentNode && !doc.querySelector('[data-demo-guide-key="gbpSubtitle"]')) {
        var sub = noteP(t('gbpSubtitle'));
        sub.setAttribute('data-demo-guide', '1');
        sub.setAttribute('data-demo-guide-key', 'gbpSubtitle');
        gbpHost.parentNode.insertBefore(sub, gbpHost.nextSibling);
      } else {
        setGuideText(doc, 'gbpSubtitle', t('gbpSubtitle'));
      }
    }

    var mapBlock = doc.querySelector('#ubicacion .relative.mt-6');
    if (mapBlock) {
      ensureNode(doc, 'mapSearchHint', function () {
        var hint = doc.createElement('span');
        hint.className = 'demo-guide-map-hint';
        hint.textContent = t('mapSearchHint');
        mapBlock.insertBefore(hint, mapBlock.firstChild);
        return hint;
      });
    }

    var booking = doc.getElementById('booking-form');
    if (booking) {
      ensureNode(doc, 'bookDemoNote', function () {
        var bookNote = noteP(t('bookDemoNote'), 'is-xs');
        var groups = booking.querySelector('[data-i18n="groupsNotice"]');
        if (groups) booking.insertBefore(bookNote, groups);
        else booking.appendChild(bookNote);
        return bookNote;
      });
    }

    var eventosBook = doc.getElementById('eventos-booking');
    if (eventosBook && !eventosBook.querySelector('[data-demo-guide-key="bookDemoNoteEventos"]')) {
      var evNote = noteP(t('bookDemoNote'), 'is-xs');
      evNote.setAttribute('data-demo-guide', '1');
      evNote.setAttribute('data-demo-guide-key', 'bookDemoNoteEventos');
      eventosBook.appendChild(evNote);
    } else {
      setGuideText(doc, 'bookDemoNoteEventos', t('bookDemoNote'));
    }

    var phoneOpt = doc.querySelector('[data-reserve-option="phone"] .min-w-0');
    if (phoneOpt) {
      ensureNode(doc, 'reserveCallHint', function () {
        var callHint = doc.createElement('span');
        callHint.className = 'demo-guide-call-hint';
        callHint.textContent = t('reserveCallHint');
        phoneOpt.appendChild(callHint);
        return callHint;
      });
    }

    var footerCol = doc.querySelector('footer .mt-10.flex.flex-col');
    if (footerCol) {
      ensureNode(doc, 'demoNotice', function () {
        var notice = doc.createElement('p');
        notice.className = 'demo-guide-footer-notice';
        notice.id = 'demo-notice';
        notice.textContent = t('demoNotice');
        var mesaLink = footerCol.querySelector('a[data-i18n="mesaLink"]');
        if (mesaLink && mesaLink.parentNode) footerCol.insertBefore(notice, mesaLink.parentNode);
        else footerCol.appendChild(notice);
        return notice;
      });

      var credit = footerCol.querySelector('[data-i18n="developedBy"]');
      if (credit) {
        credit.textContent = t('demoCreditLead');
        ensureNode(doc, 'demoCreditPlan', function () {
          var plan = doc.createElement('span');
          plan.textContent = ' ' + t('demoCreditPlan');
          credit.parentNode.appendChild(plan);
          return plan;
        });
      }
    }

    ensureActionNote(doc);
    guardClicks(doc, '#header-call, #footer-phone, #bar-call, #gbp-call', 'demoCallNote');
    guardClicks(doc, '#gbp-directions, #map-directions, #footer-map', 'demoRouteNote');
    guardClicks(doc, '#gbp-save', 'demoSaveNote');
    guardClicks(doc, '[data-reserve-option="phone"]', 'demoCallNote');
  }

  function injectMesa(doc) {
    ensureActionNote(doc);
    guardClicks(doc, 'a[href^="tel:"], a[href^="TEL:"]', 'demoCallNote');
    guardClicks(doc, 'a[href*="google.com/maps"], a[href*="maps.apple.com"], a[href*="maps.google"]', 'demoRouteNote');
  }

  function syncParentBanner() {
    var detail = document.getElementById('demo-banner-detail');
    if (detail) detail.textContent = t('salesBannerDetail');
    var badge = document.querySelector('#plan-gastro-link, [data-i18n="planBadge"]');
    if (badge) {
      badge.textContent = t('planBadge');
      var anchorPlan = FORCE_PLAN === 'basico-plus' ? 'basico' : FORCE_PLAN;
      badge.setAttribute('href', 'https://visiwebmadrid.com/#plan-' + anchorPlan);
    }
  }

  function unloadFrame() {
    clearTimeout(state.remountTimer);
    state.remountTimer = 0;
    stopWatch();
    stopLangWatch();
    state.lastPreviewSrc = '';
    state.isMutating = false;
  }

  function mountIntoFrame() {
    var frame = state.frame;
    if (!frameDocReady(frame)) return;
    var win = frame.contentWindow;
    var doc = frame.contentDocument;

    stopWatch();
    stopLangWatch();
    lockPlan(win, doc);
    ensureStyle(doc);
    guardLegalNavigation(doc, win);

    var wantedLang = normalizeLang(state.lang);
    var frameLang = readFrameLang(doc);
    if (wantedLang && frameLang !== wantedLang && !state.syncingLang) {
      applyLangToFrame(frame, wantedLang);
      frameLang = readFrameLang(doc);
    }
    if (wantedLang) state.lang = wantedLang;
    else if (frameLang) state.lang = frameLang;
    persistSharedLang(state.lang);

    if (state.mesa) injectMesa(doc);
    else injectWeb(doc);

    watchPlan(doc);
    watchLang(doc);
    syncParentBanner();
  }

  function bindFrame(frame) {
    if (!frame) return;
    state.frame = frame;
    if (frame.getAttribute('data-demo-guides-bound') === '1') return;
    frame.setAttribute('data-demo-guides-bound', '1');
    frame.addEventListener('load', function () {
      if (state.frame !== frame) return;
      clearTimeout(state.remountTimer);
      stopWatch();
      stopLangWatch();
      if (!frameDocReady(frame)) return;
      mountIntoFrame();
      state.remountTimer = setTimeout(mountIntoFrame, 400);
    });
  }

  window.VisiwebDemoGuides = {
    get FORCE_PLAN() { return FORCE_PLAN; },
    configure: function (opts) {
      opts = opts || {};
      var nextLang = normalizeLang(opts.lang);
      if (nextLang && !state.syncingLang) state.lang = nextLang;
      if (opts.plan) FORCE_PLAN = normalizePlan(opts.plan);
      if (Object.prototype.hasOwnProperty.call(opts, 'mesa')) state.mesa = !!opts.mesa;
      if (typeof opts.onLangChange === 'function') state.onLangChange = opts.onLangChange;
      if (nextLang) persistSharedLang(nextLang);
      syncParentBanner();
      if (opts.remount === false) return;
      if (frameDocReady(state.frame)) {
        mountIntoFrame();
        if (nextLang && readFrameLang(state.frame.contentDocument) !== nextLang) {
          applyLangToFrame(state.frame, nextLang);
        }
      }
    },
    applyLang: function (frame, code) {
      return applyLangToFrame(frame || state.frame, code);
    },
    unload: unloadFrame,
    bind: bindFrame,
    remount: mountIntoFrame,
    copy: function (key) { return t(key); }
  };
})();
