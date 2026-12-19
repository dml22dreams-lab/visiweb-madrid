/* VisiWeb Madrid · Modo QR en mesa (basico + basico-plus + digitalizacion-total). Datos: data.js */
(function () {
  'use strict';

  function normalizePlanId(value) {
    var raw = String(value || '').toLowerCase().trim();
    if (raw === '120' || raw === 'basico' || raw === 'básico') return 'basico';
    if (raw === '220' || raw === 'basico-plus' || raw === 'básico-plus' || raw === 'basico_plus') return 'basico-plus';
    if (raw === '390' || raw === 'gastro-premium' || raw === 'gastro_premium') return 'gastro-premium';
    if (raw === '790' || raw === 'digitalizacion-total' || raw === 'digitalización-total') return 'digitalizacion-total';
    return 'digitalizacion-total';
  }

  function currentPlan() {
    try {
      var fromQuery = new URLSearchParams(window.location.search || '').get('plan');
      if (fromQuery) return normalizePlanId(fromQuery);
    } catch (e) { /* ignore */ }
    return normalizePlanId(window.VISIWEB_DEMO && window.VISIWEB_DEMO.plan);
  }

  const PLAN = currentPlan();

  /* Gastro Premium (y otros sin mesa): /mesa → web principal. */
  if (PLAN !== 'basico' && PLAN !== 'basico-plus' && PLAN !== 'digitalizacion-total') {
    try {
      var params = new URLSearchParams(window.location.search || '');
      params.delete('qr');
      params.delete('modo');
      params.set('plan', PLAN);
      var home = new URL('../', window.location.href);
      var qs = params.toString();
      document.documentElement.style.visibility = 'hidden';
      document.documentElement.style.backgroundColor = '#ffffff';
      window.location.replace(home.pathname + (qs ? '?' + qs : ''));
    } catch (e) {
      window.location.replace('../');
    }
    return;
  }

  try {
    document.documentElement.dataset.plan = PLAN;
    document.documentElement.classList.add('plan-' + PLAN);
    if (document.body) document.body.classList.add('plan-' + PLAN);
  } catch (e) { /* ignore */ }

  const D = window.VISIWEB_DEMO;
  if (!D) return;
  D.plan = PLAN;

  const STORE_LANG = 'visiweb-demo-lang';
  const cart = new Map();
  let openQty = null;
  let lang = 'es';
  let draft = null;
  let spyLock = false;
  let currentCat = '';
  let scrollY = 0;
  let lastFocus = null;
  const review = blankReview();

  const UI = {
    es: {
      excellent: 'Excelente', reviews: 'valoraciones', reviewsTitle: 'Valoraciones',
      reviewsSample: 'Reseñas de demostración', infoK: 'Info',
      infoS: 'Teléfono, Dirección y Redes sociales',
      infoSBasico: 'Teléfono y Dirección',
      search: 'Buscar ...',
      searchLabel: 'Buscar platos', clearSearch: 'Cerrar búsqueda',
      empty: 'No se han encontrado platos con ese nombre.',
      compatible: 'Resultados compatibles:',
      allergens: 'Alérgenos', allergensBtn: 'Alérgenos', filterTitle: 'Filtro de alérgenos / intolerancias', filterClear: 'Quitar filtros',
      filterEmpty: 'Ningún plato coincide con el filtro.', contains: 'Contiene',
      none: 'Sin alérgenos de declaración obligatoria.',
      add: 'Añadir a mi selección', variant: 'Variante', extras: 'Suplementos',
      rate: 'Valora tu experiencia', rateShort: 'Valora', mine: 'Mi selección',
      rateNote: 'Este botón llevaría a las reseñas del restaurante en Google para que el cliente deje la suya.',
      sub: 'Es tu lista personal para enseñar al camarero. No se envía ningún pedido.',
      total: 'Total', clear: 'Limpiar', close: 'Cerrar', drag: 'Desliza hacia abajo para cerrar',
      sharing: 'Compartiendo públicamente en Google',
      comida: 'Comida', servicio: 'Servicio', ambiente: 'Ambiente',
      details: 'Comparte detalles de tu experiencia en este lugar',
      photos: 'Añadir fotos', ordered: '¿Qué pediste?',
      meals: ['Desayuno', 'Brunch', 'Comida', 'Cena', 'Otro'],
      publish: 'Publicar', thanksTitle: 'Gracias',
      thanks: 'Esta demo no envía la valoración a Google.',
      back: 'Volver', phone: 'Teléfono', address: 'Dirección', socials: 'Redes sociales',
      socialsHint: 'Instagram, Facebook, X y TikTok',
      socialsDemoHint: 'Enlace de demostración: al publicar la web del restaurante, cada opción abrirá su perfil oficial.',
      socialInstagram: 'Enlace de demostración: al publicar la web del restaurante, este botón abrirá su perfil oficial de Instagram.',
      socialFacebook: 'Enlace de demostración: al publicar la web del restaurante, este botón abrirá su perfil oficial de Facebook.',
      socialX: 'Enlace de demostración: al publicar la web del restaurante, este botón abrirá su perfil oficial de X.',
      socialTiktok: 'Enlace de demostración: al publicar la web del restaurante, este botón abrirá su perfil oficial de TikTok.',
      spain: 'España', addOne: 'Añadir', remove: 'Quitar uno', see: 'Ver',
      lang: 'Idioma: español', cats: 'Categorías', close: 'Cerrar',
      mapAlt: 'Mapa de {city}', titleSuffix: 'Carta en mesa',
      call: 'Llamar', whatsapp: 'WhatsApp', reserve: 'Reservar mesa',
      legalNotice: 'Aviso legal', privacy: 'Política de privacidad', cookies: 'Política de cookies',
      legalNav: 'Información legal', quickActions: 'Acciones rápidas',
      openInMaps: 'Abrir en Google Maps ↗',
      shareUrl: 'Enviar URL',
      linkCopied: 'Enlace copiado'
    },
    en: {
      excellent: 'Excellent', reviews: 'reviews', reviewsTitle: 'Reviews',
      reviewsSample: 'Sample reviews', infoK: 'Info',
      infoS: 'Phone, address and social media',
      infoSBasico: 'Phone and address',
      search: 'Search ...',
      searchLabel: 'Search dishes', clearSearch: 'Close search',
      empty: 'No dishes were found with that name.',
      compatible: 'Compatible results:',
      allergens: 'Allergens', allergensBtn: 'Allergens', filterTitle: 'Allergen / intolerance filter', filterClear: 'Clear filters',
      filterEmpty: 'No dishes match the filter.', contains: 'Contains',
      none: 'No allergens that must be declared.',
      add: 'Add to my selection', variant: 'Option', extras: 'Extras',
      rate: 'Rate your experience', rateShort: 'Rate', mine: 'My selection',
      rateNote: 'This button would open the restaurant’s Google reviews so the guest can leave one.',
      sub: 'Your personal list to show the waiter. No order is sent.',
      total: 'Total', clear: 'Clear', close: 'Close', drag: 'Swipe down to close',
      sharing: 'Posting publicly on Google',
      comida: 'Food', servicio: 'Service', ambiente: 'Atmosphere',
      details: 'Share details of your experience at this place',
      photos: 'Add photos', ordered: 'What did you order?',
      meals: ['Breakfast', 'Brunch', 'Lunch', 'Dinner', 'Other'],
      publish: 'Post', thanksTitle: 'Thank you',
      thanks: 'This demo does not send the review to Google.',
      back: 'Back', phone: 'Phone', address: 'Address', socials: 'Social media',
      socialsHint: 'Instagram, Facebook, X and TikTok',
      socialsDemoHint: 'Demo link: when the restaurant website goes live, each option opens its official profile.',
      socialInstagram: 'Demo link: when the restaurant website goes live, this button opens its official Instagram profile.',
      socialFacebook: 'Demo link: when the restaurant website goes live, this button opens its official Facebook profile.',
      socialX: 'Demo link: when the restaurant website goes live, this button opens its official X profile.',
      socialTiktok: 'Demo link: when the restaurant website goes live, this button opens its official TikTok profile.',
      spain: 'Spain', addOne: 'Add', remove: 'Remove one', see: 'View',
      lang: 'Language: English', cats: 'Categories', close: 'Close',
      mapAlt: 'Map of {city}', titleSuffix: 'Table menu',
      call: 'Call', whatsapp: 'WhatsApp', reserve: 'Book a table',
      legalNotice: 'Legal notice', privacy: 'Privacy policy', cookies: 'Cookie policy',
      legalNav: 'Legal information', quickActions: 'Quick actions',
      openInMaps: 'Open in Google Maps ↗',
      shareUrl: 'Send URL',
      linkCopied: 'Link copied'
    },
    fr: {
      excellent: 'Excellent', reviews: 'avis', reviewsTitle: 'Avis',
      reviewsSample: 'Avis de démonstration', infoK: 'Info',
      infoS: 'Téléphone, adresse et réseaux sociaux',
      infoSBasico: 'Téléphone et adresse',
      search: 'Rechercher ...',
      searchLabel: 'Rechercher des plats', clearSearch: 'Fermer la recherche',
      empty: 'Aucun plat trouvé avec ce nom.',
      compatible: 'Résultats compatibles :',
      allergens: 'Allergènes', allergensBtn: 'Allergènes', filterTitle: 'Filtre d’allergènes / intolérances', filterClear: 'Effacer les filtres',
      filterEmpty: 'Aucun plat ne correspond au filtre.', contains: 'Contient',
      none: 'Sans allergènes à déclaration obligatoire.',
      add: 'Ajouter à ma sélection', variant: 'Option', extras: 'Suppléments',
      rate: 'Notez votre expérience', rateShort: 'Noter', mine: 'Ma sélection',
      rateNote: 'Ce bouton ouvrirait les avis Google du restaurant pour que le client laisse le sien.',
      sub: 'Votre liste personnelle à montrer au serveur. Aucune commande n’est envoyée.',
      total: 'Total', clear: 'Effacer', close: 'Fermer', drag: 'Glissez vers le bas pour fermer',
      sharing: 'Publication publique sur Google',
      comida: 'Cuisine', servicio: 'Service', ambiente: 'Ambiance',
      details: 'Partagez des détails sur votre expérience ici',
      photos: 'Ajouter des photos', ordered: 'Qu’avez-vous commandé ?',
      meals: ['Petit-déjeuner', 'Brunch', 'Déjeuner', 'Dîner', 'Autre'],
      publish: 'Publier', thanksTitle: 'Merci',
      thanks: 'Cette démo n’envoie pas l’avis à Google.',
      back: 'Retour', phone: 'Téléphone', address: 'Adresse', socials: 'Réseaux sociaux',
      socialsHint: 'Instagram, Facebook, X et TikTok',
      socialsDemoHint: 'Lien de démonstration : une fois le site du restaurant publié, chaque option ouvrira son profil officiel.',
      socialInstagram: 'Lien de démonstration : une fois le site du restaurant publié, ce bouton ouvrira son profil officiel Instagram.',
      socialFacebook: 'Lien de démonstration : une fois le site du restaurant publié, ce bouton ouvrira son profil officiel Facebook.',
      socialX: 'Lien de démonstration : une fois le site du restaurant publié, ce bouton ouvrira son profil officiel X.',
      socialTiktok: 'Lien de démonstration : une fois le site du restaurant publié, ce bouton ouvrira son profil officiel TikTok.',
      spain: 'Espagne', addOne: 'Ajouter', remove: 'Retirer un', see: 'Voir',
      lang: 'Langue : français', cats: 'Catégories', close: 'Fermer',
      mapAlt: 'Carte de {city}', titleSuffix: 'Carte à table',
      call: 'Appeler', whatsapp: 'WhatsApp', reserve: 'Réserver une table',
      legalNotice: 'Mentions légales', privacy: 'Politique de confidentialité', cookies: 'Politique de cookies',
      legalNav: 'Informations légales', quickActions: 'Actions rapides',
      openInMaps: 'Ouvrir dans Google Maps ↗',
      shareUrl: 'Envoyer l’URL',
      linkCopied: 'Lien copié'
    }
  };

  const LEGAL = {
    gluten: { es: 'Cereales que contienen gluten', en: 'Cereals containing gluten', fr: 'Céréales contenant du gluten' },
    crustaceos: { es: 'Crustáceos', en: 'Crustaceans', fr: 'Crustacés' },
    huevos: { es: 'Huevos', en: 'Eggs', fr: 'Œufs' },
    pescado: { es: 'Pescado', en: 'Fish', fr: 'Poisson' },
    cacahuetes: { es: 'Cacahuetes', en: 'Peanuts', fr: 'Arachides' },
    soja: { es: 'Soja', en: 'Soybeans', fr: 'Soja' },
    lacteos: { es: 'Intolerancia a la lactosa', en: 'Lactose intolerance', fr: 'Intolérance au lactose' },
    frutos_cascara: { es: 'Frutos de cáscara', en: 'Nuts', fr: 'Fruits à coque' },
    apio: { es: 'Apio', en: 'Celery', fr: 'Céleri' },
    mostaza: { es: 'Mostaza', en: 'Mustard', fr: 'Moutarde' },
    sesamo: { es: 'Granos de sésamo', en: 'Sesame seeds', fr: 'Graines de sésame' },
    sulfitos: { es: 'Dióxido de azufre y sulfitos', en: 'Sulphur dioxide and sulphites', fr: 'Anhydride sulfureux et sulfites' },
    altramuces: { es: 'Altramuces', en: 'Lupin', fr: 'Lupin' },
    moluscos: { es: 'Moluscos', en: 'Molluscs', fr: 'Mollusques' }
  };

  const MORE = {
    costillas: { es: 'Costillar glaseado, patatas fritas, tomate y encurtidos. Sale de la brasa al momento, con el hueso limpio y la salsa de la casa aparte.', fr: 'Travers glacés, frites, tomate et pickles. Sortis de la braise à la minute, os propre et sauce maison à part.', en: 'Glazed pork ribs with chips, tomato and pickles. Cut to order off the grill, with the house sauce on the side.' },
    croquetas: { es: 'Seis unidades de bechamel fundente con jamón picado a cuchillo y rebozado crujiente. La ración de doce es para la mesa.', fr: 'Six pièces de béchamel fondante au jambon haché au couteau et panure croustillante. La portion de douze est pour la table.', en: 'Six pieces of silky béchamel with hand-cut ham in a crisp coating. The twelve-piece plate is for the table.' },
    'huevos-rotos': { es: 'Patatas en bastones, dos huevos camperos rotos en mesa y virutas de jamón curado. Se sirven humeantes.', fr: 'Pommes de terre en bâtonnets, deux œufs fermiers cassés à table et copeaux de jambon séché. Servis fumants.', en: 'Thick-cut potatoes, two free-range eggs cracked over them at the table and cured ham shavings. Served hot.' },
    bravas: { es: 'Patata frita en dos tiempos, salsa brava de la casa y alioli montado al mortero. Pica lo justo.', fr: 'Pommes de terre frites en deux temps, sauce brava maison et aïoli au mortier. Juste assez piquant.', en: 'Double-fried potatoes, our house brava sauce and aioli pounded in a mortar. Gently hot.' },
    calamares: { es: 'Anillas de calamar fresco enharinadas al momento y fritas en aceite limpio, con limón. Sin rebozado grueso.', fr: 'Anneaux de calamar frais farinés à la minute et frits dans une huile propre, avec citron. Sans panure épaisse.', en: 'Fresh squid rings floured to order and fried in clean oil, served with lemon. A thin coating, not a batter.' },
    salmon: { es: 'Salmón a la plancha, judías verdes, cuscús y tomate cherry. Punto justo, sin secarlo.', fr: 'Saumon à la plancha, haricots verts, couscous et tomates cerises. Cuisson juste, sans le sécher.', en: 'Griddled salmon with green beans, couscous and cherry tomatoes. Cooked through, still moist.' },
    'tosta-gulas': { es: 'Gulas (sucedáneo de angula) salteadas con ajo laminado, guindilla y aceite de oliva sobre pan de hogaza.', fr: 'Gulas (substitut d’anguille) sautées à l’ail en tranches, piment et huile d’olive sur pain de campagne.', en: 'Surimi baby eels sautéed with sliced garlic, chilli and olive oil, on country bread.' },
    'montado-lomo': { es: 'Lomo de cerdo confitado a baja temperatura, pimiento verde asado y sal en escamas. Pan de hogaza tostado.', fr: 'Longe de porc confite à basse température, poivron vert rôti et fleur de sel. Pain de campagne grillé.', en: 'Pork loin confit at low temperature, roasted green pepper and sea salt flakes, on toasted country bread.' },
    padron: { es: 'Fritos en aceite de oliva y terminados con sal en escamas. Unos pican y otros no.', fr: 'Frits à l’huile d’olive et terminés avec de la fleur de sel. Certains piquent, d’autres non.', en: 'Fried in olive oil and finished with sea salt flakes. Some are hot, some are not.' },
    parrillada: { es: 'Calabacín, berenjena, pimiento y cebolla a la brasa, con aceite de oliva. Para compartir o de segundo.', fr: 'Courgette, aubergine, poivron et oignon au charbon, avec huile d’olive. À partager ou en plat.', en: 'Chargrilled courgette, aubergine, pepper and onion, with olive oil. To share, or as a main.' }
  };

  const CATS = buildMenu();
  const ITEMS = new Map();
  CATS.forEach((cat) => cat.items.forEach((item) => ITEMS.set(item.id, item)));

  const $ = (id) => document.getElementById(id);
  const ui = (key) => (UI[lang] && UI[lang][key]) || UI.es[key];
  const L = (obj) => (obj && (obj[lang] || obj.es)) || '';
  const LANG_GREETING = { es: 'Hola', en: 'Hello', fr: 'Bonjour' };
  const LANG_MENU_LABELS = { es: 'ES · Español', en: 'EN · English', fr: 'FR · Français' };

  function planLangCodes() {
    if (PLAN === 'basico') return ['es'];
    return ['es', 'en', 'fr'];
  }

  function allowedLangs() {
    return planLangCodes().filter((code) => !!UI[code]);
  }

  function readLang() {
    try { return window.localStorage.getItem(STORE_LANG); } catch (e) { return null; }
  }

  function notifyParentLang(code) {
    if (window.parent === window) return;
    try {
      window.parent.postMessage({ type: 'visiweb:lang-change', lang: code }, '*');
    } catch (e) { /* ignore */ }
  }

  function initialLang() {
    if (PLAN === 'basico') return 'es';
    const allowed = allowedLangs();
    const fromUrlRaw = new URLSearchParams(window.location.search).get('lang');
    const fromUrl = fromUrlRaw ? String(fromUrlRaw).toLowerCase() : null;
    if (fromUrl && allowed.indexOf(fromUrl) >= 0) {
      writeLang(fromUrl);
      return fromUrl;
    }
    const fromStore = readLang();
    if (fromStore && allowed.indexOf(fromStore) >= 0) return fromStore;
    return 'es';
  }
  lang = initialLang();

  function cleanPhone(value) {
    return String(value || '').replace(/\D/g, '');
  }

  function bizFill(str) {
    const city = (D.business.address && D.business.address.city) || '';
    return String(str || '')
      .replace(/\{name\}/g, D.business.name || '')
      .replace(/\{city\}/g, city)
      .replace(/\{venue\}/g, D.business.name || '')
      .replace(/\{email\}/g, D.business.email || '')
      .replace(/\{domain\}/g, D.business.domain || '')
      .replace(/\{year\}/g, String(new Date().getFullYear()));
  }

  function whatsappHref() {
    const phone = cleanPhone(D.business.whatsapp || D.business.phone);
    const msg = bizFill((D.whatsappText && (D.whatsappText[lang] || D.whatsappText.es)) || '');
    const encoded = encodeURIComponent(msg);
    const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
    if (!phone) return '#';
    return mobile
      ? 'whatsapp://send?phone=' + phone + '&text=' + encoded
      : 'https://web.whatsapp.com/send?phone=' + phone + '&text=' + encoded;
  }

  const LEGAL_TITLE_KEYS = { notice: 'legalNotice', privacy: 'privacy', cookies: 'cookies' };
  let legalModalKey = '';

  function isDemoSite() {
    return !!(D.business && D.business.isDemo);
  }

  function mapsExternalUrl() {
    const query = String(D.business.mapQuery || addressLine() || '').trim();
    if (!query) return '';
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }

  function legalFill(str) {
    const phone = D.business.phoneDisplay || D.business.phone || '';
    const developer = (D.developer && D.developer.name) || 'VisiWeb Madrid';
    return bizFill(String(str || ''))
      .replace(/\{address\}/g, addressLine())
      .replace(/\{phone\}/g, phone)
      .replace(/\{developer\}/g, developer);
  }

  function legalSections(key) {
    const docs = D.legalDocs || {};
    const pack = docs[key] || {};
    const sections = pack[lang] || pack.es || [];
    return sections.filter((section) => {
      if (section.ifDemo && !isDemoSite()) return false;
      if (section.feature === 'booking' && PLAN === 'basico') return false;
      return true;
    }).map((section, index) => {
      let p = section.p;
      if (PLAN === 'basico' && section.pBasico) p = section.pBasico;
      const heading = String(section.h || '').replace(/^\d+(?:\.bis)?[.\)]?\s*/i, (index + 1) + '. ');
      return { h: heading, p: p };
    });
  }

  function closeLegalModal() {
    const modal = $('legal-modal');
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('legal-modal-open');
    legalModalKey = '';
  }

  function openLegalModal(key) {
    const modal = $('legal-modal');
    const title = $('legal-modal-title');
    const body = $('legal-modal-body');
    if (!modal || !title || !body) return;
    const sections = legalSections(key);
    if (!sections.length) return;
    legalModalKey = key;
    title.textContent = ui(LEGAL_TITLE_KEYS[key] || key);
    body.innerHTML = sections.map((section) => {
      const heading = legalFill(section.h);
      const para = legalFill(section.p);
      return '<h3>' + esc(heading) + '</h3><p>' + esc(para) + '</p>';
    }).join('');
    modal.hidden = false;
    document.body.classList.add('legal-modal-open');
  }

  function initLegalModal() {
    const modal = $('legal-modal');
    if (!modal || modal.dataset.bound) return;
    modal.dataset.bound = '1';
    document.querySelectorAll('[data-legal]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        openLegalModal(link.getAttribute('data-legal'));
      });
    });
    const closeBtn = $('legal-modal-close');
    const backdrop = $('legal-modal-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', closeLegalModal);
    if (backdrop) backdrop.addEventListener('click', closeLegalModal);
  }

  function writeLang(value) {
    try { window.localStorage.setItem(STORE_LANG, value); } catch (e) { /* ignore */ }
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  function norm(str) {
    return String(str).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function euroFrom(price) {
    const match = String(price).replace(/\s/g, '').match(/(\d+)[,.](\d{2})/);
    return match ? Number(match[1] + '.' + match[2]) : 0;
  }

  function formatMoney(n) {
    const locale = lang === 'en' ? 'en-GB' : (lang === 'fr' ? 'fr-FR' : 'es-ES');
    const num = n.toLocaleString(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return lang === 'en' ? '€' + num : num + ' €';
  }

  function img(path) {
    if (!path) return '';
    const value = String(path);
    if (/^(https?:|data:|blob:)/i.test(value)) return value;
    const cleaned = value.replace(/^\.\//, '').replace(/^\//, '');
    if (typeof window.VISIWEB_ASSET === 'function' && /^(assets\/)?demo\//.test(cleaned)) {
      return window.VISIWEB_ASSET(cleaned.replace(/^assets\//, ''));
    }
    try {
      return new URL('../' + cleaned, location.href).href;
    } catch (e) {
      return '../' + cleaned;
    }
  }

  function blankReview() {
    return { overall: 0, comida: 0, servicio: 0, ambiente: 0, meal: '', text: '', photos: [], done: false };
  }

  function fromMenu(id, extra) {
    let found = null;
    D.menu.forEach((cat) => {
      cat.items.forEach((item) => { if (item.id === id) found = item; });
    });
    const base = {
      id: found.id,
      name: found.name,
      desc: found.desc,
      long: (MORE[id] || found.desc),
      price: euroFrom(found.price),
      allergens: found.allergens || [],
      image: img(found.image),
      variants: [],
      extras: []
    };
    return Object.assign(base, extra || {});
  }

  function dish(spec) {
    return Object.assign({ variants: [], extras: [], allergens: [] }, spec, {
      image: img(spec.image)
    });
  }

  function buildMenu() {
    if (window.VISIWEB_RESTAURANT_SLUG) {
      return (D.menu || []).map((cat) => ({
        id: cat.id,
        name: cat.name,
        lead: cat.desc || { es: '', fr: '', en: '' },
        items: (cat.items || []).map((item) => dish({
          id: item.id,
          name: item.name,
          desc: item.desc,
          long: item.desc,
          price: item.priceValue != null ? item.priceValue : euroFrom(item.price),
          allergens: item.allergens || [],
          tags: item.tags || [],
          featured: !!item.featured,
          image: item.image
        }))
      }));
    }
    const glutenFree = {
      id: 'sin-gluten',
      name: { es: 'Extra pan sin gluten', fr: 'Supplément pain sans gluten', en: 'Extra gluten-free bread' },
      price: 1.3
    };
    return [
      {
        id: 'casa',
        name: { es: 'De la casa', fr: 'Spécialités de la maison', en: 'House specials' },
        lead: { es: 'Lo que pedimos nosotros cuando nos sentamos.', fr: 'Ce que nous commandons quand nous nous asseyons.', en: 'What we order when we sit down.' },
        items: [
          fromMenu('costillas', { extras: [glutenFree] }),
          fromMenu('croquetas', {
            variants: [
              { id: '6', name: { es: '6 unidades', fr: '6 pièces', en: '6 pieces' }, price: null },
              { id: '12', name: { es: '12 unidades', fr: '12 pièces', en: '12 pieces' }, price: 14.5 }
            ]
          }),
          fromMenu('huevos-rotos'),
          fromMenu('bravas')
        ]
      },
      {
        id: 'raciones',
        name: { es: 'Raciones', fr: 'Raciones à partager', en: 'Sharing plates' },
        lead: { es: 'Para el centro de la mesa. Como debe ser.', fr: 'Pour le centre de la table. Comme il se doit.', en: 'For the middle of the table, the way it should be.' },
        items: [
          fromMenu('calamares'),
          fromMenu('salmon'),
          fromMenu('tosta-gulas', { extras: [glutenFree] }),
          fromMenu('montado-lomo', { extras: [glutenFree] }),
          fromMenu('padron'),
          fromMenu('parrillada')
        ]
      },
      {
        id: 'ensaladas',
        name: { es: 'Ensaladas', fr: 'Salades', en: 'Salads' },
        lead: { es: 'Aliñadas al momento, con el vinagre de Módena de la casa.', fr: 'Assaisonnées à la minute, avec le vinaigre balsamique de la maison.', en: 'Dressed to order, with the house balsamic.' },
        items: [
          dish({
            id: 'ensalada-atun',
            name: { es: 'Ensalada de atún', fr: 'Salade au thon', en: 'Tuna salad' },
            desc: { es: 'Lechuga, tomate, maíz, cebolla, atún y vinagre de Módena.', fr: 'Laitue, tomate, maïs, oignon, thon et vinaigre balsamique.', en: 'Lettuce, tomato, sweetcorn, onion, tuna and balsamic vinegar.' },
            long: { es: 'Lechuga, tomate, maíz, cebolla, atún en aceite y vinagre de Módena en crema. Se aliña al servir.', fr: 'Laitue, tomate, maïs, oignon, thon à l’huile et crème de balsamique. Assaisonnée au service.', en: 'Lettuce, tomato, sweetcorn, onion, oil-packed tuna and a balsamic cream. Dressed as it leaves the pass.' },
            price: 12,
            allergens: ['pescado'],
            image: 'assets/demo/primeros.webp'
          }),
          dish({
            id: 'cesar',
            name: { es: 'César El Norte', fr: 'César El Norte', en: 'El Norte Caesar' },
            desc: { es: 'Lechuga, tomate, picatostes, pollo, queso y salsa césar.', fr: 'Laitue, tomate, croûtons, poulet, fromage et sauce César.', en: 'Lettuce, tomato, croutons, chicken, cheese and Caesar dressing.' },
            long: { es: 'Lechuga, tomate, picatostes de hogaza, pollo a la plancha, queso y salsa césar de la casa.', fr: 'Laitue, tomate, croûtons de pain de campagne, poulet à la plancha, fromage et sauce César maison.', en: 'Lettuce, tomato, country-bread croutons, griddled chicken, cheese and our Caesar dressing.' },
            price: 12,
            allergens: ['gluten', 'huevos', 'lacteos', 'pescado'],
            image: 'assets/demo/huevos.webp'
          }),
          dish({
            id: 'ensalada-casa',
            name: { es: 'Ensalada de la casa', fr: 'Salade de la maison', en: 'House salad' },
            desc: { es: 'Hojas verdes, tomate, cebolla tierna y vinagreta de Módena.', fr: 'Feuilles vertes, tomate, oignon nouveau et vinaigrette balsamique.', en: 'Leaves, tomato, spring onion and a balsamic dressing.' },
            long: { es: 'Hojas verdes, tomate, cebolla tierna y vinagreta de Módena. Sin más adorno.', fr: 'Feuilles vertes, tomate, oignon nouveau et vinaigrette balsamique. Rien de plus.', en: 'Leaves, tomato, spring onion and a balsamic dressing. Nothing else on it.' },
            price: 8.5,
            allergens: ['sulfitos'],
            image: 'assets/demo/parrillada.webp'
          })
        ]
      },
      {
        id: 'postres',
        name: { es: 'Postres', fr: 'Desserts', en: 'Desserts' },
        lead: { es: 'El cierre dulce. Hechos en casa, menos la fruta.', fr: 'La note sucrée. Faits maison, sauf le fruit.', en: 'The sweet ending. Made here, except the fruit.' },
        items: [
          dish({
            id: 'flan',
            name: { es: 'Flan de huevo', fr: 'Flan aux œufs', en: 'Crème caramel' },
            desc: { es: 'Flan de huevo casero, con el caramelo todavía líquido.', fr: 'Flan aux œufs maison, avec le caramel encore liquide.', en: 'Homemade crème caramel, with the caramel still runny.' },
            long: { es: 'Flan de huevo casero, cuajado al baño maría, con el caramelo todavía líquido.', fr: 'Flan aux œufs maison, cuit au bain-marie, avec le caramel encore liquide.', en: 'Homemade egg custard, baked in a bain-marie, with the caramel still runny.' },
            price: 4.5,
            allergens: ['huevos', 'lacteos'],
            image: 'assets/demo/flan-huevo.webp'
          }),
          dish({
            id: 'arroz-leche',
            name: { es: 'Arroz con leche', fr: 'Riz au lait', en: 'Rice pudding' },
            desc: { es: 'Arroz con leche, canela y piel de limón. Templado o frío.', fr: 'Riz au lait, cannelle et zeste de citron. Tiède ou froid.', en: 'Rice pudding with cinnamon and lemon zest. Warm or cold.' },
            long: { es: 'Arroz con leche, canela en rama y piel de limón. Se puede pedir templado o de nevera.', fr: 'Riz au lait, cannelle en bâton et zeste de citron. À demander tiède ou sorti du frigo.', en: 'Rice pudding with a cinnamon stick and lemon zest. Ask for it warm or from the fridge.' },
            price: 4.8,
            allergens: ['lacteos'],
            image: 'assets/demo/menu-postres.webp'
          }),
          dish({
            id: 'fruta',
            name: { es: 'Fruta de temporada', fr: 'Fruit de saison', en: 'Seasonal fruit' },
            desc: { es: 'Pieza de fruta de temporada, pelada en cocina si hace falta.', fr: 'Fruit de saison, épluché en cuisine si besoin.', en: 'A piece of seasonal fruit, peeled in the kitchen when it needs it.' },
            long: { es: 'Pieza de fruta de temporada. Si hay que pelarla, se pela en cocina.', fr: 'Fruit de saison. S’il faut l’éplucher, la cuisine s’en charge.', en: 'A piece of seasonal fruit. If it needs peeling, the kitchen does it.' },
            price: 3.5,
            allergens: [],
            image: 'assets/demo/postres.webp'
          })
        ]
      },
      {
        id: 'bebidas',
        name: { es: 'Bebidas', fr: 'Boissons', en: 'Drinks' },
        lead: { es: 'Tirador limpio cada mañana y la copa a su temperatura.', fr: 'Tireuses nettoyées chaque matin et verre à la bonne température.', en: 'Beer lines cleaned every morning, and wine at the right temperature.' },
        items: [
          fromMenu('cana-doble', {
            variants: [
              { id: 'cana', name: { es: 'Caña', fr: 'Demi pression', en: 'Small draught' }, price: 1.9 },
              { id: 'doble', name: { es: 'Caña doble', fr: 'Double pression', en: 'Double draught' }, price: null }
            ]
          }),
          fromMenu('rioja', {
            variants: [
              { id: 'copa', name: { es: 'Copa', fr: 'Verre', en: 'Glass' }, price: null },
              { id: 'botella', name: { es: 'Botella', fr: 'Bouteille', en: 'Bottle' }, price: 16 }
            ]
          }),
          fromMenu('ribera'),
          fromMenu('vermut')
        ]
      }
    ];
  }

  function joinList(parts) {
    if (parts.length < 2) return parts[0] || '';
    const conj = lang === 'en' ? ' and ' : (lang === 'fr' ? ' et ' : ' y ');
    return parts.slice(0, -1).join(', ') + conj + parts[parts.length - 1];
  }

  function legalName(key) {
    return (LEGAL[key] && LEGAL[key][lang]) || '';
  }

  function allergenIcon(key) {
    const spec = D.allergens[key];
    if (!spec) return '';
    const label = legalName(key) || L(spec.name);
    return '<span class="alg" title="' + esc(label) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + spec.icon + '</svg></span>';
  }

  function plusSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" d="M12 6v12M6 12h12"/></svg>';
  }

  function trashSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 7h14M10 7V5h4v2M8 7l.7 12h6.6L16 7"/></svg>';
  }

  function closeSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path stroke-linecap="round" d="M8 8l8 8M16 8 8 16"/></svg>';
  }

  function searchSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="6.25"/><path stroke-linecap="round" d="m16.6 16.6 4.2 4.2"/></svg>';
  }

  function variantOf(item, id) {
    if (!item.variants.length) return null;
    return item.variants.filter((v) => v.id === id)[0] || item.variants[0];
  }

  function variantPrice(item, variantId) {
    const variant = variantOf(item, variantId);
    if (!variant || variant.price == null) return item.price;
    return variant.price;
  }

  function unitPrice(item, line) {
    let total = variantPrice(item, line.variantId);
    item.extras.forEach((extra) => {
      if (line.extras.indexOf(extra.id) >= 0) total += extra.price;
    });
    return Math.round(total * 100) / 100;
  }

  function emptyLine(item) {
    return {
      qty: 0,
      variantId: item.variants.length ? item.variants[0].id : null,
      extras: []
    };
  }

  function totalQty() {
    let n = 0;
    cart.forEach((line) => { n += line.qty; });
    return n;
  }

  function totalMoney() {
    let n = 0;
    cart.forEach((line, id) => { n += unitPrice(ITEMS.get(id), line) * line.qty; });
    return Math.round(n * 100) / 100;
  }

  function minusSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" d="M6 12h12"/></svg>';
  }

  function qtyControl(item, qty, expanded) {
    const id = esc(item.id);
    const name = L(item.name);
    if (!qty) {
      return '<button type="button" class="fab" data-add="' + id + '" aria-label="' + esc(ui('addOne') + ' ' + name) + '">' + plusSvg() + '</button>';
    }
    if (!expanded) {
      return '<button type="button" class="qty-badge" data-qty-open="' + id + '" aria-label="' + esc(qty + ' ' + name) + '">' + qty + '</button>';
    }
    return '<div class="qty-pill">' +
      '<button type="button" class="qty-hit" data-dec="' + id + '" aria-label="' + esc(ui('remove') + ' ' + name) + '">' + (qty > 1 ? minusSvg() : trashSvg()) + '</button>' +
      '<span class="qty">' + qty + '</span>' +
      '<button type="button" class="qty-hit" data-add="' + id + '" aria-label="' + esc(ui('addOne') + ' ' + name) + '">' + plusSvg() + '</button>' +
      '</div>';
  }

  function mesaOn(key) {
    if (PLAN === 'basico' && key === 'selection') return false;
    if (PLAN === 'basico' && key === 'dishDetail') return false;
    const mesa = window.VISIWEB_DESIGN && window.VISIWEB_DESIGN.mesa;
    if (!mesa || typeof mesa[key] !== 'boolean') return true;
    return mesa[key];
  }

  function applyMesaFeatures() {
    const root = document.documentElement;
    root.dataset.vwPrices = mesaOn('prices') ? '1' : '0';
    root.dataset.vwTags = mesaOn('tags') ? '1' : '0';
    if (mesaOn('selection')) delete root.dataset.vwNoCart;
    else root.dataset.vwNoCart = '1';
    const search = $('btn-search');
    if (search) search.hidden = !mesaOn('search');
    const langBtn = $('btn-lang');
    const langSwitch = $('lang-switch');
    const hideLang = PLAN === 'basico' || !mesaOn('language');
    if (langBtn) langBtn.hidden = hideLang;
    if (langSwitch) langSwitch.hidden = hideLang;
    if (!hideLang) syncLangSwitchMode();
    const allergenRow = document.querySelector('.mesa-allergen-row');
    if (allergenRow) allergenRow.hidden = !mesaOn('allergens');
    const dock = $('dock');
    if (dock) dock.hidden = PLAN === 'basico';
    const quickBar = $('mesa-quick-bar');
    if (quickBar) quickBar.hidden = !(PLAN === 'basico' || PLAN === 'basico-plus');
    const shareBtn = $('mesa-share');
    if (shareBtn) shareBtn.hidden = !(PLAN === 'basico-plus' || PLAN === 'digitalizacion-total');
    if (PLAN === 'basico' && !$('sel-root').hidden) hide('sel');
  }

  function tagHtml(item) {
    if (!mesaOn('tags')) return '';
    const tags = item.tags || [];
    const bits = [];
    if (item.featured) bits.push('<span class="vw-tag">★</span>');
    if (tags.indexOf('sin_gluten') >= 0) bits.push('<span class="vw-tag">SG</span>');
    if (tags.indexOf('vegetariano') >= 0 || tags.indexOf('vegano') >= 0) bits.push('<span class="vw-tag">V</span>');
    if (tags.indexOf('picante') >= 0) bits.push('<span class="vw-tag">🌶</span>');
    return bits.length ? '<span class="vw-tags">' + bits.join('') + '</span>' : '';
  }

  function slotHtml(item) {
    const line = cart.get(item.id);
    const qty = line ? line.qty : 0;
    let photo = '';
    if (item.image) {
      if (mesaOn('dishDetail')) {
        photo = '<button type="button" class="photo-hit" data-open="' + esc(item.id) + '" aria-label="' + esc(ui('see') + ' ' + L(item.name)) + '"><img src="' + esc(item.image) + '" alt=""></button>';
      } else {
        photo = '<div class="photo-hit"><img src="' + esc(item.image) + '" alt=""></div>';
      }
    }
    if (!mesaOn('selection')) return photo;
    const control = '<div class="slot-act' + (item.image ? '' : ' is-bare') + '">' + qtyControl(item, qty, openQty === item.id) + '</div>';
    return photo + control;
  }

  function renderIntro() {
    const score = D.reviews.score.toLocaleString(lang === 'en' ? 'en-GB' : (lang === 'fr' ? 'fr-FR' : 'es-ES'), {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    });
    const scoreLine = score + ' · ' + ui('excellent');
    const countLine = '(' + D.reviews.count + ' ' + ui('reviews') + ')';
    $('reviews-score').textContent = scoreLine;
    $('reviews-count').textContent = countLine;
    $('open-reviews').setAttribute('aria-label', scoreLine + ' ' + countLine);
    $('info-k').textContent = ui('infoK');
    const infoSub = ui(PLAN === 'basico' ? 'infoSBasico' : 'infoS');
    $('info-s').textContent = infoSub;
    $('open-info').setAttribute('aria-label', ui('infoK') + ' · ' + infoSub);
    $('btn-lang').setAttribute('aria-label', ui('lang'));
    actualizarBotonIdioma();
    $('btn-search').setAttribute('aria-label', ui('searchLabel'));
    $('search-back').setAttribute('aria-label', ui('back'));
    $('q').placeholder = ui('search');
    $('mesa-name').textContent = D.business.name;
    const heading = document.querySelector('.intro h1');
    if (heading) heading.textContent = D.business.name;
    const shareBtn = $('mesa-share');
    if (shareBtn) {
      shareBtn.hidden = !(PLAN === 'basico-plus' || PLAN === 'digitalizacion-total');
      shareBtn.setAttribute('aria-label', ui('shareUrl'));
      shareBtn.setAttribute('title', ui('shareUrl'));
    }
    if ($('hero') && D.images.hero) $('hero').src = img(D.images.hero);
    $('mesa-allergens-label').textContent = ui('allergensBtn');
    $('mesa-filter-title').textContent = ui('filterTitle');
    $('mesa-allergens').setAttribute('aria-label', ui('allergensBtn'));
    const clearFilters = $('mesa-filter-clear');
    if (clearFilters) clearFilters.textContent = ui('filterClear');
    $('mesa-cats').setAttribute('aria-label', ui('cats'));
    $('hero').alt = L(D.images.heroAlt);
    document.title = D.business.name + ' · ' + ui('titleSuffix');
    document.documentElement.lang = lang === 'en' ? 'en' : (lang === 'fr' ? 'fr' : 'es');
    const intro = document.querySelector('.intro');
    if (intro) intro.setAttribute('aria-label', D.business.name || '');
    $('dock-rate-label').textContent = ui('rate');
    $('dock-rate-mini-label').textContent = ui('rateShort');
    $('dock-mine-label').textContent = ui('mine');
    ['mesa-filter-backdrop', 'mesa-filter-close', 'legal-modal-backdrop', 'legal-modal-close'].forEach((id) => {
      const node = $(id);
      if (node) node.setAttribute('aria-label', ui('close'));
    });
    document.querySelectorAll('[data-close]').forEach((node) => {
      node.setAttribute('aria-label', ui('close'));
    });
    const legalNav = document.querySelector('.mesa-legal');
    if (legalNav) legalNav.setAttribute('aria-label', ui('legalNav'));
    const infoSheet = document.querySelector('#info-root .sheet');
    if (infoSheet) infoSheet.setAttribute('aria-label', ui('infoK'));
  }

  function createCatBand(cat) {
    const band = document.createElement('div');
    band.className = 'cat-band';
    const heading = document.createElement('h2');
    heading.textContent = L(cat.name);
    const lead = document.createElement('p');
    lead.className = 'lead';
    lead.textContent = L(cat.lead);
    band.append(heading, lead);
    return band;
  }

  function renderMenu() {
    const nav = $('mesa-cats');
    const menu = $('menu');
    nav.textContent = '';
    menu.textContent = '';
    CATS.forEach((cat, index) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'pill';
      pill.dataset.spy = cat.id;
      pill.textContent = L(cat.name);
      if (index === 0) pill.setAttribute('aria-current', 'true');
      nav.appendChild(pill);

      const section = document.createElement('section');
      section.className = 'mesa-cat';
      section.id = 'cat-' + cat.id;
      section.dataset.mesaCat = cat.id;
      section.appendChild(createCatBand(cat));

      cat.items.forEach((item) => appendDish(section, item));
      menu.appendChild(section);
    });
    const note = document.createElement('p');
    note.id = 'mesa-filter-empty';
    note.className = 'mesa-filter-empty';
    note.hidden = true;
    note.textContent = ui('filterEmpty');
    menu.appendChild(note);
    currentCat = '';
    renderAllergenFilters();
    placeAllergen();
    applyAllergenFilter();
  }

  function placeAllergen() {
    const nav = $('mesa-cats');
    if (!nav) return;
    catsCover = 0;
    nav.style.paddingLeft = '';
  }

  function renderAllergenFilters() {
    const list = $('mesa-filter-list');
    if (!list) return;
    list.textContent = '';
    Object.keys(D.allergens).forEach((key) => {
      const spec = D.allergens[key];
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'mesa-filter-chip';
      chip.dataset.filter = key;
      chip.textContent = L(spec.name);
      chip.setAttribute('aria-pressed', allergenFilters.has(key) ? 'true' : 'false');
      list.appendChild(chip);
    });
    const clear = $('mesa-filter-clear');
    if (clear) clear.hidden = allergenFilters.size === 0;
    $('mesa-allergens').classList.toggle('is-on', allergenFilters.size > 0);
  }

  function applyAllergenFilter() {
    let visibleCats = 0;
    CATS.forEach((cat) => {
      const sec = $('cat-' + cat.id);
      const pill = document.querySelector('[data-spy="' + cat.id + '"]');
      if (!sec) return;
      let shown = 0;
      sec.querySelectorAll('.dish').forEach((row) => {
        const item = ITEMS.get(row.dataset.dish);
        const keys = item && item.allergens ? item.allergens : [];
        let hide = false;
        allergenFilters.forEach((key) => {
          if (keys.indexOf(key) >= 0) hide = true;
        });
        row.classList.toggle('is-hidden', hide);
        if (!hide) shown += 1;
      });
      const empty = shown === 0;
      sec.classList.toggle('is-hidden', empty);
      if (pill) pill.classList.toggle('is-hidden', empty);
      if (!empty) visibleCats += 1;
    });
    const note = $('mesa-filter-empty');
    if (note) note.hidden = allergenFilters.size === 0 || visibleCats > 0;
    const clear = $('mesa-filter-clear');
    if (clear) clear.hidden = allergenFilters.size === 0;
    $('mesa-allergens').classList.toggle('is-on', allergenFilters.size > 0);
    const active = document.querySelector('[data-spy][aria-current="true"]');
    if (!active || active.classList.contains('is-hidden')) {
      const next = document.querySelector('[data-spy]:not(.is-hidden)');
      if (next) setActive(next.dataset.spy);
    }
  }

  function appendDish(parent, item) {
    const row = document.createElement('article');
    row.className = 'dish';
    row.dataset.dish = item.id;
    const canOpen = mesaOn('dishDetail');
    const hit = document.createElement(canOpen ? 'button' : 'div');
    hit.className = 'dish-hit';
    if (canOpen) {
      hit.type = 'button';
      hit.dataset.open = item.id;
    }
    const icons = item.allergens.map(allergenIcon).join('');
    hit.innerHTML = '<h3 class="dish-name"><span>' + esc(L(item.name)) + '</span>' +
      (icons ? '<span class="algs">' + icons + '</span>' : '') + tagHtml(item) + '</h3>' +
      '<p class="dish-desc">' + esc(L(item.desc)) + '</p>' +
      '<p class="dish-price">' + esc(formatMoney(item.price)) + '</p>';
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.dataset.slot = item.id;
    slot.innerHTML = slotHtml(item);
    row.append(hit, slot);
    parent.appendChild(row);
  }

  function patchSlots() {
    document.querySelectorAll('[data-slot]').forEach((slot) => {
      slot.innerHTML = slotHtml(ITEMS.get(slot.dataset.slot));
    });
    updateDock();
    if (!$('sel-root').hidden) renderSelection();
  }

  function updateDock() {
    const dock = $('dock');
    if (PLAN === 'basico') {
      if (dock) dock.hidden = true;
      return;
    }
    if (dock) dock.hidden = false;
    if (!mesaOn('selection')) {
      $('dock-rate').hidden = false;
      $('dock-split').hidden = true;
      return;
    }
    const n = totalQty();
    $('dock-rate').hidden = n > 0;
    $('dock-split').hidden = n === 0;
    $('dock-count').textContent = String(n);
  }

  function changeQty(id, delta) {
    if (!mesaOn('selection')) return;
    const item = ITEMS.get(id);
    if (!item) return;
    const line = cart.get(id) || emptyLine(item);
    line.qty += delta;
    if (line.qty <= 0) {
      cart.delete(id);
      if (openQty === id) openQty = null;
    } else cart.set(id, line);
    patchSlots();
    if (cart.size === 0 && !$('sel-root').hidden) hide('sel');
  }

  function visibleSections() {
    return Array.prototype.filter.call(
      document.querySelectorAll('[data-mesa-cat]'),
      (sec) => !sec.classList.contains('is-hidden')
    );
  }

  let catsHold = false;
  let catsUser = false;
  let catsDrifted = false;
  let catsProg = false;
  let catsX = 0;
  let catsLeft = 0;
  let catsCover = 0;
  const allergenFilters = new Set();

  function centerPill(id, behavior) {
    const pill = document.querySelector('[data-spy="' + id + '"]');
    const scroller = $('mesa-cats');
    if (!pill || pill.classList.contains('is-hidden')) return;
    const left = Math.max(0, pill.offsetLeft - (scroller.clientWidth - pill.clientWidth) / 2);
    if (Math.abs(scroller.scrollLeft - left) < 2) return;
    catsProg = true;
    scroller.scrollTo({ left: left, behavior: behavior || 'auto' });
    setTimeout(() => { catsProg = false; }, behavior === 'smooth' ? 500 : 40);
  }

  function setActive(id) {
    if (!id || currentCat === id) return;
    currentCat = id;
    document.querySelectorAll('[data-spy]').forEach((pill) => {
      if (pill.dataset.spy === id) pill.setAttribute('aria-current', 'true');
      else pill.removeAttribute('aria-current');
    });
    if (!catsHold && !catsDrifted) centerPill(id, 'auto');
  }

  function collapseQty() {
    if (!openQty) return;
    openQty = null;
    patchSlots();
  }

  function onSpy() {
    collapseQty();
    const bar = $('mesa-bar');
    const sections = visibleSections();
    const first = sections[0];
    const menu = $('menu');
    const barH = bar.offsetHeight || 0;
    const inDishes = !!first && first.getBoundingClientRect().top <= barH;
    const pastMenu = !menu || menu.getBoundingClientRect().bottom <= Math.max(24, barH * 0.45);
    const show = inDishes && !pastMenu;
    bar.classList.toggle('is-on', show);
    if (!show) setAllergenPanel(false);
    if (spyLock || !sections.length) return;
    const edge = bar.getBoundingClientRect().bottom;
    let current = sections[0];
    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= edge) current = sec;
    });
    const next = sections[sections.indexOf(current) + 1];
    if (next) {
      const name = current.querySelector('.dish:last-child .dish-name');
      const band = next.querySelector('.cat-band') || next;
      const nameGone = !name || name.getBoundingClientRect().bottom <= edge;
      const nextTop = band.getBoundingClientRect().top;
      if (nameGone && nextTop <= edge + band.offsetHeight) current = next;
    }
    const id = current.dataset.mesaCat;
    const drifted = catsDrifted && !catsHold;
    if (drifted) catsDrifted = false;
    const same = currentCat === id;
    setActive(id);
    if (drifted && same) centerPill(id, 'smooth');
  }

  function goTo(id) {
    const sec = $('cat-' + id);
    if (!sec || sec.classList.contains('is-hidden')) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = sec.getBoundingClientRect().top + window.scrollY - $('mesa-bar').offsetHeight + 1;
    spyLock = true;
    currentCat = '';
    setActive(id);
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    let timer;
    const done = () => {
      spyLock = false;
      window.removeEventListener('scroll', wait);
    };
    const wait = () => {
      clearTimeout(timer);
      timer = setTimeout(done, 120);
    };
    window.addEventListener('scroll', wait, { passive: true });
    setTimeout(done, 900);
  }

  function both(value) {
    if (!value) return '';
    if (typeof value === 'string') return value;
    return (value.es || '') + ' ' + (value.en || '') + ' ' + (value.fr || '');
  }

  const SEARCH_STOP = {
    a: 1, al: 1, de: 1, del: 1, el: 1, la: 1, las: 1, los: 1, un: 1, una: 1, uno: 1,
    y: 1, o: 1, en: 1, con: 1, por: 1, para: 1, sin: 1, the: 1, and: 1, or: 1, of: 1,
    with: 1, in: 1, on: 1, to: 1, for: 1, le: 1, les: 1, des: 1, du: 1, et: 1, ou: 1,
    au: 1, aux: 1, une: 1
  };
  const SOFT_MIN_TOKEN = 3;
  const SOFT_MIN_WORD_SCORE = 56;
  const SOFT_MIN_TOTAL = 56;
  const SOFT_MAX_RESULTS = 8;

  function searchTokens(str) {
    return norm(str).split(/[^a-z0-9]+/).filter(Boolean);
  }

  function isUsefulToken(word) {
    const w = String(word || '');
    return w.length >= SOFT_MIN_TOKEN && !SEARCH_STOP[w];
  }

  function softQueryWords(words) {
    return words.filter(isUsefulToken);
  }

  function stemWord(word) {
    const w = String(word || '');
    if (w.length > 4 && /(?:es|os|as)$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.charAt(w.length - 1) === 's') return w.slice(0, -1);
    return w;
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    if (Math.abs(m - n) > 2) return 99;
    let prev = new Array(n + 1);
    let curr = new Array(n + 1);
    for (let j = 0; j <= n; j += 1) prev[j] = j;
    for (let i = 1; i <= m; i += 1) {
      curr[0] = i;
      const ca = a.charAt(i - 1);
      for (let j = 1; j <= n; j += 1) {
        const cost = ca === b.charAt(j - 1) ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      const tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return prev[n];
  }

  function wordSoftMatch(queryWord, tokens) {
    const rawQ = String(queryWord || '');
    if (!isUsefulToken(rawQ)) return 0;
    const q = stemWord(rawQ);
    if (!isUsefulToken(q) && q.length < SOFT_MIN_TOKEN) return 0;
    let best = 0;
    for (let i = 0; i < tokens.length; i += 1) {
      const raw = tokens[i];
      if (!isUsefulToken(raw)) continue;
      const t = stemWord(raw);
      if (!isUsefulToken(t) && t.length < SOFT_MIN_TOKEN) continue;
      if (t === q || raw === rawQ) {
        best = Math.max(best, 100);
        continue;
      }
      const shorter = t.length <= q.length ? t : q;
      const longer = t.length <= q.length ? q : t;
      if (shorter.length >= SOFT_MIN_TOKEN && longer.indexOf(shorter) >= 0) {
        const ratio = shorter.length / longer.length;
        if (ratio >= 0.62) best = Math.max(best, 72 + Math.round(ratio * 22));
        continue;
      }
      const maxLen = Math.max(t.length, q.length);
      const maxDist = maxLen <= 4 ? 1 : (maxLen <= 8 ? 1 : 2);
      if (Math.abs(t.length - q.length) <= maxDist) {
        const dist = editDistance(q, t);
        if (dist > 0 && dist <= maxDist && dist / maxLen <= 0.34) {
          best = Math.max(best, 72 - dist * 12);
        }
      }
    }
    return best;
  }

  function allergenHay(item) {
    return (item.allergens || []).map((key) => {
      const row = LEGAL[key];
      return row ? both(row) + ' ' + key : key;
    }).join(' ');
  }

  function itemSearchHay(item, cat) {
    return both(item.name) + ' ' + both(item.desc) + ' ' + both(item.long) + ' ' +
      both(cat.name) + ' ' + both(cat.lead) + ' ' + ((item.tags || []).join(' ')) + ' ' +
      allergenHay(item);
  }

  function exactSearchMatch(words, item) {
    const hay = norm(both(item.name) + ' ' + both(item.desc));
    return words.every((word) => hay.indexOf(word) >= 0);
  }

  function softSearchScore(words, item, cat) {
    const hay = norm(itemSearchHay(item, cat));
    const tokens = searchTokens(hay).filter(isUsefulToken);
    if (!tokens.length) return 0;
    let score = 0;
    for (let i = 0; i < words.length; i += 1) {
      const part = wordSoftMatch(words[i], tokens);
      if (part < SOFT_MIN_WORD_SCORE) return 0;
      score += part;
      if (hay.indexOf(words[i]) >= 0) score += 6;
    }
    const nameTokens = searchTokens(both(item.name)).filter(isUsefulToken);
    let nameHits = 0;
    for (let i = 0; i < words.length; i += 1) {
      if (wordSoftMatch(words[i], nameTokens) >= SOFT_MIN_WORD_SCORE) nameHits += 1;
    }
    if (nameHits === words.length) score += 28;
    else if (nameHits > 0) score += 12;
    return score >= SOFT_MIN_TOTAL * words.length ? score : 0;
  }

  function appendSearchGroups(box, groups) {
    let hits = 0;
    groups.forEach((group) => {
      if (!group.items.length) return;
      box.appendChild(createCatBand(group.cat));
      group.items.forEach((item) => {
        appendDish(box, item);
        hits += 1;
      });
    });
    return hits;
  }

  function renderSearch() {
    const box = $('search-results');
    const words = norm($('q').value.trim()).split(/\s+/).filter(Boolean);
    box.textContent = '';
    /* Soft match / «Resultados compatibles» en Digitalización Total y Básico Plus */
    const softOn = PLAN === 'digitalizacion-total' || PLAN === 'basico-plus';

    if (!words.length) {
      const all = CATS.map((cat) => ({ cat: cat, items: cat.items.slice() }));
      appendSearchGroups(box, all);
      return;
    }

    const exactGroups = [];
    const exactIds = new Set();
    CATS.forEach((cat) => {
      const matched = [];
      cat.items.forEach((item) => {
        if (exactIds.has(item.id)) return;
        if (!exactSearchMatch(words, item)) return;
        exactIds.add(item.id);
        matched.push(item);
      });
      if (matched.length) exactGroups.push({ cat: cat, items: matched });
    });

    if (exactGroups.length) {
      appendSearchGroups(box, exactGroups);
      return;
    }

    if (softOn) {
      const softWords = softQueryWords(words);
      const softGroups = [];
      const softIds = new Set();
      const ranked = [];
      if (softWords.length) {
        CATS.forEach((cat) => {
          cat.items.forEach((item) => {
            if (softIds.has(item.id)) return;
            const score = softSearchScore(softWords, item, cat);
            if (score <= 0) return;
            softIds.add(item.id);
            ranked.push({ cat: cat, item: item, score: score });
          });
        });
      }
      ranked.sort((a, b) => b.score - a.score);
      ranked.slice(0, SOFT_MAX_RESULTS).forEach((row) => {
        let group = softGroups.filter((g) => g.cat.id === row.cat.id)[0];
        if (!group) {
          group = { cat: row.cat, items: [] };
          softGroups.push(group);
        }
        group.items.push(row.item);
      });
      if (softGroups.length) {
        const label = document.createElement('p');
        label.className = 'search-compatible';
        label.textContent = ui('compatible');
        box.appendChild(label);
        appendSearchGroups(box, softGroups);
        return;
      }
    }

    const empty = document.createElement('p');
    empty.className = 'search-empty';
    empty.textContent = ui('empty');
    box.appendChild(empty);
  }

  function toggleSearch(force) {
    const root = $('search-root');
    const open = typeof force === 'boolean' ? force : root.hidden;
    root.hidden = !open;
    document.body.classList.toggle('is-searching', open);
    $('btn-search').setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      setAllergenPanel(false);
      renderSearch();
      $('q').focus();
    } else {
      $('q').value = '';
      $('search-results').textContent = '';
    }
  }

  function lock() {
    scrollY = window.scrollY;
    document.body.classList.add('is-locked');
    document.body.style.top = '-' + scrollY + 'px';
  }

  function unlock() {
    document.body.classList.remove('is-locked');
    document.body.style.top = '';
    window.scrollTo(0, scrollY);
  }

  function rootOf(name) {
    return $(name + '-root');
  }

  function show(name) {
    ['dish', 'sel', 'info', 'review', 'socials'].forEach((other) => {
      if (other !== name && !rootOf(other).hidden) hide(other, true);
    });
    const root = rootOf(name);
    lastFocus = document.activeElement;
    root.hidden = false;
    lock();
    const dialog = root.querySelector('[role="dialog"]');
    if (dialog) dialog.focus();
  }

  function hide(name, keepLock) {
    const root = rootOf(name);
    if (root.hidden) return;
    root.hidden = true;
    if (!keepLock) {
      unlock();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
  }

  function openDish(id) {
    if (!mesaOn('dishDetail')) return;
    const item = ITEMS.get(id);
    if (!item) return;
    const line = cart.get(id);
    draft = {
      id: id,
      variantId: line ? line.variantId : (item.variants[0] ? item.variants[0].id : null),
      extras: line ? line.extras.slice() : []
    };
    renderDish();
    show('dish');
  }

  function renderDish() {
    const item = ITEMS.get(draft.id);
    const names = item.allergens.map(legalName).filter(Boolean);
    const shown = unitPrice(item, draft);
    let variants = '';
    if (item.variants.length) {
      variants = '<h3 class="block-title">' + esc(ui('variant')) + '</h3><div class="opts">' +
        item.variants.map((variant) => {
          const amount = variant.price == null ? item.price : variant.price;
          const on = variant.id === draft.variantId;
          return '<button type="button" class="opt" data-variant="' + esc(variant.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '"><span>' +
            esc(L(variant.name)) + '</span><b>' + esc(formatMoney(amount)) + '</b></button>';
        }).join('') + '</div>';
    }
    let extras = '';
    if (item.extras.length) {
      extras = '<h3 class="block-title">' + esc(ui('extras')) + '</h3><div class="opts">' +
        item.extras.map((extra) => {
          const on = draft.extras.indexOf(extra.id) >= 0;
          return '<button type="button" class="opt" data-extra="' + esc(extra.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '"><span>' +
            esc(L(extra.name)) + '</span><b>+' + esc(formatMoney(extra.price)) + '</b></button>';
        }).join('') + '</div>';
    }
    const allergenBlock = names.length
      ? '<h3 class="block-title">' + esc(ui('allergens')) + '</h3><p class="sheet-copy">' + esc(ui('contains') + ' ' + joinList(names)) + '.</p><ul class="alg-list">' +
        item.allergens.map((key) => '<li>' + allergenIcon(key) + '<span>' + esc(legalName(key)) + '</span></li>').join('') + '</ul>'
      : '<h3 class="block-title">' + esc(ui('allergens')) + '</h3><p class="sheet-copy">' + esc(ui('none')) + '</p>';
    const breakdown = item.extras.map((extra) => L(extra.name) + ': ' + formatMoney(extra.price)).join(' · ');
    const photo = item.image
      ? '<div class="sheet-photo" role="img" aria-label="' + esc(L(item.name)) + '" style="background-image:url(&quot;' + esc(item.image) + '&quot;)"></div>'
      : '';
    const cta = mesaOn('selection')
      ? '<div class="sheet-cta"><button type="button" id="dish-add">' + esc(ui('add')) + '</button></div>'
      : '';
    $('dish-root').querySelector('.sheet').innerHTML =
      '<button type="button" class="sheet-x" data-close="dish" aria-label="' + esc(ui('close')) + '">' + closeSvg() + '</button>' +
      photo +
      '<div class="sheet-body">' +
        '<h2 id="dish-title">' + esc(L(item.name)) + '</h2>' +
        '<p class="sheet-price">' + esc(formatMoney(shown)) + (breakdown ? ' · ' + esc(breakdown) : '') + '</p>' +
        '<p class="sheet-copy">' + esc(L(item.long)) + '</p>' +
        variants + extras + allergenBlock +
      '</div>' +
      cta;
  }

  function addDraft() {
    if (!mesaOn('selection')) return;
    const item = ITEMS.get(draft.id);
    const line = cart.get(draft.id) || emptyLine(item);
    line.qty += 1;
    line.variantId = draft.variantId;
    line.extras = draft.extras.slice();
    cart.set(draft.id, line);
    hide('dish');
    patchSlots();
  }

  function renderSelection() {
    const rows = [];
    cart.forEach((line, id) => {
      const item = ITEMS.get(id);
      const variant = variantOf(item, line.variantId);
      const extraNames = item.extras.filter((extra) => line.extras.indexOf(extra.id) >= 0).map((extra) => L(extra.name));
      const meta = [variant ? L(variant.name) : ''].concat(extraNames).filter(Boolean).join(' · ');
      rows.push('<li><div class="sel-copy"><p class="sel-name">' + esc(L(item.name)) + '</p>' +
        (meta ? '<p class="sel-meta">' + esc(meta) + '</p>' : '') +
        '<p class="sel-price">' + esc(formatMoney(unitPrice(item, line) * line.qty)) + '</p></div>' +
        qtyControl(item, line.qty, true) + '</li>');
    });
    $('sel-root').querySelector('.sheet').innerHTML =
      '<div class="handle" role="button" aria-label="' + esc(ui('drag')) + '"></div>' +
      '<header class="sheet-head"><h2 id="sel-title">' + esc(ui('mine')) + '</h2><p>' + esc(ui('sub')) + '</p></header>' +
      '<ul class="sel-list">' + rows.join('') + '</ul>' +
      '<div class="sel-total"><span>' + esc(ui('total')) + '</span><strong>' + esc(formatMoney(totalMoney())) + '</strong></div>' +
      '<div class="sel-actions"><button type="button" class="btn-clear" id="sel-clear">' + trashSvg() + esc(ui('clear')) + '</button>' +
      '<button type="button" class="btn-close" data-close="sel">' + esc(ui('close')) + '</button></div>';
  }

  function addressLine() {
    if (D.business.addressLine) return D.business.addressLine;
    const addr = D.business.address;
    return L(addr.street) + ', ' + addr.postalCode + ' ' + addr.city + ', ' + ui('spain');
  }

  let socialsFrom = null;
  const SOCIAL_DEMO_KEYS = {
    instagram: 'socialInstagram',
    facebook: 'socialFacebook',
    x: 'socialX',
    tiktok: 'socialTiktok'
  };

  function ensureDemoActionNote() {
    let note = $('demo-action-note');
    if (note) return note;
    note = document.createElement('p');
    note.id = 'demo-action-note';
    note.hidden = true;
    note.setAttribute('role', 'status');
    note.setAttribute('aria-live', 'polite');
    document.body.appendChild(note);
    return note;
  }

  function showDemoNote(key) {
    const note = ensureDemoActionNote();
    if (!note) return;
    note.textContent = ui(key);
    note.hidden = false;
    clearTimeout(showDemoNote.timer);
    showDemoNote.timer = setTimeout(() => { note.hidden = true; }, 3800);
  }

  function showShareNote(text) {
    const note = ensureDemoActionNote();
    if (!note) return;
    note.textContent = text;
    note.hidden = false;
    clearTimeout(showDemoNote.timer);
    showDemoNote.timer = setTimeout(() => { note.hidden = true; }, 2200);
  }

  function copyTextFallback(value) {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    area.remove();
    return ok;
  }

  async function copyMesaUrl(url) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        return true;
      }
    } catch (e) { /* fallback below */ }
    return copyTextFallback(url);
  }

  async function shareMesaUrl() {
    const title = D.business.name || document.title;
    const url = window.location.href;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: title, text: title, url: url });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    const copied = await copyMesaUrl(url);
    if (copied) showShareNote(ui('linkCopied'));
  }

  function renderSocials() {
    const chev = '<span class="chev" aria-hidden="true">›</span>';
    const row = (key, label) =>
      '<button type="button" class="irow" data-social="' + key + '"><span><strong>' + esc(label) + '</strong></span>' + chev + '</button>';
    const hint = (isDemoSite() && PLAN !== 'basico')
      ? '<p class="socials-demo-hint">' + esc(ui('socialsDemoHint')) + '</p>'
      : '';
    $('socials-root').querySelector('.sheet-full').innerHTML =
      '<div class="rev-bar"><h2 id="soc-title">' + esc(ui('socials')) + '</h2><button type="button" class="soc-x" data-socials-back aria-label="' + esc(ui('close')) + '">' + closeSvg() + '</button></div>' +
      hint +
      row('instagram', 'Instagram') + row('facebook', 'Facebook') + row('x', 'X') + row('tiktok', 'TikTok');
  }

  function placeMesaSocials() {
    const hero = document.querySelector('.hero');
    const top = hero ? Math.max(0, hero.getBoundingClientRect().bottom) : 0;
    document.documentElement.style.setProperty('--socials-top', top + 'px');
  }

  function mesaSocialsPane() {
    const root = $('socials-root');
    return root ? root.querySelector('.sheet-full') : null;
  }

  function maxMesaSocialsScroll(pane) {
    if (!pane) return 0;
    const tiktok = pane.querySelector('[data-social="tiktok"]');
    if (!tiktok) return Math.max(0, pane.scrollHeight - pane.clientHeight);
    const paneRect = pane.getBoundingClientRect();
    const tiktokRect = tiktok.getBoundingClientRect();
    const tiktokBottom = tiktokRect.bottom - paneRect.top + pane.scrollTop;
    return Math.max(0, Math.ceil(tiktokBottom - pane.clientHeight));
  }

  function clampMesaSocialsScroll() {
    const pane = mesaSocialsPane();
    if (!pane) return;
    const max = maxMesaSocialsScroll(pane);
    if (pane.scrollTop > max) pane.scrollTop = max;
    if (pane.scrollTop < 0) pane.scrollTop = 0;
  }

  function openSocials(from) {
    socialsFrom = from || null;
    renderSocials();
    show('socials');
    placeMesaSocials();
    const pane = mesaSocialsPane();
    if (pane) pane.scrollTop = 0;
    clampMesaSocialsScroll();
  }

  function waOutlineSvg() {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.35 12.75L3.5 20.5l4.4-1.15A8.5 8.5 0 1 0 12 3.5z"/><path d="M9.55 8.8c.2-.45.42-.5.72-.5h.52c.2 0 .42.05.52.42l.68 1.65c.08.22 0 .42-.14.58l-.34.38c-.12.14-.22.32-.1.52.28.5 1 1.4 1.9 1.88.22.12.42.1.56-.12l.38-.48c.14-.18.36-.22.56-.12l1.52.72c.24.12.4.32.34.58-.18.55-1.02 1.2-1.55 1.28-.42.08-.95.08-1.62-.18a7.6 7.6 0 0 1-3.35-2.32 7.8 7.8 0 0 1-1.82-2.95c-.2-.58.05-1.12.38-1.48z"/></svg>';
  }

  function renderInfo() {
    const waPhone = cleanPhone(D.business.whatsapp || D.business.phone);
    const waRow = waPhone
      ? '<a class="irow" href="' + esc(whatsappHref()) + '" target="_blank" rel="noopener">' + waOutlineSvg() +
        '<span><strong>' + esc(ui('whatsapp')) + '</strong><small>' + esc(D.business.phoneDisplay || waPhone) + '</small></span><span class="chev" aria-hidden="true">›</span></a>'
      : '';
    const socialsRow = PLAN === 'basico'
      ? ''
      : '<button type="button" class="irow" data-open-socials><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="6.5" cy="12" r="2.1"/><circle cx="17.5" cy="6.5" r="2.1"/><circle cx="17.5" cy="17.5" r="2.1"/><path stroke-linecap="round" d="M8.4 11.1 15.4 7.4M8.5 12.9l6.9 3.6"/></svg>' +
        '<span><strong>' + esc(ui('socials')) + '</strong><small>' + esc(ui('socialsHint')) + '</small></span><span class="chev" aria-hidden="true">›</span></button>';
    const mapsUrl = isDemoSite() ? '' : mapsExternalUrl();
    const mapsRow = mapsUrl
      ? '<a class="irow" href="' + esc(mapsUrl) + '" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.15"/></svg>' +
        '<span><strong>' + esc(ui('openInMaps')) + '</strong><small>' + esc(addressLine()) + '</small></span><span class="chev" aria-hidden="true">›</span></a>'
      : '<div class="irow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.15"/></svg>' +
        '<span><strong>' + esc(ui('address')) + '</strong><small>' + esc(addressLine()) + '</small></span></div>';
    const heroSrc = D.images.hero || (window.VISIWEB_ASSET ? window.VISIWEB_ASSET('demo/fachada.webp') : '');
    const mapMedia = mapsUrl
      ? '<a class="map-wrap-link" href="' + esc(mapsUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(ui('openInMaps')) + '"><img src="' + esc(heroSrc) + '" alt="' + esc(D.business.name || '') + '"><span class="pin" aria-hidden="true"></span></a>'
      : '<div class="map-wrap-static"><img src="' + esc(heroSrc) + '" alt="' + esc(D.business.name || '') + '"><span class="pin" aria-hidden="true"></span></div>';
    $('info-root').querySelector('.sheet').innerHTML =
      '<div class="map-wrap">' + mapMedia +
      '<button type="button" class="sheet-x" data-close="info" aria-label="' + esc(ui('close')) + '">' + closeSvg() + '</button></div>' +
      '<a class="irow" href="tel:' + esc(D.business.phone) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.6 10.8a12.8 12.8 0 0 0 5.6 5.6l2-2a1 1 0 0 1 1-.2 9.6 9.6 0 0 0 3.5.6 1 1 0 0 1 1 1V19a1 1 0 0 1-1 1A17 17 0 0 1 4 6a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1 9.6 9.6 0 0 0 .6 3.5 1 1 0 0 1-.2 1l-2 2z"/></svg>' +
      '<span><strong>' + esc(ui('phone')) + '</strong><small>' + esc(D.business.phoneDisplay) + '</small></span><span class="chev" aria-hidden="true">›</span></a>' +
      waRow +
      mapsRow +
      socialsRow;
  }

  function renderFoot() {
    const call = $('mesa-call');
    const wa = $('mesa-wa');
    const notice = $('mesa-legal-notice');
    const privacy = $('mesa-legal-privacy');
    const cookies = $('mesa-legal-cookies');
    const legalNav = document.querySelector('.mesa-legal');
    const barCall = $('mesa-bar-call');
    const barReserve = $('mesa-bar-reserve');
    const quickBar = $('mesa-quick-bar');
    const telHref = D.business.phone ? ('tel:' + String(D.business.phone).replace(/\s/g, '')) : '#';
    if (call) {
      call.href = telHref;
      call.textContent = ui('call');
    }
    if (wa) {
      wa.href = whatsappHref();
      wa.textContent = ui('whatsapp');
      wa.hidden = !cleanPhone(D.business.whatsapp || D.business.phone);
    }
    if (notice) {
      notice.href = '#';
      notice.setAttribute('data-legal', 'notice');
      notice.textContent = ui('legalNotice');
    }
    if (privacy) {
      privacy.href = '#';
      privacy.setAttribute('data-legal', 'privacy');
      privacy.textContent = ui('privacy');
    }
    if (cookies) {
      cookies.href = '#';
      cookies.setAttribute('data-legal', 'cookies');
      cookies.textContent = ui('cookies');
    }
    if (legalModalKey) openLegalModal(legalModalKey);
    if (legalNav) legalNav.setAttribute('aria-label', ui('legalNav'));
    const useQuickBar = PLAN === 'basico' || PLAN === 'basico-plus';
    if (quickBar) {
      quickBar.hidden = !useQuickBar;
      quickBar.setAttribute('aria-label', ui('quickActions'));
    }
    if (barCall) {
      barCall.href = telHref;
      const callLabel = $('mesa-bar-call-label');
      if (callLabel) callLabel.textContent = ui('call');
      else barCall.textContent = ui('call');
    }
    if (barReserve) {
      barReserve.href = whatsappHref();
      barReserve.target = '_blank';
      barReserve.rel = 'noopener';
      barReserve.textContent = ui('reserve');
    }
    const actions = $('mesa-reserve') || document.querySelector('.mesa-actions');
    if (actions) actions.hidden = useQuickBar || PLAN === 'digitalizacion-total';
  }

  const SAMPLE_REVIEWS = [
    {
      name: 'Laura Benítez', color: '#7c4a2d', rating: 5,
      when: { es: 'hace 4 días', fr: 'il y a 4 jours', en: '4 days ago' },
      text: { es: 'He ido a comer con mi madre. Huevos rotos y media ración de croquetas, que al final nos hemos acabado entera. El huevo estaba líquido y el jamón no era la loncha gruesa de siempre. Con dos cañas nos hemos dejado 31 €. La cuenta nos la han traído cuando la hemos pedido, no a mitad del café.', fr: 'Je suis allée déjeuner avec ma mère. Huevos rotos et une demi-portion de croquettes, que nous avons finie. Le jaune était coulant et le jambon était fin, pas la tranche épaisse habituelle. Avec deux bières, 31 €. L’addition est arrivée quand nous l’avons demandée, pas au milieu du café.', en: 'I went for lunch with my mother. Huevos rotos and half a portion of croquettes, which we finished. The yolk was still runny and the ham was cut thin, not the usual thick slab. Two beers and the bill was €31. They brought it when we asked, not halfway through the coffee.' }
    },
    {
      name: 'Miguel Ángel R.', color: '#3f3f46', rating: 4,
      when: { es: 'hace 2 semanas', fr: 'il y a 2 semaines', en: '2 weeks ago' },
      text: { es: 'La caña sale helada y eso en esta zona ya es mucho. El viernes a las dos había gente de pie en la barra y en la terraza tardaron un rato en tomarnos nota. Las bravas bien. El alioli, un poco fuerte para mi gusto. Entre semana se está más a gusto.', fr: 'La bière arrive glacée, et dans ce quartier ce n’est déjà pas rien. Vendredi à deux heures, il y avait du monde debout au bar, et en terrasse ils ont mis un moment à prendre la commande. Les bravas étaient bonnes. L’aïoli, un peu trop fort pour moi. En semaine, on est plus à l’aise.', en: 'The beer arrives properly cold, which around here is already something. On Friday at two there were people standing at the bar, and they took a while to get to us on the terrace. The bravas were good. The aioli was a bit much for me. Weekdays are more comfortable.' }
    },
    {
      name: 'Sofía Romero', color: '#9a3412', rating: 5,
      when: { es: 'hace un mes', fr: 'il y a un mois', en: 'a month ago' },
      text: { es: 'Cumpleaños de mi suegro, siete. Pedí mesa en el salón de atrás y nos la respetaron. El pan lo iban reponiendo sin tener que avisar. Lo que más gustó fueron el lomo de orza y los pimientos de Padrón. El pan va a 1,20 por persona y viene puesto en la carta, así que no te enteras al pagar.', fr: 'Anniversaire de mon beau-père, à sept. J’avais demandé la salle du fond et ils ont tenu la table. Ils ont remis du pain sans qu’on ait à le demander. Ce qui a le plus plu : le lomo confit et les piments de Padrón. Le pain est à 1,20 € par personne et c’est indiqué sur la carte, donc pas de surprise à l’addition.', en: 'My father-in-law’s birthday, seven of us. I asked for the back dining room and they kept the table. They refilled the bread without us having to wave. The confit pork and the Padrón peppers went first. Bread is €1.20 a head and it is on the menu, so it is not a surprise when you pay.' }
    },
    {
      name: 'Pedro L.', color: '#44403c', rating: 3,
      when: { es: 'hace 2 meses', fr: 'il y a 2 mois', en: '2 months ago' },
      text: { es: 'La comida no está mal. Lo que me echó para atrás fue la mesa: sábado a las nueve y media, justo en la puerta, y cada vez que entraba alguien nos caía el aire. El salmón venía en su punto. Las verduras, sosas. Si reserváis, pedid dentro.', fr: 'La cuisine n’est pas mauvaise. Ce qui m’a gâché le moment, c’est la table : samedi à vingt et une heures trente, juste à la porte, et à chaque entrée on prenait un courant d’air. Le saumon était à point. Les légumes, fades. Si vous réservez, demandez à l’intérieur.', en: 'The food is fine. What put me off was the table: Saturday at half past nine, right by the door, and every time someone came in we got a draught. The salmon was cooked properly. The vegetables needed salt. If you book, ask to sit inside.' }
    },
    {
      name: 'Ana Castillo', color: '#57534e', rating: 5,
      when: { es: 'ayer', fr: 'hier', en: 'yesterday' },
      text: { es: 'Bajo casi todos los martes al menú porque trabajo aquí al lado, en Valdavia. Hoy lentejas y merluza, café incluido, 13,50. No es un sitio para impresionar a nadie. Es el sitio al que traes a alguien y comes bien sin mirar el móvil para ver la cuenta.', fr: 'Je descends presque tous les mardis pour le menu du jour : je travaille juste à côté, à Valdavia. Aujourd’hui lentilles et merlu, café compris, 13,50 €. Ce n’est pas un endroit pour impressionner. C’est celui où l’on amène quelqu’un pour bien manger sans regarder la note sur le téléphone.', en: 'I come most Tuesdays for the set menu because I work next door, in Valdavia. Today it was lentils and hake, coffee included, €13.50. This is not a place you take someone to impress them. It is the place you take someone when you want to eat well and not check the bill on your phone.' }
    },
    {
      name: 'Iker M.', color: '#1c1917', rating: 5,
      when: { es: 'hace 6 días', fr: 'il y a 6 jours', en: '6 days ago' },
      text: { es: 'Vermut de grifo, naranja, aceituna y una tosta de gulas en la barra. Veinte minutos y nadie me ha dado conversación de más. El chico apunta en papel, que se agradece. Las gulas llevaban ajo de verdad, no de bote dulce.', fr: 'Vermouth au fût, orange, olive et un toast de gulas au bar. Vingt minutes, et personne ne m’a forcé la conversation. Le garçon note sur papier, ce qui fait plaisir. Les gulas avaient de l’ail vrai, pas celui du bocal sucré.', en: 'Vermouth on tap, orange, an olive, and garlic baby-eel toast at the bar. Twenty minutes and nobody tried to make conversation. The guy writes the order on paper, which I like. Real garlic, not the sweet jar kind.' }
    },
    {
      name: 'Beatriz N.', color: '#78716c', rating: 4,
      when: { es: 'hace 3 semanas', fr: 'il y a 3 semaines', en: '3 weeks ago' },
      text: { es: 'Fuimos con nuestra hija de ocho años. La tortilla se la pusieron sin cebolla y no pusieron mala cara. Las costillas bien, con el glaseado justo, no esa salsa que empacha. El baño de hombres pedía una limpieza. Lo demás, correcto.', fr: 'Nous sommes venus avec notre fille de huit ans. Ils ont fait la tortilla sans oignon, sans faire la tête. Les travers étaient bons, avec un glaçage juste, pas cette sauce trop lourde. Les toilettes des hommes auraient mérité un coup de propre. Pour le reste, correct.', en: 'We went with our eight-year-old. They made the tortilla without onion and did not make a fuss. The ribs were good, glazed but not sticky. The men’s toilet needed a clean. Everything else was fine.' }
    },
    {
      name: 'Jorge Salas', color: '#92400e', rating: 5,
      when: { es: 'hace 5 días', fr: 'il y a 5 jours', en: '5 days ago' },
      text: { es: 'Calamares nada más abrir, sobre las ocho menos veinte. El aceite no sabía a usado y el limón venía en un gajo aparte. Para lo que hay abierto en Alcobendas a esa hora, me quedo con este.', fr: 'Des calamars juste à l’ouverture, vers vingt heures moins vingt. L’huile ne goûtait pas le recyclé et le citron arrivait en quartier à part. Pour ce qui est ouvert à Alcobendas à cette heure-là, je reviens ici.', en: 'Squid just after they opened, around twenty to eight. The oil did not taste used and the lemon came on the side. For what is open in Alcobendas at that hour, this is the one I come back to.' }
    },
    {
      name: 'Rosa D.', color: '#a16207', rating: 5,
      when: { es: 'hace 3 días', fr: 'il y a 3 jours', en: '3 days ago' },
      text: { es: 'Caña doble y bravas. Igual que la última vez. Para mí con eso basta.', fr: 'Double pression et bravas. Pareil que la dernière fois. Pour moi, ça suffit.', en: 'A double beer and bravas. Same as last time. That is enough for me.' }
    }
  ];

  function starRow(n) {
    let html = '<span class="rev-stars" aria-label="' + n + ' / 5">';
    for (let i = 1; i <= 5; i += 1) {
      html += '<svg class="' + (i <= n ? 'on' : '') + '" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3.2 14.7 8.7l6 .9-4.4 4.2 1 6L12 17.8 6.7 20.8l1-6L3.3 9.6l6-.9L12 3.2z"/></svg>';
    }
    return html + '</span>';
  }

  function renderReviewsList() {
    const dialog = $('review-root').querySelector('.sheet-full');
    const score = D.reviews.score.toLocaleString(lang === 'en' ? 'en-GB' : (lang === 'fr' ? 'fr-FR' : 'es-ES'), {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    });
    dialog.innerHTML =
      '<div class="rev-bar"><button type="button" class="back" data-close="review" aria-label="' + esc(ui('back')) + '">←</button><h2 id="rev-title">' + esc(ui('reviewsTitle')) + '</h2><span style="width:40px"></span></div>' +
      '<div class="rev-sum"><strong>' + esc(score) + '</strong>' + starRow(5) +
      '<p>' + esc(ui('excellent')) + ' · ' + D.reviews.count + ' ' + esc(ui('reviews')) + '</p>' +
      (isDemoSite() && !window.VISIWEB_RESTAURANT_SLUG
        ? '<p class="rev-sample">' + esc(ui('reviewsSample')) + '</p>'
        : '') +
      '</div>' +
      '<div class="rev-feed">' + (window.VISIWEB_RESTAURANT_SLUG ? [] : SAMPLE_REVIEWS).map((item) => (
        '<article class="rev-item"><div class="rev-who"><span class="avatar" style="background:' + item.color + '">' + esc(item.name.trim().charAt(0)) + '</span><div><strong>' + esc(item.name) + '</strong><span class="rev-meta">' + starRow(item.rating) + '<time>' + esc(item.when[lang] || item.when.es) + '</time></span></div></div><p>' + esc(item.text[lang] || item.text.es) + '</p></article>'
      )).join('') + '</div>';
  }

  function starSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2 14.7 8.7l6 .9-4.4 4.2 1 6L12 17.8 6.7 20.8l1-6L3.3 9.6l6-.9L12 3.2z"/></svg>';
  }

  function starsHtml(group, value, mini) {
    let html = '<div role="radiogroup" aria-label="' + esc(ui(group === 'overall' ? 'rate' : group)) + '">';
    const cls = mini ? 'mini-star' : 'star';
    for (let i = 1; i <= 5; i += 1) {
      html += '<button type="button" class="' + cls + '" role="radio" data-group="' + group + '" data-star="' + i + '" aria-checked="' + (i <= value ? 'true' : 'false') + '" aria-label="' + i + '"></button>';
    }
    return html + '</div>';
  }

  function renderReview() {
    const dialog = $('review-root').querySelector('.sheet-full');
    if (review.done) {
      dialog.innerHTML = '<div class="thanks"><h2 id="rev-title">' + esc(ui('thanksTitle')) + '</h2><p>' + esc(ui('thanks')) + '</p>' +
        '<button type="button" class="btn-close" data-close="review">' + esc(ui('close')) + '</button></div>';
      return;
    }
    const groups = ['comida', 'servicio', 'ambiente'];
    dialog.innerHTML =
      '<div class="rev-bar"><button type="button" class="back" data-close="review" aria-label="' + esc(ui('back')) + '">←</button><h2 id="rev-title">' + esc(D.business.name) + '</h2><span style="width:40px"></span></div>' +
      '<div class="who"><span class="avatar" aria-hidden="true">D</span><span><strong>Diego</strong><small>' + esc(ui('sharing')) + '</small></span></div>' +
      '<div class="stars">' + starsHtml('overall', review.overall, false).replace('<div role="radiogroup" aria-label="' + esc(ui('rate')) + '">', '').replace('</div>', '') + '</div>' +
      groups.map((group) => '<div class="subrate"><span>' + esc(ui(group)) + '</span>' + starsHtml(group, review[group], true) + '</div>').join('') +
      '<textarea id="rev-text" class="rev-text" placeholder="' + esc(ui('details')) + '">' + esc(review.text) + '</textarea>' +
      '<button type="button" class="add-photo" id="rev-photo">' + esc(ui('photos')) + '</button>' +
      '<input id="rev-file" type="file" accept="image/*" multiple hidden>' +
      (review.photos.length ? '<div class="thumbs">' + review.photos.map((photo, index) => '<img src="' + esc(photo.url) + '" alt="" data-drop-photo="' + index + '">').join('') + '</div>' : '') +
      '<p class="ask">' + esc(ui('ordered')) + '</p><div class="meals">' +
      ui('meals').map((meal) => '<button type="button" class="meal" data-meal="' + esc(meal) + '" aria-pressed="' + (review.meal === meal ? 'true' : 'false') + '">' + esc(meal) + '</button>').join('') +
      '</div><button type="button" class="pub" id="rev-pub"' + (review.overall ? '' : ' disabled') + '>' + esc(ui('publish')) + '</button>';
    const box = dialog.querySelector('.stars');
    box.setAttribute('role', 'radiogroup');
    box.setAttribute('aria-label', ui('rate'));
    box.querySelectorAll('[data-star]').forEach((btn) => {
      btn.innerHTML = starSvg();
    });
    dialog.querySelectorAll('.mini-star').forEach((btn) => { btn.innerHTML = starSvg(); });
  }

  let rateNote = false;

  function renderRateNote() {
    const dialog = $('review-root').querySelector('.sheet-full');
    dialog.innerHTML = '<div class="thanks"><h2 id="rev-title">' + esc(ui('rate')) + '</h2><p>' + esc(ui('rateNote')) + '</p>' +
      '<button type="button" class="btn-close" data-close="review">' + esc(ui('close')) + '</button></div>';
  }

  function openRateNote() {
    rateNote = true;
    renderRateNote();
    show('review');
  }

  function openReview() {
    rateNote = false;
    renderReviewsList();
    show('review');
  }

  function paint() {
    applyMesaFeatures();
    renderIntro();
    renderMenu();
    renderFoot();
    updateDock();
    if (!$('dish-root').hidden && draft) renderDish();
    if (!$('sel-root').hidden) renderSelection();
    if (!$('info-root').hidden) renderInfo();
    if (!$('socials-root').hidden) renderSocials();
    if (!$('review-root').hidden) {
      if (rateNote) renderRateNote();
      else renderReviewsList();
    }
    if (window.VisiwebDesign && window.VisiwebDesign.markElements) window.VisiwebDesign.markElements();
  }

  function setLang(next, opts) {
    const code = String(next || '').toLowerCase();
    const allowed = allowedLangs();
    const fromParent = !!(opts && (opts.fromParent || opts.silent));
    if (!code || code === lang || allowed.indexOf(code) < 0) return;
    lang = code;
    writeLang(code);
    if (!fromParent) notifyParentLang(code);
    const q = $('q').value;
    const searchOpen = !$('search-root').hidden;
    paint();
    if (!searchOpen) return;
    $('search-root').hidden = false;
    document.body.classList.add('is-searching');
    $('btn-search').setAttribute('aria-expanded', 'true');
    $('q').value = q;
    renderSearch();
  }

  let langAnimating = false;

  function closeLangMenu() {
    const btn = $('btn-lang');
    const menu = $('lang-menu');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (menu) menu.hidden = true;
  }

  function openLangMenu() {
    const btn = $('btn-lang');
    const menu = $('lang-menu');
    if (!btn || !menu) return;
    const allowed = allowedLangs();
    menu.innerHTML = '';
    allowed.forEach((code) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'lang-menu-option';
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', code === lang ? 'true' : 'false');
      option.dataset.lang = code;
      option.innerHTML = '<span>' + esc(LANG_MENU_LABELS[code] || code.toUpperCase()) + '</span><span class="lang-check" aria-hidden="true">✓</span>';
      option.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        closeLangMenu();
        if (code !== lang) setLang(code);
        else actualizarBotonIdioma();
      });
      menu.appendChild(option);
    });
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
  }

  function syncLangSwitchMode() {
    const btn = $('btn-lang');
    const caret = $('lang-caret');
    const menu = $('lang-menu');
    const dropdown = allowedLangs().length >= 3;
    if (btn) {
      btn.classList.toggle('has-menu', dropdown);
      btn.setAttribute('aria-haspopup', dropdown ? 'listbox' : 'false');
      if (!dropdown) btn.setAttribute('aria-expanded', 'false');
    }
    if (caret) caret.hidden = !dropdown;
    if (menu && !dropdown) menu.hidden = true;
  }

  function actualizarBotonIdioma() {
    const btnText = $('lang-text');
    if (btnText && !langAnimating) {
      // Solo el código de idioma; el chevrón (#lang-caret) es hermano y no se toca
      btnText.textContent = lang.toUpperCase();
      btnText.classList.remove('slide-out-up', 'slide-in-bottom');
    }
    syncLangSwitchMode();
  }

  function cycleIdioma() {
    if (langAnimating) return;
    const allowed = allowedLangs();
    if (allowed.length < 2) return;
    const textEl = $('lang-text');
    const idx = Math.max(0, allowed.indexOf(lang));
    const nextLang = allowed[(idx + 1) % allowed.length];
    const nextCode = nextLang.toUpperCase();
    const greeting = LANG_GREETING[nextLang] || nextCode;
    if (!textEl) {
      setLang(nextLang);
      return;
    }
    langAnimating = true;
    textEl.classList.add('slide-out-up');
    setTimeout(() => {
      textEl.textContent = greeting;
      textEl.classList.remove('slide-out-up');
      textEl.classList.add('slide-in-bottom');
      void textEl.offsetWidth;
      textEl.classList.remove('slide-in-bottom');
      setLang(nextLang);
      setTimeout(() => {
        textEl.classList.add('slide-out-up');
        setTimeout(() => {
          textEl.textContent = nextCode;
          textEl.classList.remove('slide-out-up');
          textEl.classList.add('slide-in-bottom');
          void textEl.offsetWidth;
          textEl.classList.remove('slide-in-bottom');
          langAnimating = false;
          syncLangSwitchMode();
        }, 200);
      }, 700);
    }, 200);
  }

  function toggleIdioma(event) {
    if (event) event.stopPropagation();
    if (langAnimating) return;
    const allowed = allowedLangs();
    if (allowed.length < 2) return;
    if (allowed.length >= 3) {
      const menu = $('lang-menu');
      if (menu && !menu.hidden) closeLangMenu();
      else openLangMenu();
      return;
    }
    closeLangMenu();
    cycleIdioma();
  }

  $('btn-lang').addEventListener('click', toggleIdioma);
  document.addEventListener('click', (event) => {
    const switcher = $('lang-switch');
    if (!switcher || switcher.contains(event.target)) return;
    closeLangMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const menu = $('lang-menu');
    if (!menu || menu.hidden) return;
    closeLangMenu();
  });
  $('btn-search').addEventListener('click', () => toggleSearch());
  $('search-back').addEventListener('click', () => toggleSearch(false));
  $('q').addEventListener('input', renderSearch);
  $('open-reviews').addEventListener('click', openReview);
  $('dock-rate').addEventListener('click', openRateNote);
  $('dock-rate-mini').addEventListener('click', openRateNote);
  $('open-info').addEventListener('click', () => { renderInfo(); show('info'); });
  $('dock-mine').addEventListener('click', () => { renderSelection(); show('sel'); });
  const mesaShare = $('mesa-share');
  if (mesaShare) mesaShare.addEventListener('click', () => { shareMesaUrl(); });

  (function bindSelDrag() {
    const sheet = $('sel-root').querySelector('.sheet');
    let startY = 0;
    let dragging = false;

    function resetSheet() {
      sheet.style.transition = '';
      sheet.style.transform = '';
      sheet.style.animation = '';
    }

    function settle(close) {
      sheet.style.transition = 'transform .22s ease';
      sheet.style.transform = close ? 'translateY(110%)' : 'translateY(0)';
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        sheet.removeEventListener('transitionend', finish);
        if (close) {
          hide('sel');
          requestAnimationFrame(resetSheet);
        } else resetSheet();
      };
      sheet.addEventListener('transitionend', finish);
      setTimeout(finish, 280);
    }

    sheet.addEventListener('pointerdown', (event) => {
      if (!event.target.closest('.handle')) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      dragging = true;
      startY = event.clientY;
      sheet.style.animation = 'none';
      sheet.style.transition = 'none';
      sheet.setPointerCapture(event.pointerId);
    });
    sheet.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      const dy = Math.max(0, event.clientY - startY);
      sheet.style.transform = 'translateY(' + dy + 'px)';
    });
    function endDrag(event) {
      if (!dragging) return;
      dragging = false;
      const dy = Math.max(0, event.clientY - startY);
      settle(dy > 72);
    }
    sheet.addEventListener('pointerup', endDrag);
    sheet.addEventListener('pointercancel', endDrag);
  })();

  function placeAllergenPanel() {
    const panel = $('mesa-filter');
    const view = window.visualViewport;
    const viewH = view ? view.height : window.innerHeight;
    const viewTop = view ? view.offsetTop : 0;
    panel.style.top = '0px';
    const top = viewTop + Math.max(16, Math.round((viewH - panel.offsetHeight) / 2));
    panel.style.top = top + 'px';
  }

  function setAllergenPanel(open) {
    const root = $('mesa-filter-root');
    const btn = $('mesa-allergens');
    if (open && root.parentElement !== document.body) document.body.appendChild(root);
    root.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) placeAllergenPanel();
  }

  $('mesa-allergens').addEventListener('click', () => {
    setAllergenPanel($('mesa-filter-root').hidden);
  });
  $('mesa-filter-backdrop').addEventListener('click', () => setAllergenPanel(false));
  $('mesa-filter-close').addEventListener('click', () => setAllergenPanel(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('mesa-filter-root').hidden) setAllergenPanel(false);
  });
  $('mesa-filter-list').addEventListener('click', (event) => {
    const chip = event.target.closest('[data-filter]');
    if (!chip) return;
    const key = chip.dataset.filter;
    if (allergenFilters.has(key)) allergenFilters.delete(key);
    else allergenFilters.add(key);
    chip.setAttribute('aria-pressed', allergenFilters.has(key) ? 'true' : 'false');
    applyAllergenFilter();
  });
  $('mesa-filter-clear').addEventListener('click', () => {
    allergenFilters.clear();
    $('mesa-filter-list').querySelectorAll('[data-filter]').forEach((chip) => {
      chip.setAttribute('aria-pressed', 'false');
    });
    applyAllergenFilter();
  });

  (function bindCatsDrag() {
    const row = $('mesa-cats');
    let dragPointer = 0;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let dragMoved = false;

    function endMouseDrag() {
      catsHold = false;
      dragPointer = 0;
      row.classList.remove('is-dragging');
    }

    row.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      catsHold = true;
      catsUser = true;
      catsX = event.clientX;
      catsLeft = row.scrollLeft;
      if (event.pointerType !== 'mouse') return;
      dragPointer = event.pointerId;
      dragStartX = event.clientX;
      dragStartScroll = row.scrollLeft;
      dragMoved = false;
    });
    row.addEventListener('pointermove', (event) => {
      if (event.pointerId !== dragPointer) return;
      const dx = event.clientX - dragStartX;
      if (!dragMoved) {
        if (Math.abs(dx) <= 5) return;
        dragMoved = true;
        row.classList.add('is-dragging');
        try { row.setPointerCapture(event.pointerId); } catch (err) {}
      }
      row.scrollLeft = dragStartScroll - dx;
      event.preventDefault();
    });
    row.addEventListener('click', (event) => {
      if (dragMoved) {
        event.preventDefault();
        event.stopPropagation();
        dragMoved = false;
        return;
      }
      const pill = event.target.closest('[data-spy]');
      if (!pill) return;
      const moved = Math.abs(event.clientX - catsX) > 5 || Math.abs(row.scrollLeft - catsLeft) > 4;
      if (moved) return;
      catsUser = false;
      catsDrifted = false;
      goTo(pill.dataset.spy);
    }, true);
    row.addEventListener('wheel', (event) => {
      if (row.scrollWidth - row.clientWidth <= 1) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
      const delta = horizontal
        ? (event.shiftKey ? event.deltaY : event.deltaX)
        : event.deltaY;
      if (!delta) return;
      catsUser = true;
      catsDrifted = true;
      row.scrollLeft += delta;
      event.preventDefault();
    }, { passive: false });
    row.addEventListener('scroll', () => {
      if (catsProg) return;
      if (catsUser || dragMoved) catsDrifted = true;
    }, { passive: true });
    document.addEventListener('pointerup', (event) => {
      if (event.pointerId === dragPointer) {
        const moved = dragMoved;
        endMouseDrag();
        if (moved) {
          window.setTimeout(() => { dragMoved = false; }, 0);
          return;
        }
        dragMoved = false;
        return;
      }
      catsHold = false;
    });
    document.addEventListener('pointercancel', (event) => {
      if (event.pointerId === dragPointer) endMouseDrag();
      catsHold = false;
      dragMoved = false;
    });
  })();
  function onDishClick(event) {
    const add = event.target.closest('[data-add]');
    const dec = event.target.closest('[data-dec]');
    const badge = event.target.closest('[data-qty-open]');
    const open = event.target.closest('[data-open]');
    if (add) {
      openQty = add.dataset.add;
      changeQty(add.dataset.add, 1);
      return;
    }
    if (dec) {
      openQty = dec.dataset.dec;
      changeQty(dec.dataset.dec, -1);
      return;
    }
    if (badge) {
      openQty = badge.dataset.qtyOpen;
      patchSlots();
      return;
    }
    if (open && mesaOn('dishDetail')) openDish(open.dataset.open);
  }

  $('menu').addEventListener('click', onDishClick);
  $('search-results').addEventListener('click', onDishClick);
  $('search-results').addEventListener('scroll', collapseQty, { passive: true });

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-open-socials]')) openSocials('info');
    if (event.target.closest('[data-socials-back]')) {
      hide('socials');
      if (socialsFrom === 'info') {
        socialsFrom = null;
        renderInfo();
        show('info');
      }
      return;
    }
    const socialBtn = event.target.closest('#socials-root [data-social]');
    if (socialBtn && isDemoSite() && PLAN !== 'basico') {
      event.preventDefault();
      const key = SOCIAL_DEMO_KEYS[socialBtn.getAttribute('data-social')];
      if (key) showDemoNote(key);
      return;
    }
    const close = event.target.closest('[data-close]');
    if (close && event.target.closest('.overlay')) hide(close.dataset.close);

    const dishRoot = $('dish-root');
    if (!dishRoot.hidden) {
      const variant = event.target.closest('[data-variant]');
      const extra = event.target.closest('[data-extra]');
      if (variant) {
        draft.variantId = variant.dataset.variant;
        renderDish();
      } else if (extra) {
        const id = extra.dataset.extra;
        const at = draft.extras.indexOf(id);
        if (at >= 0) draft.extras.splice(at, 1);
        else draft.extras.push(id);
        renderDish();
      } else if (event.target.closest('#dish-add')) addDraft();
    }

    const selRoot = $('sel-root');
    if (!selRoot.hidden) {
      const add = event.target.closest('#sel-root [data-add]');
      const dec = event.target.closest('#sel-root [data-dec]');
      if (add) changeQty(add.dataset.add, 1);
      else if (dec) changeQty(dec.dataset.dec, -1);
      else if (event.target.closest('#sel-clear')) {
        cart.clear();
        openQty = null;
        patchSlots();
        hide('sel');
      }
    }

    if (openQty && !event.target.closest('.slot-act')) {
      openQty = null;
      patchSlots();
    }

    const reviewRoot = $('review-root');
    if (!reviewRoot.hidden && !review.done) {
      const star = event.target.closest('#review-root [data-star]');
      const meal = event.target.closest('#review-root [data-meal]');
      if (star) {
        review[star.dataset.group] = Number(star.dataset.star);
        renderReview();
      } else if (meal) {
        review.meal = review.meal === meal.dataset.meal ? '' : meal.dataset.meal;
        renderReview();
      } else if (event.target.closest('#rev-photo')) $('rev-file').click();
      else if (event.target.closest('#rev-pub') && review.overall) {
        review.done = true;
        renderReview();
      }
    }
  });

  $('review-root').addEventListener('input', (event) => {
    if (event.target.id === 'rev-text') review.text = event.target.value;
  });
  $('review-root').addEventListener('change', (event) => {
    if (event.target.id !== 'rev-file') return;
    Array.prototype.forEach.call(event.target.files, (file) => {
      if (!file.type || file.type.indexOf('image/') !== 0) return;
      if (review.photos.length >= 3) return;
      review.photos.push({ url: URL.createObjectURL(file), name: file.name });
    });
    renderReview();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if ($('legal-modal') && !$('legal-modal').hidden) {
      closeLegalModal();
      return;
    }
    if (!$('socials-root').hidden) {
      hide('socials');
      if (socialsFrom === 'info') {
        socialsFrom = null;
        renderInfo();
        show('info');
      }
      return;
    }
    const open = ['review', 'dish', 'sel', 'info'].filter((name) => !rootOf(name).hidden)[0];
    if (open) hide(open);
    else if (!$('search-root').hidden) toggleSearch(false);
  });

  initLegalModal();

  (function bindMesaSocialsScroll() {
    const root = $('socials-root');
    if (!root) return;
    root.addEventListener('scroll', clampMesaSocialsScroll, { passive: true, capture: true });
    root.addEventListener('wheel', (event) => {
      if (root.hidden) return;
      const pane = mesaSocialsPane();
      if (!pane || !pane.contains(event.target) && event.target !== pane) return;
      const max = maxMesaSocialsScroll(pane);
      if (event.deltaY > 0 && pane.scrollTop >= max) {
        event.preventDefault();
        pane.scrollTop = max;
      } else if (event.deltaY < 0 && pane.scrollTop <= 0) {
        event.preventDefault();
        pane.scrollTop = 0;
      }
    }, { passive: false });
  })();

  window.addEventListener('resize', () => {
    placeAllergen();
    if (!$('socials-root').hidden) {
      placeMesaSocials();
      clampMesaSocialsScroll();
    }
  });

  window.addEventListener('scroll', onSpy, { passive: true });
  $('btn-search').innerHTML = searchSvg();
  paint();
  onSpy();
  window.visiwebRepaintMesa = paint;

  window.addEventListener('message', function (event) {
    var data = event.data;
    if (!data || typeof data !== 'object' || data.type !== 'visiweb:set-lang') return;
    var code = String(data.lang || '').toLowerCase();
    if (code) setLang(code, { fromParent: true });
  });

  if (document.documentElement.classList.contains('vw-editor') && window.parent !== window) {
    if (window.VisiwebDesign) window.VisiwebDesign.markTargets();
    window.parent.postMessage({ type: 'visiweb-ready', page: 'mesa' }, location.origin);
  }
})();
