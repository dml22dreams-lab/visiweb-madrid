/* =====================================================================
   VisiWeb Madrid · Plantilla de carta digital
   ---------------------------------------------------------------------
   FUENTE ÚNICA DE DATOS. Para reutilizar la plantilla con otro cliente
   solo hay que editar este archivo (nombre, dirección, teléfono,
   horarios, carta, fotos y reseñas). demo.html no contiene datos.

   Datos actuales: FICTICIOS (web de demostración).
   ===================================================================== */
window.VISIWEB_DEMO = (function () {
  'use strict';

  /* --- Créditos del desarrollador ---------------------------------- */
  const DEVELOPER = {
    name: 'VisiWeb Madrid',
    plansUrl: 'https://visiwebmadrid.com/#planes',
    whatsapp: '34608975906'
  };

  /* --- Plan contratado ----------------------------------------------
     'basico' | 'gastro-premium' | 'digitalizacion-total'
     Por defecto el plan completo (demo). Cambiar a 'basico' para la
     carta QR Mesa de 120 €. También se puede forzar con ?plan=basico.
  ------------------------------------------------------------------- */
  const PLAN = 'digitalizacion-total';

  /* --- Negocio ------------------------------------------------------ */
  const BUSINESS = {
    name: 'Taberna El Norte',
    type: { es: 'Cervecería y raciones', fr: 'Brasserie et raciones', en: 'Beer house & sharing plates' },
    since: 1998,
    timezone: 'Europe/Madrid',
    priceRange: '€€',
    cuisine: ['Spanish', 'Tapas'],
    phone: '+34600000000',
    phoneDisplay: '+34 600 00 00 00',
    whatsapp: '34600000000',
    address: {
      street: { es: 'C. del Marqués de la Valdavia', fr: 'C. del Marqués de la Valdavia', en: 'C. del Marqués de la Valdavia' },
      postalCode: '28100',
      city: 'Alcobendas',
      region: 'Madrid',
      country: 'ES'
    },
    // Dirección inventada. No abrir un mapa real con este dato.
    geo: null,
    mapQuery: ''
  };

  /* --- Imágenes ------------------------------------------------------
     Pon aquí la ruta de la foto real (preferiblemente .webp).
     Si el valor es null se dibuja un marcador de posición neutro.
     Cada plato admite además su propio campo `image`.
  ------------------------------------------------------------------- */
  const ASSET = new URL('./assets/', document.currentScript.src);
  window.VISIWEB_ASSET = function (file) { return new URL(file, ASSET).href; };
  const photo = (file) => window.VISIWEB_ASSET('demo/' + file);

  const IMAGES = {
    hero: photo('hero.webp'),
    heroAlt: { es: 'Interior de la taberna con la barra de madera y las mesas preparadas', fr: 'Intérieur de la taverne avec le bar en bois et les tables dressées', en: 'Inside the tavern, with the wooden bar and tables set for service' },
    facade: photo('fachada.webp'),
    salon: photo('salon.webp'),
    salon2: photo('salon-2.webp'),
    terrace: photo('terraza.webp'),
    bar: photo('barra.webp')
  };

  const LOCAL = {
    rooms: [
      {
        id: 'fachada',
        image: photo('fachada.webp'),
        title: { es: 'Fachada', fr: 'Façade', en: 'Façade' },
        desc: { es: 'En el corazón de Alcobendas, con la puerta abierta al barrio.', fr: 'Au cœur d’Alcobendas, la porte ouverte sur le quartier.', en: 'In the heart of Alcobendas, with the door open to the neighbourhood.' }
      },
      {
        id: 'salon',
        image: photo('salon.webp'),
        title: { es: 'El salón', fr: 'La salle', en: 'The dining room' },
        desc: { es: 'Madera, luz baja y mesas para quedarse. 42 cubiertos en sala.', fr: 'Bois, lumière tamisée et des tables où l’on aime rester. 42 couverts en salle.', en: 'Wood, low light and tables you want to linger at. 42 covers inside.' }
      },
      {
        id: 'barra',
        image: photo('barra.webp'),
        title: { es: 'La barra', fr: 'Le bar', en: 'The bar' },
        desc: { es: 'Caña doble bien fría y el vermut de grifo. El sitio de siempre.', fr: 'Une bière pression bien froide et le vermouth au fût. L’endroit de toujours.', en: 'An ice-cold double draught and vermouth on tap. The usual spot.' }
      },
      {
        id: 'terraza',
        image: photo('terraza.webp'),
        title: { es: 'Terraza', fr: 'Terrasse', en: 'Terrace' },
        desc: { es: '16 plazas al aire. Reservas de terraza, preferencia al mediodía.', fr: '16 places en extérieur. Réservations terrasse plus faciles à midi.', en: '16 seats outdoors. Terrace bookings are easiest at lunchtime.' }
      }
    ],
    stats: [
      { label: { es: 'Sala', fr: 'Salle', en: 'Inside' }, value: '42' },
      { label: { es: 'Terraza', fr: 'Terrasse', en: 'Terrace' }, value: '16' },
      { label: { es: 'Desde', fr: 'Depuis', en: 'Since' }, value: '1998' }
    ]
  };

  const HISTORY = {
    title: { es: 'Nuestra historia', fr: 'Notre histoire', en: 'Our story' },
    lead: { es: 'Abrimos en 1998 como taberna de barrio. Seguimos siendo eso: raciones para compartir, cocina de cuchara y la caña que pide el vecino.', fr: 'Nous avons ouvert en 1998 comme taverne de quartier. Nous le sommes toujours : raciones à partager, cuisine mijotée et la bière que demande le voisin.', en: 'We opened in 1998 as a neighbourhood tavern. That is still what we are: sharing plates, slow-cooked specials and the beer the regulars ask for.' },
    chapters: [
      {
        year: '1998',
        title: { es: 'La primera caña', fr: 'La première bière', en: 'The first beer' },
        text: { es: 'Una barra corta, cuatro mesas y la receta de las bravas que aún no hemos tocado. El Norte nació para el mediodía de Alcobendas.', fr: 'Un bar court, quatre tables et la recette des bravas que nous n’avons toujours pas touchée. El Norte est né pour les midis d’Alcobendas.', en: 'A short bar, four tables and the bravas recipe we still have not touched. El Norte was born for lunchtime in Alcobendas.' }
      },
      {
        year: '2010',
        title: { es: 'El salón de atrás', fr: 'La salle du fond', en: 'The back room' },
        text: { es: 'Abrimos el comedor. Más cubiertos, misma cocina. Las croquetas pasaron de tapa a ración porque nadie pedía solo una.', fr: 'Nous avons ouvert la salle. Plus de couverts, la même cuisine. Les croquettes sont passées de tapa à ración parce que personne n’en commandait une seule.', en: 'We opened the dining room. More covers, the same kitchen. Croquettes went from a tapa to a sharing plate because nobody ever ordered just one.' }
      },
      {
        year: { es: 'Hoy', fr: 'Aujourd’hui', en: 'Today' },
        title: { es: 'El sabor de siempre', fr: 'Le goût de toujours', en: 'The flavour you remember' },
        text: { es: 'Carta corta, producto de mercado y el menú del día de martes a viernes. Sin postureo: ven a comer.', fr: 'Carte courte, produits du marché et menu du jour du mardi au vendredi. Sans chichis : venez manger.', en: 'A short menu, market produce and a set lunch Tuesday to Friday. No fuss: come and eat.' }
      }
    ]
  };

  const GBP = {
    category: { es: 'Restaurante español', fr: 'Restaurant espagnol', en: 'Spanish restaurant' },
    attributes: [
      { es: 'Terraza', fr: 'Terrasse', en: 'Outdoor seating' },
      { es: 'Acepta reservas', fr: 'Accepte les réservations', en: 'Takes reservations' },
      { es: 'Comida para llevar', fr: 'À emporter', en: 'Takeaway' }
    ]
  };

  const BOOKING = {
    maxGuests: 20,
    slotMinutes: 30,
    lastSeatingBeforeClose: 30,
    areas: ['any', 'salon', 'terrace', 'bar']
  };

  const FEATURED = ['costillas', 'croquetas', 'bravas', 'cana-doble', 'rioja', 'ribera'];

  /* --- Horarios: FUENTE ÚNICA ----------------------------------------
     Clave = día de la semana JS (0 domingo … 6 sábado).
     Valor = lista de tramos [apertura, cierre] en formato 24 h.
     '24:00' significa medianoche del día siguiente.
     Lista vacía = cerrado.
  ------------------------------------------------------------------- */
  const HOURS = {
    0: [['12:00', '17:00']],
    1: [],
    2: [['12:00', '16:00'], ['19:30', '23:30']],
    3: [['12:00', '16:00'], ['19:30', '23:30']],
    4: [['12:00', '16:00'], ['19:30', '23:30']],
    5: [['12:00', '24:00']],
    6: [['12:00', '24:00']]
  };

  /* --- Los 14 alérgenos de declaración obligatoria (UE 1169/2011) ----
     `icon` es el contenido de un <svg viewBox="0 0 24 24"> con
     stroke="currentColor". Nombres oficiales.
  ------------------------------------------------------------------- */
  const ALLERGENS = {
    gluten: {
      short: 'GLU',
      kind: 'intolerance',
      name: { es: 'Gluten', fr: 'Gluten', en: 'Gluten' },
      icon: '<path d="M12 21v-8"/><path d="M12 13c-2.2 0-3.6-1.5-3.6-3.8 2.2 0 3.6 1.5 3.6 3.8Zm0 0c2.2 0 3.6-1.5 3.6-3.8-2.2 0-3.6 1.5-3.6 3.8Z"/><path d="M12 8.6c-2.2 0-3.6-1.5-3.6-3.8 2.2 0 3.6 1.5 3.6 3.8Zm0 0c2.2 0 3.6-1.5 3.6-3.8-2.2 0-3.6 1.5-3.6 3.8Z"/>'
    },
    crustaceos: {
      short: 'CRU',
      name: { es: 'Crustáceos', fr: 'Crustacés', en: 'Crustaceans' },
      icon: '<path d="M7 14a5 5 0 0 1 10 0v2a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3Z"/><path d="M9 9 6.5 5.5M15 9l2.5-3.5M5 13H3M21 13h-2"/>'
    },
    huevos: {
      short: 'HUE',
      name: { es: 'Huevos', fr: 'Œufs', en: 'Eggs' },
      icon: '<path d="M12 3c3.3 0 6 4.6 6 8.6S15.3 19 12 19s-6-3.4-6-7.4S8.7 3 12 3Z"/>'
    },
    pescado: {
      short: 'PES',
      name: { es: 'Pescado', fr: 'Poisson', en: 'Fish' },
      icon: '<path d="M3 12c3-4 6.5-5 9.5-5 3.6 0 6.5 2.3 8.5 5-2 2.7-4.9 5-8.5 5-3 0-6.5-1-9.5-5Z"/><circle cx="16.5" cy="10.5" r=".6" fill="currentColor"/><path d="M8 7.5 6 5M8 16.5 6 19"/>'
    },
    cacahuetes: {
      short: 'CAC',
      name: { es: 'Cacahuetes', fr: 'Arachides', en: 'Peanuts' },
      icon: '<path d="M12 3c2.5 0 4.2 1.7 4.2 4 0 1.4-.7 2.3-.7 3.4 0 1.2.9 2 .9 3.6 0 3.3-2.2 6-5.4 6-2.9 0-5.1-2.2-5.1-5.2 0-1.6.8-2.5.8-3.7 0-1.2-.8-2.1-.8-3.6C5.9 4.9 8.2 3 12 3Z"/><path d="M7.4 11.6h8.6"/>'
    },
    soja: {
      short: 'SOJ',
      name: { es: 'Soja', fr: 'Soja', en: 'Soybeans' },
      icon: '<path d="M6 17c-2-3-1.6-7.7 1.3-10C10.6 4.4 15.5 5 18 8c2.2 2.6 1.6 7.4-1.4 9.6C13.4 20 8.2 20 6 17Z"/><circle cx="10" cy="11" r="1.1"/><circle cx="14.5" cy="14" r="1.1"/>'
    },
    lacteos: {
      short: 'LAC',
      name: { es: 'Leche y derivados', fr: 'Lait et dérivés', en: 'Milk and dairy' },
      icon: '<path d="M9 3h6l-.8 3.2L17 10v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2.8-3.8Z"/><path d="M7 13h10"/>'
    },
    frutos_cascara: {
      short: 'FRU',
      name: { es: 'Frutos de cáscara', fr: 'Fruits à coque', en: 'Tree nuts' },
      icon: '<path d="M12 3c4.4 0 8 3.4 8 7.8 0 5-3.8 10.2-8 10.2S4 15.8 4 10.8C4 6.4 7.6 3 12 3Z"/><path d="M12 6v12M9 9.5l6 5M15 9.5l-6 5"/>'
    },
    apio: {
      short: 'API',
      name: { es: 'Apio', fr: 'Céleri', en: 'Celery' },
      icon: '<path d="M8 21c-1-5-1.3-11 .6-18M12 21c0-6 .3-12 1-18M16 21c1-5 1.6-10.5 0-18"/><path d="M6 8h12"/>'
    },
    mostaza: {
      short: 'MOS',
      name: { es: 'Mostaza', fr: 'Moutarde', en: 'Mustard' },
      icon: '<path d="M10 3h4v2.5l2.5 2.5V19a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V8l2.5-2.5Z"/><path d="M9.5 12h5"/>'
    },
    sesamo: {
      short: 'SES',
      name: { es: 'Granos de sésamo', fr: 'Graines de sésame', en: 'Sesame seeds' },
      icon: '<ellipse cx="8.5" cy="9" rx="2.2" ry="3.4" transform="rotate(-25 8.5 9)"/><ellipse cx="15.5" cy="11" rx="2.2" ry="3.4" transform="rotate(20 15.5 11)"/><ellipse cx="11" cy="16.5" rx="2.2" ry="3.4" transform="rotate(-10 11 16.5)"/>'
    },
    sulfitos: {
      short: 'SUL',
      name: { es: 'Dióxido de azufre y sulfitos', fr: 'Anhydride sulfureux et sulfites', en: 'Sulphur dioxide and sulphites' },
      icon: '<circle cx="9" cy="13" r="2.4"/><circle cx="15" cy="13" r="2.4"/><circle cx="12" cy="17.6" r="2.4"/><path d="M12 10.6V5c0-1.1.9-2 2-2"/>'
    },
    altramuces: {
      short: 'ALT',
      name: { es: 'Altramuces', fr: 'Lupin', en: 'Lupin' },
      icon: '<path d="M12 21V12"/><path d="M12 12c-2.4 0-4-1.7-4-4.2 0-2.6 1.8-4.8 4-4.8s4 2.2 4 4.8C16 10.3 14.4 12 12 12Z"/><path d="M9.5 16.5H6M18 16.5h-3.5"/>'
    },
    moluscos: {
      short: 'MOL',
      name: { es: 'Moluscos', fr: 'Mollusques', en: 'Molluscs' },
      icon: '<path d="M12 20c-4.4 0-8-3.3-8-7.4C4 8.2 7.6 5 12 5s8 3.2 8 7.6c0 4.1-3.6 7.4-8 7.4Z"/><path d="M12 20V5M12 20 7 7.5M12 20l5-12.5"/>'
    }
  };

  /* --- Etiquetas informativas (NO son alérgenos) -------------------- */
  const DIET_TAGS = {
    recomendado: { name: { es: 'Recomendado', fr: 'Recommandé', en: 'Recommended' } },
    picante: { name: { es: 'Picante', fr: 'Épicé', en: 'Spicy' } },
    vegetariano: { name: { es: 'Vegetariano', fr: 'Végétarien', en: 'Vegetarian' } },
    vegano: { name: { es: 'Vegano', fr: 'Végan', en: 'Vegan' } }
  };

  /* --- Carta ---------------------------------------------------------
     anchor: permite abrir una pestaña con la URL (#menu-del-dia).
     allergens: claves de ALLERGENS · tags: claves de DIET_TAGS.
     image: foto del plato en assets/demo/.
  ------------------------------------------------------------------- */
  const MENU = [
    {
      id: 'raciones',
      anchor: 'raciones',
      name: { es: 'Raciones clásicas', fr: 'Raciones classiques', en: 'Classic sharing plates' },
      desc: { es: 'Para compartir en el centro de la mesa. Como debe ser.', fr: 'À partager au centre de la table. Comme il se doit.', en: 'Made to share in the middle of the table, the way it should be.' },
      items: [
        {
          id: 'costillas',
          name: { es: 'Costillas a la brasa', fr: 'Travers de porc au charbon', en: 'Charcoal pork ribs' },
          desc: { es: 'Costillar glaseado, patatas fritas, tomate y encurtidos.', fr: 'Travers glacés, frites, tomate et pickles.', en: 'Glazed pork ribs with chips, tomato and pickles.' },
          price: '14,90 €',
          priceEn: '€14.90',
          allergens: [],
          tags: ['recomendado'],
          image: photo('lomo.webp')
        },
        {
          id: 'salmon',
          name: { es: 'Salmón con verduras', fr: 'Saumon aux légumes', en: 'Salmon with vegetables' },
          desc: { es: 'Salmón a la plancha, judías verdes, cuscús y tomate cherry.', fr: 'Saumon à la plancha, haricots verts, couscous et tomates cerises.', en: 'Griddled salmon with green beans, couscous and cherry tomatoes.' },
          price: '14,80 €',
          priceEn: '€14.80',
          allergens: ['pescado'],
          tags: ['recomendado'],
          image: photo('primeros.webp')
        },
        {
          id: 'bravas',
          name: { es: 'Patatas bravas con alioli', fr: 'Patatas bravas à l’aïoli', en: 'Patatas bravas with aioli' },
          desc: { es: 'Patata frita en dos tiempos, salsa brava de la casa y alioli montado al mortero.', fr: 'Pommes de terre frites en deux temps, sauce brava maison et aïoli au mortier.', en: 'Double-fried potatoes, our house brava sauce and aioli pounded in a mortar.' },
          price: '7,50 €',
          priceEn: '€7.50',
          allergens: ['huevos'],
          tags: ['recomendado', 'picante', 'vegetariano'],
          isVegetarian: true,
          isVegan: false,
          image: photo('bravas-real.webp')
        },
        {
          id: 'croquetas',
          name: { es: 'Croquetas caseras de jamón', fr: 'Croquettes maison au jambon', en: 'Homemade ham croquettes' },
          desc: { es: 'Seis unidades de bechamel fundente con jamón picado a cuchillo y rebozado crujiente.', fr: 'Six pièces de béchamel fondante au jambon haché au couteau et panure croustillante.', en: 'Six pieces of silky béchamel with hand-cut ham in a crisp coating.' },
          price: '9,20 €',
          priceEn: '€9.20',
          allergens: ['gluten', 'lacteos', 'huevos'],
          tags: [],
          image: photo('croquetas-jamon.webp')
        },
        {
          id: 'calamares',
          name: { es: 'Calamares a la andaluza', fr: 'Calamars à l’andalouse', en: 'Andalusian-style fried squid' },
          desc: { es: 'Anillas de calamar fresco enharinadas al momento y fritas en aceite limpio, con limón.', fr: 'Anneaux de calamar frais farinés à la minute et frits dans une huile propre, avec citron.', en: 'Fresh squid rings floured to order and fried in clean oil, served with lemon.' },
          price: '12,90 €',
          priceEn: '€12.90',
          allergens: ['gluten', 'moluscos'],
          tags: [],
          image: photo('calamares-real.webp')
        },
        {
          id: 'huevos-rotos',
          name: { es: 'Huevos rotos con jamón', fr: 'Huevos rotos au jambon', en: 'Huevos rotos with cured ham' },
          desc: { es: 'Patatas en bastones, dos huevos camperos rotos en mesa y virutas de jamón curado.', fr: 'Pommes de terre en bâtonnets, deux œufs fermiers cassés à table et copeaux de jambon séché.', en: 'Thick-cut potatoes, two free-range eggs cracked over them at the table and cured ham shavings.' },
          price: '13,80 €',
          priceEn: '€13.80',
          allergens: ['huevos'],
          tags: [],
          image: photo('huevos-rotos.webp')
        }
      ]
    },
    {
      id: 'tostas',
      anchor: 'tostas',
      name: { es: 'Tostas y montados', fr: 'Toasts et montaditos', en: 'Toasts and montaditos' },
      desc: { es: 'Pan de hogaza tostado en plancha. Para la caña de media tarde.', fr: 'Pain de campagne grillé à la plancha. Parfait avec une bière de l’après-midi.', en: 'Sourdough toasted on the griddle. Perfect with an afternoon beer.' },
      items: [
        {
          id: 'tosta-gulas',
          name: { es: 'Tosta de gulas al ajillo', fr: 'Toast de gulas à l’ail', en: 'Garlic baby-eel-style toast' },
          desc: { es: 'Gulas (sucedáneo de angula) salteadas con ajo laminado, guindilla y aceite de oliva.', fr: 'Gulas (substitut d’anguille) sautées à l’ail en tranches, piment et huile d’olive.', en: 'Surimi baby eels sautéed with sliced garlic, chilli and olive oil.' },
          price: '7,60 €',
          priceEn: '€7.60',
          allergens: ['gluten', 'pescado', 'soja'],
          tags: ['picante'],
          image: photo('tosta-gulas.webp')
        },
        {
          id: 'montado-lomo',
          name: { es: 'Montado de lomo de orza', fr: 'Montadito de lomo confit', en: 'Confit pork loin montadito' },
          desc: { es: 'Lomo de cerdo confitado a baja temperatura, pimiento verde asado y sal en escamas.', fr: 'Longe de porc confite à basse température, poivron vert rôti et fleur de sel.', en: 'Pork loin confit at low temperature, roasted green pepper and sea salt flakes.' },
          price: '6,40 €',
          priceEn: '€6.40',
          allergens: ['gluten'],
          tags: [],
          image: photo('montado-lomo.webp')
        }
      ]
    },
    {
      id: 'menu-del-dia',
      anchor: 'menu-del-dia',
      name: { es: 'Menú del día', fr: 'Menu du jour', en: 'Set lunch' },
      desc: { es: 'De martes a viernes, de 12:00 a 16:00. Alérgenos según el plato elegido.', fr: 'Du mardi au vendredi, de 12 h 00 à 16 h 00. Allergènes selon le plat choisi.', en: 'Tuesday to Friday, 12:00 to 16:00. Allergens depend on the dishes you choose.' },
      items: [
        {
          id: 'primeros',
          name: { es: 'Primeros a elegir', fr: 'Entrées au choix', en: 'Starters (choose one)' },
          desc: { es: 'Sopa castellana con huevo, lentejas estofadas, ensalada de la casa o macarrones a la boloñesa.', fr: 'Soupe castillane à l’œuf, lentilles mijotées, salade maison ou macaronis bolognaise.', en: 'Castilian garlic soup with egg, stewed lentils, house salad or macaroni bolognese.' },
          price: 'Incluido',
          priceEn: 'Included',
          allergens: ['gluten', 'huevos', 'apio', 'lacteos'],
          tags: [],
          image: photo('menu-primeros.webp')
        },
        {
          id: 'segundos',
          name: { es: 'Segundos a elegir', fr: 'Plats au choix', en: 'Mains (choose one)' },
          desc: { es: 'Merluza a la plancha, pollo asado al limón, estofado de ternera o tortilla de patatas.', fr: 'Merlu à la plancha, poulet rôti au citron, ragoût de bœuf ou tortilla de pommes de terre.', en: 'Griddled hake, roast lemon chicken, beef stew or Spanish potato omelette.' },
          price: 'Incluido',
          priceEn: 'Included',
          allergens: ['pescado', 'huevos', 'gluten', 'apio'],
          tags: [],
          image: photo('menu-segundos.webp')
        },
        {
          id: 'postres',
          name: { es: 'Postre o café', fr: 'Dessert ou café', en: 'Dessert or coffee' },
          desc: { es: 'Flan de huevo, arroz con leche, natillas o fruta de temporada.', fr: 'Flan aux œufs, riz au lait, crème catalane ou fruit de saison.', en: 'Crème caramel, rice pudding, custard or seasonal fruit.' },
          price: 'Incluido',
          priceEn: 'Included',
          allergens: ['lacteos', 'huevos'],
          tags: ['vegetariano'],
          isVegetarian: true,
          isVegan: false,
          image: photo('menu-postres.webp')
        },
        {
          id: 'menu-completo',
          name: { es: 'Menú completo', fr: 'Menu complet', en: 'Full set menu' },
          desc: { es: 'Primero, segundo, postre o café, pan de hogaza y bebida incluidos.', fr: 'Entrée, plat, dessert ou café, pain de campagne et boisson inclus.', en: 'Starter, main, dessert or coffee, sourdough bread and a drink included.' },
          price: '13,50 €',
          priceEn: '€13.50',
          allergens: [],
          allergenNote: { es: 'Según platos seleccionados', fr: 'Selon les plats choisis', en: 'Depends on the dishes you choose' },
          tags: ['recomendado'],
          image: photo('menu-completo.webp')
        }
      ]
    },
    {
      id: 'bebidas',
      anchor: 'vinos-y-cervezas',
      name: { es: 'Vinos y cervezas', fr: 'Vins et bières', en: 'Wines & beers' },
      desc: { es: 'Tirador limpio cada mañana y bodega servida a su temperatura.', fr: 'Tireuses nettoyées chaque matin et vins servis à la bonne température.', en: 'Beer lines cleaned every morning and wines served at the right temperature.' },
      items: [
        {
          id: 'cana-doble',
          name: { es: 'Caña doble bien fría', fr: 'Bière pression double bien froide', en: 'Ice-cold double draught beer' },
          desc: { es: 'Tirada en copa helada con dos dedos de corona. La referencia del barrio.', fr: 'Servie dans un verre gelé avec deux doigts de mousse. La référence du quartier.', en: 'Poured into a frosted glass with two fingers of head. The neighbourhood benchmark.' },
          price: '2,80 €',
          priceEn: '€2.80',
          allergens: ['gluten'],
          tags: ['recomendado'],
          isVegetarian: true,
          isVegan: true,
          image: photo('cana.webp')
        },
        {
          id: 'rioja',
          name: { es: 'Rioja crianza', fr: 'Rioja crianza', en: 'Rioja Crianza' },
          desc: { es: 'Tempranillo con catorce meses en barrica. Fruta roja madura y final especiado.', fr: 'Tempranillo avec quatorze mois en fût. Fruits rouges mûrs et finale épicée.', en: 'Tempranillo aged fourteen months in oak. Ripe red fruit and a spiced finish.' },
          price: '3,20 €',
          priceEn: '€3.20',
          allergens: ['sulfitos'],
          tags: [],
          isVegetarian: true,
          isVegan: true,
          image: photo('rioja.webp')
        },
        {
          id: 'ribera',
          name: { es: 'Ribera del Duero', fr: 'Ribera del Duero', en: 'Ribera del Duero' },
          desc: { es: 'Potente y aterciopelado. Nuestro imprescindible con los huevos rotos.', fr: 'Puissant et velouté. Notre indispensable avec les huevos rotos.', en: 'Bold and velvety. Our must-have with the huevos rotos.' },
          price: '3,60 €',
          priceEn: '€3.60',
          allergens: ['sulfitos'],
          tags: ['recomendado'],
          isVegetarian: true,
          isVegan: true,
          image: photo('ribera.webp')
        },
        {
          id: 'vermut',
          name: { es: 'Vermut rojo de grifo', fr: 'Vermouth rouge au fût', en: 'Red vermouth on tap' },
          desc: { es: 'Servido con hielo, rodaja de naranja y aceituna rellena.', fr: 'Servi avec glace, rondelle d’orange et olive farcie.', en: 'Served over ice with an orange slice and a stuffed olive.' },
          price: '2,90 €',
          priceEn: '€2.90',
          allergens: ['sulfitos'],
          tags: [],
          isVegetarian: true,
          isVegan: true,
          image: photo('vermut-real.webp')
        }
      ]
    },
    {
      id: 'veggie',
      anchor: 'veggie',
      name: { es: '🌱 Vegano / Vegetariano', fr: '🌱 Végan / Végétarien', en: '🌱 Vegan / Vegetarian' },
      desc: { es: 'Opciones 100% vegetales y vegetarianas elaboradas al momento.', fr: 'Options 100 % végétales et végétariennes préparées à la minute.', en: 'Fully plant-based and vegetarian dishes, cooked to order.' },
      items: [
        {
          id: 'bravas-vegetal',
          name: { es: 'Bravas vegetales', fr: 'Bravas végétales', en: 'Vegetable bravas' },
          desc: { es: 'Patata frita en dos tiempos y salsa brava de tomate y pimentón, sin huevo ni lácteos.', fr: 'Pommes de terre frites en deux temps et sauce brava tomate-paprika, sans œuf ni lait.', en: 'Double-fried potatoes with a tomato and paprika brava sauce, no egg and no dairy.' },
          price: '7,20 €',
          priceEn: '€7.20',
          allergens: [],
          tags: ['recomendado'],
          dietType: 'vegano',
          isVegetarian: true,
          isVegan: true,
          image: photo('bravas-veg.webp')
        },
        {
          id: 'padron',
          name: { es: 'Pimientos de Padrón', fr: 'Piments de Padrón', en: 'Padrón peppers' },
          desc: { es: 'Fritos en aceite de oliva y terminados con sal en escamas.', fr: 'Frits à l’huile d’olive et terminés avec de la fleur de sel.', en: 'Fried in olive oil and finished with sea salt flakes.' },
          price: '6,50 €',
          priceEn: '€6.50',
          allergens: [],
          tags: [],
          dietType: 'vegano',
          isVegetarian: true,
          isVegan: true,
          image: photo('padron.webp')
        },
        {
          id: 'parrillada',
          name: { es: 'Parrillada de verduras', fr: 'Grillade de légumes', en: 'Grilled vegetables' },
          desc: { es: 'Calabacín, berenjena, pimiento y cebolla a la brasa, con aceite de oliva.', fr: 'Courgette, aubergine, poivron et oignon au charbon, avec huile d’olive.', en: 'Chargrilled courgette, aubergine, pepper and onion, with olive oil.' },
          price: '9,80 €',
          priceEn: '€9.80',
          allergens: [],
          tags: [],
          dietType: 'vegano',
          isVegetarian: true,
          isVegan: true,
          image: photo('parrillada.webp')
        },
        {
          id: 'tosta-aguacate',
          name: { es: 'Tosta de aguacate y huevo', fr: 'Toast avocat et œuf', en: 'Avocado and egg toast' },
          desc: { es: 'Pan de hogaza, aguacate, huevo cocido y hojas verdes.', fr: 'Pain de campagne, avocat, œuf dur et feuilles vertes.', en: 'Country bread, avocado, boiled egg and greens.' },
          price: '7,90 €',
          priceEn: '€7.90',
          allergens: ['gluten', 'huevos'],
          tags: [],
          dietType: 'vegetariano',
          isVegetarian: true,
          isVegan: false,
          image: photo('huevos.webp')
        },
        {
          id: 'tortilla',
          name: { es: 'Tortilla de patata', fr: 'Tortilla de pommes de terre', en: 'Spanish potato omelette' },
          desc: { es: 'Cuña de tortilla jugosa de patata y cebolla, hecha con huevo.', fr: 'Part de tortilla juteuse pomme de terre et oignon, à l’œuf.', en: 'A wedge of juicy potato and onion omelette, made with egg.' },
          price: '6,80 €',
          priceEn: '€6.80',
          allergens: ['huevos'],
          tags: [],
          dietType: 'vegetariano',
          isVegetarian: true,
          isVegan: false,
          image: photo('tortilla.webp')
        }
      ]
    }
  ];

  /* --- Reseñas (DATOS DE DEMOSTRACIÓN) ------------------------------ */
  const REVIEWS = {
    score: 4.8,
    count: 128,
    items: [
      {
        author: 'Marta G.',
        rating: 5,
        when: { es: 'hace 2 semanas', fr: 'il y a 2 semaines', en: '2 weeks ago' },
        dish: { es: '🍽️ Croquetas y caña', fr: '🍽️ Croquettes et bière', en: '🍽️ Croquettes and a beer', pill: 'border border-amber-200/60 bg-amber-50 text-amber-900' },
        text: { es: 'Las croquetas son de las mejores que he probado en la zona y la caña entra helada. Trato cercano desde que cruzas la puerta.', fr: 'Les croquettes sont parmi les meilleures du coin et la bière arrive glacée. Accueil chaleureux dès que l’on pousse la porte.', en: 'The croquettes are among the best I have tried nearby and the beer arrives ice-cold. Warm welcome from the moment you walk in.' }
      },
      {
        author: 'Javier R.',
        rating: 5,
        when: { es: 'hace 1 mes', fr: 'il y a 1 mois', en: '1 month ago' },
        dish: { es: '🥘 Menú del día', fr: '🥘 Menu du jour', en: '🥘 Set lunch', pill: 'border border-emerald-200/60 bg-emerald-50 text-emerald-900' },
        text: { es: 'Vamos cada jueves al menú del día: raciones generosas, casero de verdad y sales por menos de quince euros.', fr: 'Nous venons chaque jeudi pour le menu du jour : portions généreuses, vraiment maison, et l’on sort pour moins de quinze euros.', en: 'We come every Thursday for the set menu: generous portions, genuinely homemade and under fifteen euros.' }
      },
      {
        author: 'Lucía P.',
        rating: 4,
        when: { es: 'hace 3 meses', fr: 'il y a 3 mois', en: '3 months ago' },
        dish: { es: '🍳 Huevos rotos', fr: '🍳 Huevos rotos', en: '🍳 Huevos rotos', pill: 'border border-rose-200/60 bg-rose-50 text-rose-900' },
        text: { es: 'Los huevos rotos, espectaculares. El local se llena los fines de semana, así que mejor reservar mesa con antelación.', fr: 'Les huevos rotos sont spectaculaires. Le local se remplit le week-end, mieux vaut réserver à l’avance.', en: 'The huevos rotos are spectacular. It fills up at weekends, so it is better to book a table in advance.' }
      }
    ]
  };

  /* --- Eventos y grupos (plan Digitalización Total, 790 €) ---------
     activo: false oculta el enlace del menú y la sección entera.
  ------------------------------------------------------------------- */
  const EVENTOS = {
    activo: true,
    /* tipoVideo: "salon" | "terraza" | "ninguno" (solo foto estática) */
    tipoVideo: 'salon',
    /* Ruta vía VISIWEB_ASSET para que funcione con rewrites de dominio propio. */
    videoSalon: window.VISIWEB_ASSET('brindis-salon.mp4'),
    /* El mp4 ya está recortado al tramo del bucle; inicio 0 + loop nativo. */
    videoSalonInicio: 0,
    videoSalonDuracion: 10,
    videoTerraza: '',
    /* imagenHero: foto de respaldo si tipoVideo es "ninguno" o el vídeo no carga.
       Admite una URL https, photo('archivo.webp') o ./assets/demo/archivo.webp */
    imagenHero: photo('salon.webp'),
    imageAlt: { es: 'Un grupo brindando con copas de vino', fr: 'Un groupe trinquant avec des verres de vin', en: 'A group toasting with wine glasses' },
    eyebrow: { es: 'Celebraciones y grupos', fr: 'Célébrations et groupes', en: 'Celebrations and groups' },
    title: { es: 'Eventos', fr: 'Événements', en: 'Events' },
    subtitle: { es: 'Celebraciones con alma, buena mesa y atención a medida', fr: 'Des célébrations avec de l’âme, une bonne table et une attention sur mesure', en: 'Celebrations with soul, a good table and care made to measure' },
    cta: { es: 'Pedir presupuesto', fr: 'Demander un devis', en: 'Request a quote' },
    lead: { es: 'Cumpleaños, cenas de grupo, aniversarios o una reunión de empresa. La mesa, el menú y los detalles los llevamos nosotros: tú llegas y celebras, sin ocuparte de nada más.', fr: 'Anniversaires, dîners de groupe, fêtes ou réunion d’entreprise. La table, le menu et les détails, c’est nous : vous arrivez et vous célébrez, sans rien d’autre à gérer.', en: 'Birthdays, group dinners, anniversaries or a company meeting. We look after the table, the menu and the details. You arrive and celebrate, with nothing else to arrange.' },
    typesTitle: { es: 'Tipos de celebración', fr: 'Types de célébration', en: 'Ways to celebrate' },
    types: [
      {
        id: 'cumpleanos',
        icon: 'cheers',
        image: photo('salon-2.webp'),
        imageAlt: { es: 'Amigos brindando y sonriendo alrededor de una mesa', fr: 'Des amis qui trinquent et sourient autour d’une table', en: 'Friends toasting and smiling around a table' },
        capacityTag: { es: 'Grupos de 8 a 25 pers.', fr: 'Groupes de 8 à 25 pers.', en: 'Groups of 8 to 25' },
        title: { es: 'Cumpleaños y aniversarios', fr: 'Anniversaires et fêtes', en: 'Birthdays and anniversaries' },
        text: { es: 'Brindis, mesas largas y un ambiente acogedor para festejar a lo grande.', fr: 'Un toast, de longues tables et une ambiance chaleureuse pour fêter en grand.', en: 'A toast, a long table and a warm room to celebrate properly.' }
      },
      {
        id: 'empresa',
        icon: 'team',
        image: photo('barra.webp'),
        imageAlt: { es: 'Un equipo compartiendo la mesa', fr: 'Une équipe qui partage la table', en: 'A team sharing the table' },
        capacityTag: { es: 'Equipos de 6 a 30 pers.', fr: 'Équipes de 6 à 30 pers.', en: 'Teams of 6 to 30' },
        title: { es: 'Comidas y cenas de empresa', fr: 'Déjeuners et dîners d’entreprise', en: 'Company lunches and dinners' },
        text: { es: 'Menús cerrados ágiles y servicio impecable para equipos y clientes.', fr: 'Menus fermés efficaces et un service impeccable pour équipes et clients.', en: 'Set menus that move quickly, and service that holds up for a team or a client.' }
      },
      {
        id: 'privada',
        icon: 'private',
        image: photo('terraza.webp'),
        imageAlt: { es: 'Mesa larga vestida con flores y cristalería', fr: 'Longue table dressée avec fleurs et verrerie', en: 'A long table dressed with flowers and glassware' },
        capacityTag: { es: 'Hasta 40 pers.', fr: 'Jusqu’à 40 pers.', en: 'Up to 40 guests' },
        title: { es: 'Celebraciones privadas', fr: 'Célébrations privées', en: 'Private celebrations' },
        text: { es: 'Espacios reservados y propuestas gastronómicas adaptadas a tu grupo.', fr: 'Espaces réservés et propositions gastronomiques adaptées à votre groupe.', en: 'A reserved corner and a menu shaped around your group.' }
      }
    ],
    readyImage: photo('fachada.webp'),
    readyImageAlt: { es: 'Mesa larga preparada para una celebración', fr: 'Longue table préparée pour une célébration', en: 'A long table set for a celebration' },
    readyTitle: { es: 'Todo listo para que solo disfrutes', fr: 'Tout est prêt pour que vous ne fassiez que profiter', en: 'Everything ready, so you only have to enjoy it' },
    readyPoints: [
      { es: 'Menú a medida, pensado para tu grupo.', fr: 'Menu sur mesure, pensé pour votre groupe.', en: 'A menu made to measure for your group.' },
      { es: 'Espacio reservado, solo para vosotros.', fr: 'Espace réservé, rien que pour vous.', en: 'A reserved space, just for you.' },
      { es: 'Atención personalizada de principio a fin.', fr: 'Une attention personnalisée du début à la fin.', en: 'Personal attention from the first note to the last toast.' }
    ],
    readyCta: { es: 'Pedir presupuesto', fr: 'Demander un devis', en: 'Request a quote' },
    formTypes: [
      { id: 'cumpleanos', label: { es: 'Cumpleaños', fr: 'Anniversaire', en: 'Birthday' } },
      { id: 'empresa', label: { es: 'Fiesta o comida de empresa', fr: 'Fête ou repas d’entreprise', en: 'Company party or meal' } },
      { id: 'boda', label: { es: 'Boda / Aniversario', fr: 'Mariage / Anniversaire', en: 'Wedding / Anniversary' } },
      { id: 'familiar', label: { es: 'Celebración familiar', fr: 'Célébration familiale', en: 'Family celebration' } },
      { id: 'otro', label: { es: 'Otro', fr: 'Autre', en: 'Other' } }
    ],
    stepsTitle: { es: 'Cómo organizamos tu evento', fr: 'Comment nous organisons votre événement', en: 'How we organise your event' },
    steps: [
      {
        n: '01',
        title: { es: 'Nos cuentas tu idea y fecha', fr: 'Vous nous parlez de l’idée et de la date', en: 'Tell us the idea and the date' },
        text: { es: 'Cuántos sois, qué celebráis y si hay alergias o un horario concreto.', fr: 'Combien vous êtes, ce que vous célébrez, et s’il y a des allergies ou un horaire précis.', en: 'How many of you, what you are celebrating, and any allergies or a set time.' }
      },
      {
        n: '02',
        title: { es: 'Te enviamos menú y espacio a medida en 24h', fr: 'Nous vous envoyons menu et espace sur mesure en 24 h', en: 'Menu and room, tailored, within 24h' },
        text: { es: 'Propuesta cerrada: sitio, menú y precio, sin sorpresas.', fr: 'Proposition fermée : lieu, menu et prix, sans surprises.', en: 'A fixed proposal: the room, the menu and the price, with nothing left open.' }
      },
      {
        n: '03',
        title: { es: 'Llegas y disfrutas sin preocuparte de nada', fr: 'Vous arrivez et profitez sans rien à gérer', en: 'Arrive and enjoy, with nothing to arrange' },
        text: { es: 'La mesa, el servicio y los tiempos están listos cuando llegáis.', fr: 'La table, le service et le timing sont prêts à votre arrivée.', en: 'The table, the service and the timing are ready when you walk in.' }
      }
    ],
    advantagesTitle: { es: 'Ventajas de celebrar tu evento aquí', fr: 'Pourquoi célébrer ici', en: 'Why celebrate it here' },
    advantages: [
      {
        icon: 'menu',
        title: { es: 'Menús 100 % a medida', fr: 'Menus 100 % sur mesure', en: 'Menus made entirely to measure' },
        text: { es: 'Opciones para compartir, menú cerrado y adaptación a alergias.', fr: 'Options à partager, menu fermé et adaptation aux allergies.', en: 'Sharing plates, a set menu, and dishes adjusted for allergies.' }
      },
      {
        icon: 'room',
        title: { es: 'Espacio reservado', fr: 'Espace réservé', en: 'A reserved space' },
        text: { es: 'Zona privada en salón o terraza según el tamaño del grupo.', fr: 'Coin privé en salle ou en terrasse selon la taille du groupe.', en: 'A private corner in the dining room or on the terrace, depending on the size of the group.' }
      },
      {
        icon: 'care',
        title: { es: 'Organización sin estrés', fr: 'Organisation sans stress', en: 'No stress on the day' },
        text: { es: 'Un responsable coordina cada detalle antes y durante el evento.', fr: 'Une personne coordonne chaque détail avant et pendant l’événement.', en: 'One person coordinates every detail before and during the event.' }
      },
      {
        icon: 'quote',
        title: { es: 'Presupuesto cerrado', fr: 'Devis fermé', en: 'A fixed quote' },
        text: { es: 'Respuesta directa, sin compromisos ni sorpresas.', fr: 'Réponse directe, sans engagement ni surprises.', en: 'A direct reply, with no commitment and no surprises.' }
      }
    ],
    bookingTitle: { es: 'Reservas y presupuesto', fr: 'Réservations et devis', en: 'Bookings and quotes' },
    capacityLabel: { es: 'Capacidad', fr: 'Capacité', en: 'Capacity' },
    capacity: { es: 'Hasta 40 comensales', fr: 'Jusqu’à 40 convives', en: 'Up to 40 guests' },
    hoursLabel: { es: 'Horarios flexibles', fr: 'Horaires flexibles', en: 'Flexible hours' },
    hours: { es: 'También fuera del servicio habitual, con reserva previa.', fr: 'Aussi hors service habituel, avec réservation préalable.', en: 'Also outside regular service, with a booking ahead of time.' },
    guarantees: [
      { es: 'Sin coste por reserva de espacio', fr: 'Sans frais pour réserver l’espace', en: 'No charge for holding the space' },
      { es: 'Adaptación a alergias e intolerancias', fr: 'Adaptation aux allergies et intolérances', en: 'Dishes adapted for allergies and intolerances' },
      { es: 'Respuesta directa por WhatsApp en menos de 24 h', fr: 'Réponse directe par WhatsApp en moins de 24 h', en: 'A direct WhatsApp reply in under 24 hours' }
    ],
    phone: '+34600000000',
    phoneDisplay: '+34 600 00 00 00',
    whatsapp: '34600000000'
  };

  /* --- Textos de interfaz ------------------------------------------- */
  const I18N = {
    es: {
      htmlLang: 'es',
      locale: 'es-ES',
      metaTitle: 'Taberna El Norte · Cervecería y raciones en Alcobendas',
      metaDescription: 'Taberna El Norte, cervecería y raciones en Alcobendas. Carta bilingüe con alérgenos, salón y terraza, historia del local y reservas online.',
      days: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
      statusOpen: 'Abierto ahora',
      statusClosed: 'Cerrado ahora',
      statusOpensAt: 'Abre a las {time}',
      statusOpensDay: 'Abre el {day} a las {time}',
      call: 'Llamar',
      callLong: 'Llamar al restaurante',
      langLabel: 'Idioma',
      skipToMenu: 'Ir a la carta',
      skipToContent: 'Ir al contenido',
      navHome: 'Inicio',
      navMenu: 'Carta',
      navLocal: 'El local',
      navHistory: 'Historia',
      navBook: 'Reservas',
      navEvents: 'Eventos',
      eventosTitle: 'Eventos',
      eventosTypesLabel: 'Tipos de evento',
      eventosCapacityLabel: 'Capacidad',
      eventosCall: 'Llamar para presupuesto',
      eventosName: 'Nombre',
      eventosDate: 'Fecha',
      eventosGuests: 'Comensales',
      eventosType: 'Tipo de evento',
      eventosTypePlaceholder: 'Elige un tipo',
      eventosNotes: 'Comentarios',
      eventosSubmit: 'Pedir presupuesto por WhatsApp',
      eventosError: 'Rellena nombre, fecha, comensales y tipo de evento.',
      eventosWaIntro: 'Hola, soy {name}. Quiero solicitar un presupuesto para un evento en {restaurant}.',
      eventosWaType: 'Tipo',
      eventosWaDate: 'Fecha',
      eventosWaGuests: 'Comensales',
      eventosWaNotes: 'Comentarios',
      reservasModeMesa: 'Reserva de mesa',
      reservasModeEventos: 'Eventos y grupos',
      eventBookTitle: 'Eventos y grupos',
      eventBookSubtitle: 'Cuéntanos la fecha, el grupo y la idea. Te respondemos con menú y espacio.',
      eventName: 'Nombre completo',
      eventType: 'Tipo de evento',
      eventTypePlaceholder: 'Elige un tipo',
      eventTypeOther: 'Especifica el tipo de evento',
      eventTypeOtherPlaceholder: 'Ej. Bautizo, graduación, cena de aniversario...',
      eventDate: 'Fecha del evento',
      eventGuests: 'Número de comensales (máximo 40 comensales)',
      eventNotes: 'Comentarios o ideas para el evento',
      eventSubmit: 'Pedir presupuesto',
      featuredTitle: 'De la casa',
      featuredCta: 'Ver la carta completa',
      localTitle: 'El local',
      localSubtitle: 'Salón, barra y terraza. Como una taberna de barrio, con mesa para quedarse.',
      historyTitle: 'Nuestra historia',
      bookTitle: 'Reservar mesa',
      bookSubtitle: 'Elige día, hora y comensales. Verás el mensaje que recibiría el local.',
      bookName: 'Nombre',
      bookPhone: 'Teléfono',
      bookPrefix: 'Prefijo',
      bookDate: 'Fecha',
      bookTime: 'Hora',
      bookGuests: 'Comensales',
      bookNotes: 'Comentario (opcional)',
      bookSubmit: 'Confirmar reserva',
      bookClosed: 'Ese día no hay cocina. Elige otro.',
      bookNoSlots: 'No quedan horarios en esa fecha.',
      bookSuccessTitle: 'Así llega la reserva',
      bookSuccessLead: 'Este es el mensaje que recibiría el local por WhatsApp. No se envía hasta que abras WhatsApp.',
      bookWaClose: 'Cerrar',
      bookWaTry: 'Abrir el mensaje en WhatsApp',
      bookWaIntro: 'Hola, soy {name}. Me gustaría reservar mesa en Taberna El Norte.',
      bookWaNote: 'Comentario',
      bookError: 'Revisa los campos e inténtalo de nuevo.',
      bookArea: 'Zona',
      bookAreaAny: 'Sin preferencia',
      bookAreaSalon: 'Salón',
      bookAreaTerrace: 'Terraza',
      bookAreaBar: 'Barra',
      bookDemoNote: 'Vista previa. El mensaje solo sale si abres WhatsApp.',
      bookTimePlaceholder: 'Elegir hora',
      bookDatePlaceholder: 'Selecciona una fecha',
      bookGuestsPlaceholder: 'Elegir comensales',
      bookPhonePlaceholder: 'Número de teléfono',
      bookPick: 'Seleccionar',
      allergenChip: 'Alérgenos',
      allergenFilterTitle: 'Filtro de alérgenos',
      mapSearchHint: 'En la web del local, este mapa abre la ruta.',
      backHome: 'Volver al inicio',
      bookGuestsPick: 'Seleccionar',
      bookGuestOne: '1 persona',
      bookGuestMany: '{n} personas',
      allergenFilter: 'Filtrar por alérgenos',
      allergenFilterClear: 'Quitar filtros',
      allergenFilterEmpty: 'Ningún plato coincide con el filtro.',
      navLabel: 'Secciones',
      gbpTitle: 'Ficha de Google',
      gbpSubtitle: 'Vista previa de ejemplo. El teléfono, la dirección y las opiniones son ficticios.',
      gbpDemo: 'Vista previa',
      gbpPhotos: 'Fotos del local',
      gbpOpen: 'Abierto',
      gbpClosed: 'Cerrado',
      gbpCloses: '· Cierra a las {time}',
      gbpOpens: '· Abre a las {time}',
      gbpReviews: 'reseñas',
      gbpDirections: 'Cómo llegar',
      gbpCall: 'Llamar',
      gbpWebsite: 'Sitio web',
      gbpWebsiteBadge: 'Tu web aquí',
      gbpSave: 'Guardar',
      gbpTabOverview: 'Resumen',
      gbpTabMenu: 'Carta',
      gbpTabReviews: 'Opiniones',
      gbpTabPhotos: 'Fotos',
      gbpTabAbout: 'Información',
      gbpMorePhotos: '+10 fotos',
      gbpMenuHeading: 'Platos populares',
      gbpMenuCta: 'Ver la carta digital',
      gbpPhotoAll: 'Todo',
      gbpPhotoFood: 'Comida',
      gbpPhotoAmbience: 'Ambiente',
      gbpPhotoTerrace: 'Terraza',
      gbpInfoAddress: 'Dirección',
      gbpInfoHours: 'Horario de apertura',
      gbpInfoPhone: 'Teléfono',
      gbpInfoWebsite: 'Sitio web',
      quickActions: 'Acciones rápidas',
      heroEyebrow: 'Alcobendas · Desde 1998',
      heroTitle: 'El sabor de siempre.',
      heroSubtitle: 'Raciones y cocina tradicional.',
      heroKicker: 'Cocina tradicional desde 1998',
      reserve: 'Reservar mesa',
      reserveReady: 'Confirmar mesa',
      bookMissing: 'Faltan apartados por rellenar',
      reserveWhatsApp: 'Reservar mesa por WhatsApp',
      basicoWaCta: 'Reservar o pedir por WhatsApp',
      reserveOptionsTitle: 'Haz tu reserva',
      reserveOptionsLead: 'Elige cómo quieres reservar.',
      reserveOnline: 'Reservar online',
      reserveOnlineHint: 'Día, hora y comensales, en esta misma página.',
      reserveDirectWa: 'WhatsApp directo',
      reserveDirectWaHint: 'El mensaje llega directo al local.',
      reserveCallHint: 'En esta demo el número es de ejemplo.',
      directions: 'Cómo llegar',
      labelAddress: 'Dirección',
      labelToday: 'Horario de hoy',
      labelMenuDay: 'Menú del día',
      menuDayNote: 'De martes a viernes a mediodía',
      menuDayCompact: 'Menú del día (M-V)',
      hoursShort: 'Horarios',
      socialsLabel: 'Redes sociales',
      socialInstagram: 'En la web del local, esta flecha abre su Instagram: fotos, historias y novedades. Esta demo no abre la red ni envía datos.',
      socialFacebook: 'En la web del local, esta flecha abre su página de Facebook: horarios, eventos y publicaciones. Esta demo no abre la red ni envía datos.',
      socialX: 'En la web del local, esta flecha abre su perfil de X, para avisos cortos y novedades. Esta demo no abre la red ni envía datos.',
      socialTiktok: 'En la web del local, esta flecha abre su TikTok, con vídeos del restaurante. Esta demo no abre la red ni envía datos.',
      closedToday: 'Hoy cerrado',
      allHours: 'Ver todos los horarios',
      menuTitle: 'La carta',
      menuSubtitle: 'Elaborada cada mañana con producto de mercado.',
      menuTabsLabel: 'Categorías de la carta',
      dietVegetarian: '🌱 Vegetariano',
      dietVegan: '🌿 Vegano',
      allergensInDish: 'Alérgenos:',
      intolerancesInDish: 'Intolerancias',
      allergensAndIntolerances: 'Alérgenos e intolerancias',
      intolerance: 'Intolerancia',
      noAllergens: 'Sin alérgenos de declaración obligatoria',
      allergenKey: 'Leyenda de alérgenos',
      allergenTableLink: 'Ver tabla completa',
      allergenTableTitle: 'Tabla de alérgenos por plato',
      allergenInfoHint: 'Toca una sigla (GLU, LAC...) para ver su nombre',
      allergenInfoClear: 'Quitar',
      allergenTableHint: 'Desplaza la tabla en horizontal para ver los catorce alérgenos.',
      close: 'Cerrar',
      dish: 'Plato',
      staffNotice: 'Consulta a nuestro personal la información completa.',
      vatNotice: 'Precios con IVA incluido. Pan y aceite: 1,20 € por persona (excepto en Menú del Día, donde está incluido).',
      reviewsTitle: 'Opiniones',
      reviewsDemo: 'Reseñas de demostración',
      reviewsScore: '· {count} opiniones de ejemplo',
      demoCallNote: 'Número de ejemplo. En la web del local, este botón llama de verdad.',
      demoRouteNote: 'Dirección de ejemplo. En la web del local, esto abre la ruta.',
      demoSaveNote: 'Vista previa. En la ficha real, esto guarda el local en Google.',
      localGuide: 'Local Guide',
      reviewsOnGoogle: 'Ver las {count} opiniones en Google ↗',
      ratingOf: '{rating} de 5 estrellas',
      mapTitle: 'Dónde estamos',
      openInMaps: 'Abrir en Google Maps ↗',
      mapConsentText: 'El mapa se carga desde Google Maps. Acepta las cookies de terceros para verlo aquí.',
      mapConsentBtn: 'Cargar el mapa',
      mapFrameTitle: 'Mapa de la ubicación de Taberna El Norte en Alcobendas',
      kitchenHours: 'Horario de cocina',
      closed: 'Cerrado',
      contact: 'Reservas y contacto',
      locationTitle: 'Ubicación y reservas',
      viewOnMap: 'Ver en mapa ↗',
      callDirect: 'Llamar directamente',
      credit: '© {year} {name} · Carta digital ultrarrápida creada por',
      demoCreditLead: 'Web demo desarrollada por',
      demoCreditPlan: '· Realizada con el Plan Gastro Premium',
      mesaLink: 'Modo QR en mesa',
      groupsNotice: 'Mesas de más de 8 personas con reserva previa de 24h.',
      legalTitle: 'Información legal',
      legalNotice: 'Aviso legal',
      privacy: 'Política de privacidad',
      cookies: 'Política de cookies',
      cookieSettings: 'Configurar cookies',
      developedBy: 'Web desarrollada por',
      tagline: 'Carta digital ultrarrápida',
      demoRibbon: 'Web de demostración',
      demoNotice: 'Maqueta de ejemplo de VisiWeb Madrid. El negocio, los precios, los horarios y las reseñas son ficticios.',
      cookieTitle: 'Cookies en esta web',
      cookieText: 'Usamos cookies propias necesarias y, si lo aceptas, servicios de terceros como el mapa de Google Maps. Sin tu consentimiento no se carga ningún contenido externo.',
      cookieAccept: 'Aceptar',
      cookieReject: 'Rechazar',
      cookieConfigure: 'Configurar',
      cookieSave: 'Guardar preferencias',
      cookieNecessary: 'Necesarias (siempre activas)',
      cookieNecessaryHelp: 'Imprescindibles para recordar el idioma y tus preferencias de cookies.',
      cookieMap: 'Mapa de Google Maps',
      cookieMapHelp: 'Permite mostrar el mapa incrustado con nuestra ubicación.',
      cookieAnalytics: 'Estadísticas',
      cookieAnalyticsHelp: 'Medición anónima de visitas. En esta demo no se carga ninguna herramienta.'
    },
    en: {
      htmlLang: 'en',
      locale: 'en-GB',
      metaTitle: 'Taberna El Norte · Beer house and sharing plates in Alcobendas',
      metaDescription: 'Taberna El Norte, a beer house in Alcobendas. Bilingual menu with allergens, dining room and terrace, our story, and online table booking.',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      statusOpen: 'Open now',
      statusClosed: 'Closed now',
      statusOpensAt: 'Opens at {time}',
      statusOpensDay: 'Opens on {day} at {time}',
      call: 'Call',
      callLong: 'Call the restaurant',
      langLabel: 'Language',
      skipToMenu: 'Skip to the menu',
      skipToContent: 'Skip to content',
      navHome: 'Home',
      navMenu: 'Menu',
      navLocal: 'The venue',
      navHistory: 'Our story',
      navBook: 'Book',
      navEvents: 'Events',
      eventosTitle: 'Events',
      eventosTypesLabel: 'Event types',
      eventosCapacityLabel: 'Capacity',
      eventosCall: 'Call for a quote',
      eventosName: 'Name',
      eventosDate: 'Date',
      eventosGuests: 'Guests',
      eventosType: 'Event type',
      eventosTypePlaceholder: 'Choose a type',
      eventosNotes: 'Comments',
      eventosSubmit: 'Request a quote on WhatsApp',
      eventosError: 'Please fill in name, date, guests and event type.',
      eventosWaIntro: 'Hello, this is {name}. I would like a quote for an event at {restaurant}.',
      eventosWaType: 'Type',
      eventosWaDate: 'Date',
      eventosWaGuests: 'Guests',
      eventosWaNotes: 'Comments',
      reservasModeMesa: 'Table booking',
      reservasModeEventos: 'Events and groups',
      eventBookTitle: 'Events and groups',
      eventBookSubtitle: 'Tell us the date, the group and the idea. We reply with a menu and a room.',
      eventName: 'Full name',
      eventType: 'Event type',
      eventTypePlaceholder: 'Choose a type',
      eventTypeOther: 'Specify the event type',
      eventTypeOtherPlaceholder: 'E.g. christening, graduation, anniversary dinner...',
      eventDate: 'Event date',
      eventGuests: 'Number of guests (maximum 40 guests)',
      eventNotes: 'Comments or ideas for the event',
      eventSubmit: 'Request a quote',
      featuredTitle: 'House favourites',
      featuredCta: 'See the full menu',
      localTitle: 'The venue',
      localSubtitle: 'Dining room, bar and terrace. A neighbourhood tavern, with a table worth staying for.',
      historyTitle: 'Our story',
      bookTitle: 'Book a table',
      bookSubtitle: 'Choose a day, time and party size. You will see the message the venue would receive.',
      bookName: 'Name',
      bookPhone: 'Phone',
      bookPrefix: 'Prefix',
      bookDate: 'Date',
      bookTime: 'Time',
      bookGuests: 'Guests',
      bookNotes: 'Notes (optional)',
      bookSubmit: 'Confirm booking',
      bookClosed: 'The kitchen is closed that day. Please pick another.',
      bookNoSlots: 'No times left on that date.',
      bookSuccessTitle: 'This is the booking',
      bookSuccessLead: 'This is the WhatsApp message the venue would get. Nothing is sent until you open WhatsApp.',
      bookWaClose: 'Close',
      bookWaTry: 'Open the message in WhatsApp',
      bookWaIntro: 'Hello, this is {name}. I would like to book a table at Taberna El Norte.',
      bookWaNote: 'Note',
      bookError: 'Please check the fields and try again.',
      bookArea: 'Area',
      bookAreaAny: 'No preference',
      bookAreaSalon: 'Dining room',
      bookAreaTerrace: 'Terrace',
      bookAreaBar: 'Bar',
      bookDemoNote: 'Preview. The message only leaves if you open WhatsApp.',
      bookTimePlaceholder: 'Choose a time',
      bookDatePlaceholder: 'Select a date',
      bookGuestsPlaceholder: 'Choose guests',
      bookPhonePlaceholder: 'Phone number',
      bookPick: 'Select',
      allergenChip: 'Allergens',
      allergenFilterTitle: 'Allergen filter',
      mapSearchHint: 'On the real site, this map opens the route.',
      backHome: 'Back to top',
      bookGuestsPick: 'Select',
      bookGuestOne: '1 guest',
      bookGuestMany: '{n} guests',
      allergenFilter: 'Filter by allergen',
      allergenFilterClear: 'Clear filters',
      allergenFilterEmpty: 'No dishes match this filter.',
      navLabel: 'Sections',
      gbpTitle: 'Google Business profile',
      gbpSubtitle: 'Sample preview. The phone, address and reviews are fictional.',
      gbpDemo: 'Preview',
      gbpPhotos: 'Venue photos',
      gbpOpen: 'Open',
      gbpClosed: 'Closed',
      gbpCloses: '· Closes at {time}',
      gbpOpens: '· Opens at {time}',
      gbpReviews: 'reviews',
      gbpDirections: 'Directions',
      gbpCall: 'Call',
      gbpWebsite: 'Website',
      gbpWebsiteBadge: 'Your site here',
      gbpSave: 'Save',
      gbpTabOverview: 'Overview',
      gbpTabMenu: 'Menu',
      gbpTabReviews: 'Reviews',
      gbpTabPhotos: 'Photos',
      gbpTabAbout: 'About',
      gbpMorePhotos: '+10 photos',
      gbpMenuHeading: 'Popular dishes',
      gbpMenuCta: 'Open the digital menu',
      gbpPhotoAll: 'All',
      gbpPhotoFood: 'Food',
      gbpPhotoAmbience: 'Atmosphere',
      gbpPhotoTerrace: 'Terrace',
      gbpInfoAddress: 'Address',
      gbpInfoHours: 'Opening hours',
      gbpInfoPhone: 'Phone',
      gbpInfoWebsite: 'Website',
      quickActions: 'Quick actions',
      heroEyebrow: 'Alcobendas · Since 1998',
      heroTitle: 'The flavour you remember.',
      heroSubtitle: 'Sharing plates and traditional cooking.',
      heroKicker: 'Traditional cooking since 1998',
      reserve: 'Book a table',
      reserveReady: 'Confirm table',
      bookMissing: 'Some fields are still empty',
      reserveWhatsApp: 'Book a table on WhatsApp',
      basicoWaCta: 'Book or order on WhatsApp',
      reserveOptionsTitle: 'Book your table',
      reserveOptionsLead: 'Choose how you want to book.',
      reserveOnline: 'Book online',
      reserveOnlineHint: 'Day, time and party size, on this page.',
      reserveDirectWa: 'Direct WhatsApp',
      reserveDirectWaHint: 'The message goes straight to the venue.',
      reserveCallHint: 'The number in this demo is a sample.',
      directions: 'Get directions',
      labelAddress: 'Address',
      labelToday: "Today's hours",
      labelMenuDay: 'Set lunch',
      menuDayNote: 'Tuesday to Friday, at lunch',
      menuDayCompact: 'Set lunch (Tue–Fri)',
      hoursShort: 'Hours',
      socialsLabel: 'Social media',
      socialInstagram: 'On the venue site, this arrow opens its Instagram: photos, stories and news. This demo does not open the network or send any data.',
      socialFacebook: 'On the venue site, this arrow opens its Facebook page: hours, events and posts. This demo does not open the network or send any data.',
      socialX: 'On the venue site, this arrow opens its X profile, for short updates and news. This demo does not open the network or send any data.',
      socialTiktok: 'On the venue site, this arrow opens its TikTok, with videos of the restaurant. This demo does not open the network or send any data.',
      closedToday: 'Closed today',
      allHours: 'See all opening hours',
      menuTitle: 'The menu',
      menuSubtitle: 'Cooked every morning with market produce.',
      menuTabsLabel: 'Menu categories',
      dietVegetarian: '🌱 Vegetarian',
      dietVegan: '🌿 Vegan',
      allergensInDish: 'Allergens:',
      intolerancesInDish: 'Intolerances',
      allergensAndIntolerances: 'Allergens and intolerances',
      intolerance: 'Intolerance',
      noAllergens: 'No allergens that must be declared',
      allergenKey: 'Allergen key',
      allergenTableLink: 'View the full table',
      allergenTableTitle: 'Allergen table by dish',
      allergenInfoHint: 'Tap a code (GLU, LAC...) to see its name',
      allergenInfoClear: 'Clear',
      allergenTableHint: 'Scroll the table sideways to see all fourteen allergens.',
      close: 'Close',
      dish: 'Dish',
      staffNotice: 'Ask our staff for the full information.',
      vatNotice: 'Prices include VAT. Bread and olive oil: €1.20 per person (except on the set lunch, where it is included).',
      reviewsTitle: 'Reviews',
      reviewsDemo: 'Sample reviews',
      reviewsScore: '· {count} sample reviews',
      demoCallNote: 'Sample number. On the real site, this button places the call.',
      demoRouteNote: 'Sample address. On the real site, this opens the route.',
      demoSaveNote: 'Preview. On the real listing, this saves the place in Google.',
      localGuide: 'Local Guide',
      reviewsOnGoogle: 'See all {count} reviews on Google ↗',
      ratingOf: '{rating} out of 5 stars',
      mapTitle: 'Where we are',
      openInMaps: 'Open in Google Maps ↗',
      mapConsentText: 'The map is loaded from Google Maps. Accept third-party cookies to see it here.',
      mapConsentBtn: 'Load the map',
      mapFrameTitle: 'Map showing the location of Taberna El Norte in Alcobendas',
      kitchenHours: 'Kitchen hours',
      closed: 'Closed',
      contact: 'Bookings and contact',
      locationTitle: 'Location & bookings',
      viewOnMap: 'View on map ↗',
      callDirect: 'Call us directly',
      credit: '© {year} {name} · Ultra-fast digital menu built by',
      demoCreditLead: 'Demo website built by',
      demoCreditPlan: '· Built with the Gastro Premium Plan',
      mesaLink: 'Table QR mode',
      groupsNotice: 'Tables for more than 8 guests need a booking 24 hours in advance.',
      legalTitle: 'Legal information',
      legalNotice: 'Legal notice',
      privacy: 'Privacy policy',
      cookies: 'Cookie policy',
      cookieSettings: 'Cookie settings',
      developedBy: 'Website built by',
      tagline: 'Ultra-fast digital menu',
      demoRibbon: 'Demo website',
      demoNotice: 'Sample website by VisiWeb Madrid. The business, prices, opening hours and reviews are fictional.',
      cookieTitle: 'Cookies on this site',
      cookieText: 'We use necessary first-party cookies and, with your consent, third-party services such as the Google Maps embed. No external content loads without your permission.',
      cookieAccept: 'Accept',
      cookieReject: 'Reject',
      cookieConfigure: 'Configure',
      cookieSave: 'Save preferences',
      cookieNecessary: 'Necessary (always on)',
      cookieNecessaryHelp: 'Required to remember your language and cookie choices.',
      cookieMap: 'Google Maps embed',
      cookieMapHelp: 'Allows the embedded map with our location to be displayed.',
      cookieAnalytics: 'Analytics',
      cookieAnalyticsHelp: 'Anonymous visit measurement. No analytics tool is loaded in this demo.'
    },
    fr: {
      htmlLang: 'fr',
      locale: 'fr-FR',
      metaTitle: 'Taberna El Norte · Brasserie et raciones à Alcobendas',
      metaDescription: 'Taberna El Norte, brasserie et raciones à Alcobendas. Carte trilingue avec allergènes, salle et terrasse, histoire du lieu et réservations en ligne.',
      days: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
      statusOpen: 'Ouvert maintenant',
      statusClosed: 'Fermé maintenant',
      statusOpensAt: 'Ouvre à {time}',
      statusOpensDay: 'Ouvre le {day} à {time}',
      call: 'Appeler',
      callLong: 'Appeler le restaurant',
      langLabel: 'Langue',
      skipToMenu: 'Aller à la carte',
      skipToContent: 'Aller au contenu',
      navHome: 'Accueil',
      navMenu: 'Carte',
      navLocal: 'Le lieu',
      navHistory: 'Histoire',
      navBook: 'Réservations',
      navEvents: 'Événements',
      eventosTitle: 'Événements',
      eventosTypesLabel: 'Types d’événement',
      eventosCapacityLabel: 'Capacité',
      eventosCall: 'Appeler pour un devis',
      eventosName: 'Nom',
      eventosDate: 'Date',
      eventosGuests: 'Convives',
      eventosType: 'Type d’événement',
      eventosTypePlaceholder: 'Choisir un type',
      eventosNotes: 'Commentaires',
      eventosSubmit: 'Demander un devis sur WhatsApp',
      eventosError: 'Indiquez le nom, la date, les convives et le type d’événement.',
      eventosWaIntro: 'Bonjour, je suis {name}. Je voudrais demander un devis pour un événement chez {restaurant}.',
      eventosWaType: 'Type',
      eventosWaDate: 'Date',
      eventosWaGuests: 'Convives',
      eventosWaNotes: 'Commentaires',
      reservasModeMesa: 'Réservation de table',
      reservasModeEventos: 'Événements et groupes',
      eventBookTitle: 'Événements et groupes',
      eventBookSubtitle: 'Parlez-nous de la date, du groupe et de l’idée. Nous répondons avec un menu et un espace.',
      eventName: 'Nom complet',
      eventType: 'Type d’événement',
      eventTypePlaceholder: 'Choisir un type',
      eventTypeOther: 'Précisez le type d’événement',
      eventTypeOtherPlaceholder: 'Ex. baptême, remise de diplôme, dîner d’anniversaire...',
      eventDate: 'Date de l’événement',
      eventGuests: 'Nombre de convives (maximum 40 convives)',
      eventNotes: 'Commentaires ou idées pour l’événement',
      eventSubmit: 'Demander un devis',
      featuredTitle: 'Spécialités de la maison',
      featuredCta: 'Voir la carte complète',
      localTitle: 'Le lieu',
      localSubtitle: 'Salle, bar et terrasse. Comme une taverne de quartier, avec une table où l’on aime rester.',
      historyTitle: 'Notre histoire',
      bookTitle: 'Réserver une table',
      bookSubtitle: 'Choisissez le jour, l’heure et le nombre de convives. Vous verrez le message que recevrait le restaurant.',
      bookName: 'Nom',
      bookPhone: 'Téléphone',
      bookPrefix: 'Indicatif',
      bookDate: 'Date',
      bookTime: 'Heure',
      bookGuests: 'Convives',
      bookNotes: 'Commentaire (facultatif)',
      bookSubmit: 'Confirmer la réservation',
      bookClosed: 'La cuisine est fermée ce jour-là. Choisissez une autre date.',
      bookNoSlots: 'Plus d’horaires disponibles à cette date.',
      bookSuccessTitle: 'Voici la réservation',
      bookSuccessLead: 'Voici le message WhatsApp que recevrait le restaurant. Rien n’est envoyé tant que vous n’ouvrez pas WhatsApp.',
      bookWaClose: 'Fermer',
      bookWaTry: 'Ouvrir le message dans WhatsApp',
      bookWaIntro: 'Bonjour, je suis {name}. Je voudrais réserver une table à Taberna El Norte.',
      bookWaNote: 'Commentaire',
      bookError: 'Vérifiez les champs et réessayez.',
      bookArea: 'Zone',
      bookAreaAny: 'Sans préférence',
      bookAreaSalon: 'Salle',
      bookAreaTerrace: 'Terrasse',
      bookAreaBar: 'Bar',
      bookDemoNote: 'Aperçu. Le message ne part que si vous ouvrez WhatsApp.',
      bookTimePlaceholder: 'Choisir l’heure',
      bookDatePlaceholder: 'Sélectionner une date',
      bookGuestsPlaceholder: 'Choisir les convives',
      bookPhonePlaceholder: 'Numéro de téléphone',
      bookPick: 'Sélectionner',
      allergenChip: 'Allergènes',
      allergenFilterTitle: 'Filtre d’allergènes',
      mapSearchHint: 'Sur le site du restaurant, cette carte ouvre l’itinéraire.',
      backHome: 'Retour en haut',
      bookGuestsPick: 'Sélectionner',
      bookGuestOne: '1 personne',
      bookGuestMany: '{n} personnes',
      allergenFilter: 'Filtrer par allergènes',
      allergenFilterClear: 'Effacer les filtres',
      allergenFilterEmpty: 'Aucun plat ne correspond au filtre.',
      navLabel: 'Sections',
      gbpTitle: 'Fiche Google',
      gbpSubtitle: 'Aperçu d’exemple. Le téléphone, l’adresse et les avis sont fictifs.',
      gbpDemo: 'Aperçu',
      gbpPhotos: 'Photos du lieu',
      gbpOpen: 'Ouvert',
      gbpClosed: 'Fermé',
      gbpCloses: '· Ferme à {time}',
      gbpOpens: '· Ouvre à {time}',
      gbpReviews: 'avis',
      gbpDirections: 'Itinéraire',
      gbpCall: 'Appeler',
      gbpWebsite: 'Site web',
      gbpWebsiteBadge: 'Votre site ici',
      gbpSave: 'Enregistrer',
      gbpTabOverview: 'Aperçu',
      gbpTabMenu: 'Carte',
      gbpTabReviews: 'Avis',
      gbpTabPhotos: 'Photos',
      gbpTabAbout: 'Informations',
      gbpMorePhotos: '+10 photos',
      gbpMenuHeading: 'Plats populaires',
      gbpMenuCta: 'Voir la carte numérique',
      gbpPhotoAll: 'Tout',
      gbpPhotoFood: 'Cuisine',
      gbpPhotoAmbience: 'Ambiance',
      gbpPhotoTerrace: 'Terrasse',
      gbpInfoAddress: 'Adresse',
      gbpInfoHours: 'Horaires d’ouverture',
      gbpInfoPhone: 'Téléphone',
      gbpInfoWebsite: 'Site web',
      quickActions: 'Actions rapides',
      heroEyebrow: 'Alcobendas · Depuis 1998',
      heroTitle: 'Le goût de toujours.',
      heroSubtitle: 'Tapas à partager et cuisine traditionnelle.',
      heroKicker: 'Cuisine traditionnelle depuis 1998',
      reserve: 'Réserver une table',
      reserveReady: 'Confirmer la table',
      bookMissing: 'Il reste des champs à remplir',
      reserveWhatsApp: 'Réserver une table sur WhatsApp',
      basicoWaCta: 'Réserver ou commander sur WhatsApp',
      reserveOptionsTitle: 'Faites votre réservation',
      reserveOptionsLead: 'Choisissez comment vous souhaitez réserver.',
      reserveOnline: 'Réserver en ligne',
      reserveOnlineHint: 'Jour, heure et convives, sur cette page.',
      reserveDirectWa: 'WhatsApp direct',
      reserveDirectWaHint: 'Le message arrive directement au restaurant.',
      reserveCallHint: 'Dans cette démo, le numéro est un exemple.',
      directions: 'Itinéraire',
      labelAddress: 'Adresse',
      labelToday: 'Horaires du jour',
      labelMenuDay: 'Menu du jour',
      menuDayNote: 'Du mardi au vendredi à midi',
      menuDayCompact: 'Menu du jour (mar–ven)',
      hoursShort: 'Horaires',
      socialsLabel: 'Réseaux sociaux',
      socialInstagram: 'Sur le site du restaurant, cette flèche ouvre son Instagram : photos, stories et nouveautés. Cette démo n’ouvre pas le réseau et n’envoie aucune donnée.',
      socialFacebook: 'Sur le site du restaurant, cette flèche ouvre sa page Facebook : horaires, événements et publications. Cette démo n’ouvre pas le réseau et n’envoie aucune donnée.',
      socialX: 'Sur le site du restaurant, cette flèche ouvre son profil X, pour des annonces courtes et des nouveautés. Cette démo n’ouvre pas le réseau et n’envoie aucune donnée.',
      socialTiktok: 'Sur le site du restaurant, cette flèche ouvre son TikTok, avec des vidéos du restaurant. Cette démo n’ouvre pas le réseau et n’envoie aucune donnée.',
      closedToday: 'Fermé aujourd’hui',
      allHours: 'Voir tous les horaires',
      menuTitle: 'La carte',
      menuSubtitle: 'Préparé chaque matin avec des produits du marché.',
      menuTabsLabel: 'Catégories de la carte',
      dietVegetarian: '🌱 Végétarien',
      dietVegan: '🌿 Végan',
      allergensInDish: 'Allergènes :',
      intolerancesInDish: 'Intolérances',
      allergensAndIntolerances: 'Allergènes et intolérances',
      intolerance: 'Intolérance',
      noAllergens: 'Sans allergènes à déclaration obligatoire',
      allergenKey: 'Légende des allergènes',
      allergenTableLink: 'Voir le tableau complet',
      allergenTableTitle: 'Tableau des allergènes par plat',
      allergenInfoHint: 'Touchez un code (GLU, LAC...) pour voir son nom',
      allergenInfoClear: 'Effacer',
      allergenTableHint: 'Faites défiler le tableau horizontalement pour voir les quatorze allergènes.',
      close: 'Fermer',
      dish: 'Plat',
      staffNotice: 'Demandez à notre personnel les informations complètes.',
      vatNotice: 'Prix TTC. Pain et huile : 1,20 € par personne (sauf au menu du jour, où c’est inclus).',
      reviewsTitle: 'Avis',
      reviewsDemo: 'Avis de démonstration',
      reviewsScore: '· {count} avis d’exemple',
      demoCallNote: 'Numéro d’exemple. Sur le site du restaurant, ce bouton passe vraiment l’appel.',
      demoRouteNote: 'Adresse d’exemple. Sur le site du restaurant, cela ouvre l’itinéraire.',
      demoSaveNote: 'Aperçu. Sur la fiche réelle, cela enregistre le lieu dans Google.',
      localGuide: 'Local Guide',
      reviewsOnGoogle: 'Voir les {count} avis sur Google ↗',
      ratingOf: '{rating} sur 5 étoiles',
      mapTitle: 'Où nous trouver',
      openInMaps: 'Ouvrir dans Google Maps ↗',
      mapConsentText: 'La carte est chargée depuis Google Maps. Acceptez les cookies tiers pour la voir ici.',
      mapConsentBtn: 'Charger la carte',
      mapFrameTitle: 'Carte de l’emplacement de Taberna El Norte à Alcobendas',
      kitchenHours: 'Horaires de cuisine',
      closed: 'Fermé',
      contact: 'Réservations et contact',
      locationTitle: 'Emplacement et réservations',
      viewOnMap: 'Voir sur la carte ↗',
      callDirect: 'Appeler directement',
      credit: '© {year} {name} · Carte numérique ultra-rapide créée par',
      demoCreditLead: 'Site démo développé par',
      demoCreditPlan: '· Réalisé avec le Plan Digitalización Total',
      mesaLink: 'Mode QR à table',
      groupsNotice: 'Tables de plus de 8 personnes avec réservation 24 h à l’avance.',
      legalTitle: 'Informations légales',
      legalNotice: 'Mentions légales',
      privacy: 'Politique de confidentialité',
      cookies: 'Politique de cookies',
      cookieSettings: 'Configurer les cookies',
      developedBy: 'Site développé par',
      tagline: 'Carte numérique ultra-rapide',
      demoRibbon: 'Site de démonstration',
      demoNotice: 'Maquette d’exemple de VisiWeb Madrid. Le commerce, les prix, les horaires et les avis sont fictifs.',
      cookieTitle: 'Cookies sur ce site',
      cookieText: 'Nous utilisons des cookies propres nécessaires et, si vous acceptez, des services tiers comme la carte Google Maps. Sans votre consentement, aucun contenu externe n’est chargé.',
      cookieAccept: 'Accepter',
      cookieReject: 'Refuser',
      cookieConfigure: 'Configurer',
      cookieSave: 'Enregistrer les préférences',
      cookieNecessary: 'Nécessaires (toujours actives)',
      cookieNecessaryHelp: 'Indispensables pour mémoriser la langue et vos préférences de cookies.',
      cookieMap: 'Carte Google Maps',
      cookieMapHelp: 'Permet d’afficher la carte intégrée avec notre emplacement.',
      cookieAnalytics: 'Statistiques',
      cookieAnalyticsHelp: 'Mesure anonyme des visites. Aucun outil n’est chargé dans cette démo.'
    }
  };

  /* --- Mensajes de WhatsApp ----------------------------------------- */
  const WHATSAPP_TEXT = {
    es: 'Hola, me gustaría reservar mesa en Taberna El Norte. Seríamos [nº de comensales] el [día] a las [hora]. Gracias.',
    en: 'Hello, I would like to book a table at Taberna El Norte for [number of guests] on [day] at [time]. Thank you.',
    fr: 'Bonjour, je voudrais réserver une table à Taberna El Norte pour [nombre de convives] le [jour] à [heure]. Merci.'
  };

  return {
    plan: PLAN,
    developer: DEVELOPER,
    business: BUSINESS,
    images: IMAGES,
    hours: HOURS,
    allergens: ALLERGENS,
    dietTags: DIET_TAGS,
    menu: MENU,
    reviews: REVIEWS,
    local: LOCAL,
    history: HISTORY,
    eventos: EVENTOS,
    gbp: GBP,
    booking: BOOKING,
    featured: FEATURED,
    i18n: I18N,
    whatsappText: WHATSAPP_TEXT,
    legalDocs: {
      notice: {
        es: [
          { h: '1. Titular', p: 'El sitio web pertenece a {name}, con domicilio en {address}. Teléfono de contacto: {phone}.' },
          { h: '2. Objeto', p: 'Esta web informa sobre el local, su carta, horarios y canales de contacto o reserva. Los datos de la demo son de ejemplo salvo que el restaurante indique lo contrario.' },
          { h: '3. Propiedad intelectual', p: 'Textos, fotografías, logotipos y diseño pertenecen a {name} o a sus licenciantes. Queda prohibida su reproducción sin autorización, salvo el uso personal de la carta digital.' },
          { h: '4. Responsabilidad', p: 'La información se ofrece de buena fe. Precios, alérgenos y disponibilidad pueden variar; prevalece lo indicado en el local. {name} no responde de interrupciones ajenas al servicio (red, dispositivo o terceros).' },
          { h: '5. Enlaces', p: 'Los enlaces a WhatsApp, mapas u otras plataformas se abren en servicios de terceros sujetos a sus propias condiciones.' },
          { h: '6. Legislación', p: 'Se aplica la legislación española. Para cualquier controversia, las partes se someten a los juzgados del domicilio del titular, salvo norma imperativa en contrario.' }
        ],
        en: [
          { h: '1. Owner', p: 'This website belongs to {name}, based at {address}. Contact phone: {phone}.' },
          { h: '2. Purpose', p: 'This site provides information about the venue, its menu, opening hours and booking or contact channels. Demo data is sample content unless the restaurant states otherwise.' },
          { h: '3. Intellectual property', p: 'Texts, photos, logos and design belong to {name} or its licensors. Reproduction without permission is not allowed, except personal use of the digital menu.' },
          { h: '4. Liability', p: 'Information is provided in good faith. Prices, allergens and availability may change; what is stated in the venue prevails. {name} is not responsible for outages outside its control (network, device or third parties).' },
          { h: '5. Links', p: 'Links to WhatsApp, maps or other platforms open third-party services under their own terms.' },
          { h: '6. Governing law', p: 'Spanish law applies. Disputes are submitted to the courts of the owner’s domicile, unless mandatory rules say otherwise.' }
        ],
        fr: [
          { h: '1. Éditeur', p: 'Ce site appartient à {name}, dont le siège est situé au {address}. Téléphone : {phone}.' },
          { h: '2. Objet', p: 'Ce site présente l’établissement, sa carte, ses horaires et les moyens de contact ou de réservation. Les données de démo sont fictives sauf indication contraire du restaurant.' },
          { h: '3. Propriété intellectuelle', p: 'Textes, photos, logos et design appartiennent à {name} ou à ses concédants. Toute reproduction non autorisée est interdite, sauf usage personnel de la carte numérique.' },
          { h: '4. Responsabilité', p: 'Les informations sont fournies de bonne foi. Prix, allergènes et disponibilité peuvent varier ; prévaut ce qui est indiqué sur place. {name} n’est pas responsable des interruptions hors de son contrôle (réseau, appareil ou tiers).' },
          { h: '5. Liens', p: 'Les liens vers WhatsApp, cartes ou autres plateformes ouvrent des services tiers soumis à leurs propres conditions.' },
          { h: '6. Droit applicable', p: 'Le droit espagnol s’applique. Les litiges sont soumis aux tribunaux du domicile de l’éditeur, sauf disposition impérative contraire.' }
        ]
      },
      privacy: {
        es: [
          { h: '1. Responsable', p: 'El responsable del tratamiento es {name}, con domicilio en {address}. Contacto: {phone}.' },
          { h: '2. Datos que tratamos', p: 'Según el uso de la web podemos tratar: idioma y preferencias de cookies; datos que indiques al reservar o escribir (nombre, teléfono, fecha, comensales, mensaje); y datos técnicos básicos del navegador necesarios para mostrar la página.' },
          { h: '3. Finalidad y base legal', p: 'Atender reservas y consultas (ejecución de medidas precontractuales o interés legítimo); recordar idioma y consentimiento de cookies (interés legítimo / consentimiento); y, si aceptas, cargar el mapa de Google Maps (consentimiento).' },
          { h: '4. Destinatarios', p: 'No vendemos tus datos. Pueden intervenir encargados tecnológicos (alojamiento) y, solo si das consentimiento, Google para el mapa incrustado. Si usas WhatsApp, Meta trata el contenido de esa conversación según sus condiciones.' },
          { h: '5. Conservación', p: 'Las preferencias de cookies se guardan en tu dispositivo. Los mensajes de reserva o consulta se conservan el tiempo necesario para gestionarlos y, en su caso, obligaciones legales.' },
          { h: '6. Derechos', p: 'Puedes solicitar acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo o llamando a {name} ({phone}). También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).' }
        ],
        en: [
          { h: '1. Controller', p: 'The data controller is {name}, based at {address}. Contact: {phone}.' },
          { h: '2. Data we process', p: 'Depending on how you use the site we may process: language and cookie preferences; details you provide when booking or messaging (name, phone, date, party size, message); and basic browser data needed to display the page.' },
          { h: '3. Purpose and legal basis', p: 'Handling bookings and enquiries (pre-contractual steps or legitimate interest); remembering language and cookie choices (legitimate interest / consent); and, if you accept, loading the Google Maps embed (consent).' },
          { h: '4. Recipients', p: 'We do not sell your data. Technology providers (hosting) may process data, and Google only if you consent to the map embed. If you use WhatsApp, Meta processes that chat under its own terms.' },
          { h: '5. Retention', p: 'Cookie preferences stay on your device. Booking or enquiry messages are kept as long as needed to handle them and meet any legal duties.' },
          { h: '6. Rights', p: 'You may request access, rectification, erasure, objection, restriction and portability by contacting {name} ({phone}). You may also complain to the Spanish Data Protection Agency (aepd.es).' }
        ],
        fr: [
          { h: '1. Responsable', p: 'Le responsable du traitement est {name}, situé au {address}. Contact : {phone}.' },
          { h: '2. Données traitées', p: 'Selon l’usage du site, nous pouvons traiter : langue et préférences de cookies ; données que vous indiquez pour réserver ou écrire (nom, téléphone, date, convives, message) ; et données techniques de base du navigateur nécessaires à l’affichage.' },
          { h: '3. Finalités et bases légales', p: 'Gérer réservations et demandes (mesures précontractuelles ou intérêt légitime) ; mémoriser la langue et le consentement cookies (intérêt légitime / consentement) ; et, si vous acceptez, charger Google Maps (consentement).' },
          { h: '4. Destinataires', p: 'Nous ne vendons pas vos données. Des prestataires techniques (hébergement) peuvent intervenir et, seulement avec votre consentement, Google pour la carte. Si vous utilisez WhatsApp, Meta traite cette conversation selon ses conditions.' },
          { h: '5. Conservation', p: 'Les préférences de cookies restent sur votre appareil. Les messages de réservation ou de contact sont conservés le temps nécessaire à leur traitement et, le cas échéant, aux obligations légales.' },
          { h: '6. Droits', p: 'Vous pouvez demander l’accès, la rectification, l’effacement, l’opposition, la limitation et la portabilité en contactant {name} ({phone}). Vous pouvez aussi saisir l’Agence espagnole de protection des données (aepd.es).' }
        ]
      },
      cookies: {
        es: [
          { h: '1. Qué son', p: 'Las cookies son pequeños archivos que el navegador guarda en tu dispositivo. Esta web de {name} usa cookies propias necesarias y, solo si lo aceptas, servicios de terceros.' },
          { h: '2. Cookies necesarias', p: 'Imprescindibles para recordar el idioma y tu decisión sobre cookies. No requieren consentimiento y no se usan con fines publicitarios.' },
          { h: '3. Cookies o servicios opcionales', p: 'Si das tu consentimiento, puede cargarse el mapa de Google Maps, que puede instalar cookies de Google. Sin ese consentimiento el mapa no se muestra.' },
          { h: '4. Gestión', p: 'Puedes aceptar, rechazar o configurar el consentimiento desde el aviso de cookies de esta web, y borrar o bloquear cookies desde la configuración de tu navegador.' },
          { h: '5. Más información', p: 'Para dudas sobre cookies o privacidad, contacta con {name} en {phone}. El responsable es el mismo indicado en la política de privacidad.' }
        ],
        en: [
          { h: '1. What they are', p: 'Cookies are small files stored by your browser. This {name} website uses necessary first-party cookies and, only if you accept, third-party services.' },
          { h: '2. Necessary cookies', p: 'Required to remember your language and cookie choice. They do not need consent and are not used for advertising.' },
          { h: '3. Optional cookies or services', p: 'With your consent, the Google Maps embed may load and Google may set cookies. Without that consent the map is not shown.' },
          { h: '4. How to manage them', p: 'You can accept, reject or configure consent in this site’s cookie notice, and delete or block cookies in your browser settings.' },
          { h: '5. More information', p: 'For questions about cookies or privacy, contact {name} at {phone}. The controller is the same as in the privacy policy.' }
        ],
        fr: [
          { h: '1. Définition', p: 'Les cookies sont de petits fichiers enregistrés par le navigateur. Ce site de {name} utilise des cookies propres nécessaires et, seulement si vous acceptez, des services tiers.' },
          { h: '2. Cookies nécessaires', p: 'Indispensables pour mémoriser la langue et votre choix de cookies. Ils ne nécessitent pas de consentement et ne servent pas à la publicité.' },
          { h: '3. Cookies ou services optionnels', p: 'Avec votre consentement, la carte Google Maps peut se charger et Google peut déposer des cookies. Sans ce consentement, la carte n’est pas affichée.' },
          { h: '4. Gestion', p: 'Vous pouvez accepter, refuser ou configurer le consentement via l’avis cookies de ce site, et supprimer ou bloquer les cookies dans les réglages du navigateur.' },
          { h: '5. Plus d’informations', p: 'Pour toute question sur les cookies ou la confidentialité, contactez {name} au {phone}. Le responsable est le même que dans la politique de confidentialité.' }
        ]
      }
    }
  };
})();
