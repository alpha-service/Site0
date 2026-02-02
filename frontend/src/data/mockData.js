// Mock data for Alpha&Co Bouwmaterialen
// Covering: Construction materials, Electrical, Plumbing/Sanitair

export const categories = [
  {
    id: 'construction',
    name: { nl: 'Bouwmaterialen', fr: 'Matériaux de construction' },
    slug: 'bouwmaterialen',
    image: 'https://images.unsplash.com/photo-1637241612956-b7309005288b?w=400&h=300&fit=crop',
    subcategories: [
      { id: 'cement', name: { nl: 'Cement & mortel', fr: 'Ciment & mortier' }, slug: 'cement-mortel' },
      { id: 'bricks', name: { nl: 'Bakstenen & blokken', fr: 'Briques & blocs' }, slug: 'bakstenen-blokken' },
      { id: 'insulation', name: { nl: 'Isolatie', fr: 'Isolation' }, slug: 'isolatie' },
      { id: 'roofing', name: { nl: 'Dakbedekking', fr: 'Toiture' }, slug: 'dakbedekking' },
    ],
  },
  {
    id: 'electrical',
    name: { nl: 'Elektriciteit', fr: 'Électricité' },
    slug: 'elektriciteit',
    image: 'https://images.unsplash.com/photo-1742814574983-c4d570e4e251?w=400&h=300&fit=crop',
    subcategories: [
      { id: 'cables', name: { nl: 'Kabels & bedrading', fr: 'Câbles & câblage' }, slug: 'kabels-bedrading' },
      { id: 'switches', name: { nl: 'Schakelaars & stopcontacten', fr: 'Interrupteurs & prises' }, slug: 'schakelaars-stopcontacten' },
      { id: 'panels', name: { nl: 'Verdeelkasten', fr: 'Tableaux électriques' }, slug: 'verdeelkasten' },
      { id: 'lighting', name: { nl: 'Verlichting', fr: 'Éclairage' }, slug: 'verlichting' },
    ],
  },
  {
    id: 'plumbing',
    name: { nl: 'Sanitair & leidingen', fr: 'Sanitaire & tuyauterie' },
    slug: 'sanitair-leidingen',
    image: 'https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=400&h=300&fit=crop',
    subcategories: [
      { id: 'pipes', name: { nl: 'Buizen & fittingen', fr: 'Tuyaux & raccords' }, slug: 'buizen-fittingen' },
      { id: 'faucets', name: { nl: 'Kranen', fr: 'Robinets' }, slug: 'kranen' },
      { id: 'toilets', name: { nl: 'Toiletten & wastafels', fr: 'Toilettes & lavabos' }, slug: 'toiletten-wastafels' },
      { id: 'heating', name: { nl: 'Verwarming', fr: 'Chauffage' }, slug: 'verwarming' },
    ],
  },
  {
    id: 'tools',
    name: { nl: 'Gereedschap', fr: 'Outils' },
    slug: 'gereedschap',
    image: 'https://images.unsplash.com/photo-1765277789236-18b14cb7869f?w=400&h=300&fit=crop',
    subcategories: [
      { id: 'power-tools', name: { nl: 'Elektrisch gereedschap', fr: 'Outils électriques' }, slug: 'elektrisch-gereedschap' },
      { id: 'hand-tools', name: { nl: 'Handgereedschap', fr: 'Outils à main' }, slug: 'handgereedschap' },
      { id: 'measuring', name: { nl: 'Meetgereedschap', fr: 'Outils de mesure' }, slug: 'meetgereedschap' },
    ],
  },
  {
    id: 'fasteners',
    name: { nl: 'Bevestigingsmaterialen', fr: 'Matériaux de fixation' },
    slug: 'bevestigingsmaterialen',
    image: 'https://images.unsplash.com/photo-1629608564457-5d74829a9e14?w=400&h=300&fit=crop',
    subcategories: [
      { id: 'screws', name: { nl: 'Schroeven', fr: 'Vis' }, slug: 'schroeven' },
      { id: 'anchors', name: { nl: 'Pluggen & ankers', fr: 'Chevilles & ancres' }, slug: 'pluggen-ankers' },
      { id: 'nails', name: { nl: 'Spijkers', fr: 'Clous' }, slug: 'spijkers' },
    ],
  },
  {
    id: 'paint',
    name: { nl: 'Verf & afwerking', fr: 'Peinture & finition' },
    slug: 'verf-afwerking',
    image: 'https://images.unsplash.com/photo-1765277789186-04b71a9afd40?w=400&h=300&fit=crop',
    subcategories: [
      { id: 'interior', name: { nl: 'Binnenmuurverf', fr: 'Peinture intérieure' }, slug: 'binnenmuurverf' },
      { id: 'exterior', name: { nl: 'Buitenmuurverf', fr: 'Peinture extérieure' }, slug: 'buitenmuurverf' },
      { id: 'primers', name: { nl: 'Primers & grondverf', fr: 'Primaires & sous-couches' }, slug: 'primers-grondverf' },
    ],
  },
];

// Generate mock products with various price ranges and states
export const products = [
  // Low ticket items (€2-€30) - Quick add focus
  {
    id: 'prod-001',
    sku: 'SCR-PHD-4X40',
    name: { nl: 'Spaanplaatschroef 4x40mm (200st)', fr: 'Vis à aggloméré 4x40mm (200pc)' },
    slug: 'spaanplaatschroef-4x40mm',
    category: 'fasteners',
    subcategory: 'screws',
    brand: 'Fischer',
    price: 8.99,
    salePrice: null,
    stock: 'in-stock',
    stockQuantity: 500,
    images: ['https://images.unsplash.com/photo-1629608564457-5d74829a9e14?w=600&h=600&fit=crop'],
    description: {
      nl: 'Verzinkte spaanplaatschroeven, ideaal voor houtverbindingen. Kruiskop PH2.',
      fr: 'Vis à aggloméré zinguées, idéales pour assemblages bois. Tête cruciforme PH2.',
    },
    specs: {
      diameter: '4mm',
      length: '40mm',
      material: { nl: 'Verzinkt staal', fr: 'Acier zingué' },
      head: { nl: 'Kruiskop PH2', fr: 'Cruciforme PH2' },
      quantity: '200',
    },
    variants: null,
    isBestSeller: true,
  },
  {
    id: 'prod-002',
    sku: 'CBL-NYM-2.5',
    name: { nl: 'NYM-J 3x2.5mm² kabel (per meter)', fr: 'Câble NYM-J 3x2.5mm² (par mètre)' },
    slug: 'nym-kabel-3x2-5mm',
    category: 'electrical',
    subcategory: 'cables',
    brand: 'Nexans',
    price: 2.49,
    salePrice: 1.99,
    stock: 'in-stock',
    stockQuantity: 2000,
    images: ['https://images.unsplash.com/photo-1742814574983-c4d570e4e251?w=600&h=600&fit=crop'],
    description: {
      nl: 'Installatiekabel voor vaste installaties. VDE-goedgekeurd, geschikt voor binnen.',
      fr: 'Câble d\'installation pour installations fixes. Homologué VDE, adapté à l\'intérieur.',
    },
    specs: {
      crossSection: '3x2.5mm²',
      voltage: '300/500V',
      color: { nl: 'Grijs', fr: 'Gris' },
      certification: 'VDE',
    },
    variants: null,
    isOnSale: true,
    isBestSeller: true,
  },
  {
    id: 'prod-003',
    sku: 'PIP-PVC-32',
    name: { nl: 'PVC afvoerbuis 32mm (2m)', fr: 'Tube d\'évacuation PVC 32mm (2m)' },
    slug: 'pvc-afvoerbuis-32mm',
    category: 'plumbing',
    subcategory: 'pipes',
    brand: 'Wavin',
    price: 4.95,
    salePrice: null,
    stock: 'in-stock',
    stockQuantity: 150,
    images: ['https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=600&h=600&fit=crop'],
    description: {
      nl: 'PVC afvoerbuis voor sanitaire toepassingen. Mof-spie systeem.',
      fr: 'Tube d\'évacuation PVC pour applications sanitaires. Système manchon-tulipe.',
    },
    specs: {
      diameter: '32mm',
      length: '2m',
      material: 'PVC',
      wallThickness: '3mm',
    },
    variants: [
      { id: 'var-32', name: '32mm', price: 4.95 },
      { id: 'var-40', name: '40mm', price: 5.95 },
      { id: 'var-50', name: '50mm', price: 7.95 },
    ],
  },
  {
    id: 'prod-004',
    sku: 'PLG-UNI-8',
    name: { nl: 'Universele plug 8x40mm (100st)', fr: 'Cheville universelle 8x40mm (100pc)' },
    slug: 'universele-plug-8x40mm',
    category: 'fasteners',
    subcategory: 'anchors',
    brand: 'Fischer',
    price: 12.50,
    salePrice: 9.99,
    stock: 'low-stock',
    stockQuantity: 25,
    images: ['https://images.unsplash.com/photo-1629608564457-5d74829a9e14?w=600&h=600&fit=crop'],
    description: {
      nl: 'Universele nylon plug voor beton, steen en gipsplaten.',
      fr: 'Cheville nylon universelle pour béton, pierre et plaques de plâtre.',
    },
    specs: {
      diameter: '8mm',
      length: '40mm',
      material: 'Nylon',
      screwSize: '5-6mm',
    },
    isOnSale: true,
  },
  {
    id: 'prod-005',
    sku: 'SWT-DIM-WHT',
    name: { nl: 'Dimmer schakelaar wit', fr: 'Interrupteur variateur blanc' },
    slug: 'dimmer-schakelaar-wit',
    category: 'electrical',
    subcategory: 'switches',
    brand: 'Niko',
    price: 24.95,
    salePrice: null,
    stock: 'in-stock',
    stockQuantity: 80,
    images: ['https://images.unsplash.com/photo-1742814574983-c4d570e4e251?w=600&h=600&fit=crop'],
    description: {
      nl: 'LED-compatibele draaidimmer. Geschikt voor 5-150W LED verlichting.',
      fr: 'Variateur rotatif compatible LED. Adapté pour éclairage LED 5-150W.',
    },
    specs: {
      power: '5-150W LED',
      color: { nl: 'Wit', fr: 'Blanc' },
      type: { nl: 'Inbouw', fr: 'Encastré' },
      compatibility: 'LED, Halogeen',
    },
    variants: [
      { id: 'var-white', name: { nl: 'Wit', fr: 'Blanc' }, price: 24.95 },
      { id: 'var-cream', name: { nl: 'Crème', fr: 'Crème' }, price: 24.95 },
      { id: 'var-anthracite', name: { nl: 'Antraciet', fr: 'Anthracite' }, price: 27.95 },
    ],
  },
  
  // Mid ticket items (€30-€300) - Key specs visible
  {
    id: 'prod-006',
    sku: 'FAU-MIX-CHR',
    name: { nl: 'Wastafelkraan mengkraan chroom', fr: 'Mitigeur lavabo chromé' },
    slug: 'wastafelkraan-mengkraan',
    category: 'plumbing',
    subcategory: 'faucets',
    brand: 'Grohe',
    price: 89.00,
    salePrice: 69.00,
    stock: 'in-stock',
    stockQuantity: 45,
    images: ['https://images.unsplash.com/photo-1769356814886-abdadde25ea7?w=600&h=600&fit=crop'],
    description: {
      nl: 'Elegante mengkraan met keramische cartridge. 5 jaar garantie.',
      fr: 'Mitigeur élégant avec cartouche céramique. Garantie 5 ans.',
    },
    specs: {
      finish: { nl: 'Chroom', fr: 'Chrome' },
      cartridge: { nl: 'Keramisch', fr: 'Céramique' },
      connection: 'G 3/8"',
      flowRate: '5.7 l/min',
      warranty: { nl: '5 jaar', fr: '5 ans' },
    },
    isOnSale: true,
    isBestSeller: true,
  },
  {
    id: 'prod-007',
    sku: 'INS-MW-100',
    name: { nl: 'Minerale wol isolatie 100mm (pak 5m²)', fr: 'Isolation laine minérale 100mm (paquet 5m²)' },
    slug: 'minerale-wol-isolatie-100mm',
    category: 'construction',
    subcategory: 'insulation',
    brand: 'Rockwool',
    price: 54.95,
    salePrice: null,
    stock: 'in-stock',
    stockQuantity: 120,
    images: ['https://images.unsplash.com/photo-1637241612956-b7309005288b?w=600&h=600&fit=crop'],
    description: {
      nl: 'Hoogwaardige steenwol voor thermische en akoestische isolatie. Rd-waarde 2.85.',
      fr: 'Laine de roche de haute qualité pour isolation thermique et acoustique. Valeur Rd 2.85.',
    },
    specs: {
      thickness: '100mm',
      rdValue: '2.85 m²K/W',
      dimensions: '1200x600mm',
      coverage: '5 m²',
      fireRating: 'A1',
    },
  },
  {
    id: 'prod-008',
    sku: 'PNL-1ROW-12',
    name: { nl: 'Verdeelkast 1-rij 12 modules', fr: 'Tableau électrique 1 rangée 12 modules' },
    slug: 'verdeelkast-1rij-12modules',
    category: 'electrical',
    subcategory: 'panels',
    brand: 'ABB',
    price: 45.00,
    salePrice: null,
    stock: 'in-stock',
    stockQuantity: 35,
    images: ['https://images.unsplash.com/photo-1742814574983-c4d570e4e251?w=600&h=600&fit=crop'],
    description: {
      nl: 'Compacte verdeelkast voor woningen. IP40 bescherming.',
      fr: 'Tableau de distribution compact pour habitations. Protection IP40.',
    },
    specs: {
      modules: '12',
      rows: '1',
      protection: 'IP40',
      dimensions: '250x200x95mm',
      mounting: { nl: 'Inbouw/opbouw', fr: 'Encastré/saillie' },
    },
  },
  {
    id: 'prod-009',
    sku: 'CEM-PORT-25',
    name: { nl: 'Portland cement CEM I 42.5 (25kg)', fr: 'Ciment Portland CEM I 42.5 (25kg)' },
    slug: 'portland-cement-25kg',
    category: 'construction',
    subcategory: 'cement',
    brand: 'CBR',
    price: 7.95,
    salePrice: null,
    stock: 'in-stock',
    stockQuantity: 300,
    images: ['https://images.unsplash.com/photo-1637241612956-b7309005288b?w=600&h=600&fit=crop'],
    description: {
      nl: 'Hoge kwaliteit Portland cement voor constructieve toepassingen.',
      fr: 'Ciment Portland de haute qualité pour applications constructives.',
    },
    specs: {
      type: 'CEM I 42.5 N',
      weight: '25kg',
      setting: { nl: 'Normaal', fr: 'Normal' },
      application: { nl: 'Constructief', fr: 'Constructif' },
    },
    isBestSeller: true,
  },
  {
    id: 'prod-010',
    sku: 'PNT-INT-10L',
    name: { nl: 'Muurverf mat wit 10L', fr: 'Peinture murale mate blanche 10L' },
    slug: 'muurverf-mat-wit-10l',
    category: 'paint',
    subcategory: 'interior',
    brand: 'Levis',
    price: 79.95,
    salePrice: 64.95,
    stock: 'in-stock',
    stockQuantity: 60,
    images: ['https://images.unsplash.com/photo-1765277789186-04b71a9afd40?w=600&h=600&fit=crop'],
    description: {
      nl: 'Duurzame binnenmuurverf met uitstekende dekking. Lage VOC-uitstoot.',
      fr: 'Peinture murale intérieure durable avec excellente couverture. Faible émission COV.',
    },
    specs: {
      finish: { nl: 'Mat', fr: 'Mat' },
      coverage: '12-14 m²/L',
      dryingTime: { nl: '2-4 uur', fr: '2-4 heures' },
      coats: { nl: '2 lagen aanbevolen', fr: '2 couches recommandées' },
    },
    isOnSale: true,
  },
  
  // High ticket items (€300-€1000+) - Trust & guarantee focus
  {
    id: 'prod-011',
    sku: 'TOI-HANG-SUS',
    name: { nl: 'Hangtoilet rimless met soft-close', fr: 'WC suspendu sans bride avec soft-close' },
    slug: 'hangtoilet-rimless',
    category: 'plumbing',
    subcategory: 'toilets',
    brand: 'Villeroy & Boch',
    price: 449.00,
    salePrice: 389.00,
    stock: 'in-stock',
    stockQuantity: 15,
    images: ['https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=600&h=600&fit=crop'],
    description: {
      nl: 'Premium hangtoilet met innovatieve rimless spoeltechnologie. Hygiënisch en gemakkelijk te reinigen. Inclusief soft-close zitting.',
      fr: 'WC suspendu premium avec technologie de rinçage sans bride innovante. Hygiénique et facile à nettoyer. Siège soft-close inclus.',
    },
    specs: {
      type: { nl: 'Rimless', fr: 'Sans bride' },
      seat: { nl: 'Soft-close inclusief', fr: 'Soft-close inclus' },
      material: { nl: 'Hoogwaardig keramiek', fr: 'Céramique haute qualité' },
      warranty: { nl: '25 jaar op keramiek', fr: '25 ans sur céramique' },
      dimensions: '370x560x340mm',
    },
    isOnSale: true,
  },
  {
    id: 'prod-012',
    sku: 'HTR-CV-3000',
    name: { nl: 'CV-ketel condensatie 30kW', fr: 'Chaudière gaz condensation 30kW' },
    slug: 'cv-ketel-condensatie-30kw',
    category: 'plumbing',
    subcategory: 'heating',
    brand: 'Vaillant',
    price: 1849.00,
    salePrice: null,
    stock: 'low-stock',
    stockQuantity: 5,
    images: ['https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=600&h=600&fit=crop'],
    description: {
      nl: 'Energiezuinige condensatieketel met WiFi-sturing. Label A. Inclusief 5 jaar garantie bij erkende installatie.',
      fr: 'Chaudière à condensation économe en énergie avec contrôle WiFi. Label A. Garantie 5 ans avec installation agréée.',
    },
    specs: {
      power: '30kW',
      efficiency: '108% (Hi)',
      energyLabel: 'A',
      wifi: { nl: 'Ja', fr: 'Oui' },
      warranty: { nl: '5 jaar', fr: '5 ans' },
      dimensions: '720x400x340mm',
    },
  },
  {
    id: 'prod-013',
    sku: 'DRL-ACC-18V',
    name: { nl: 'Accuboormachine 18V set (2 accu\'s)', fr: 'Perceuse-visseuse 18V kit (2 batteries)' },
    slug: 'accuboormachine-18v-set',
    category: 'tools',
    subcategory: 'power-tools',
    brand: 'Makita',
    price: 329.00,
    salePrice: 279.00,
    stock: 'in-stock',
    stockQuantity: 20,
    images: ['https://images.unsplash.com/photo-1765277789236-18b14cb7869f?w=600&h=600&fit=crop'],
    description: {
      nl: 'Krachtige 18V accuboormachine met 2 accu\'s en snellader. 55Nm koppel.',
      fr: 'Perceuse-visseuse 18V puissante avec 2 batteries et chargeur rapide. Couple 55Nm.',
    },
    specs: {
      voltage: '18V',
      torque: '55Nm',
      battery: '2x 3.0Ah',
      charger: { nl: 'Snellader inclusief', fr: 'Chargeur rapide inclus' },
      case: { nl: 'Koffer inclusief', fr: 'Coffret inclus' },
    },
    isOnSale: true,
    isBestSeller: true,
  },
  {
    id: 'prod-014',
    sku: 'BRK-FACE-RED',
    name: { nl: 'Gevelsteen rood genuanceerd (per 1000st)', fr: 'Brique de parement rouge nuancé (par 1000pc)' },
    slug: 'gevelsteen-rood-1000st',
    category: 'construction',
    subcategory: 'bricks',
    brand: 'Wienerberger',
    price: 599.00,
    salePrice: null,
    stock: 'in-stock',
    stockQuantity: 50,
    images: ['https://images.unsplash.com/photo-1629608564457-5d74829a9e14?w=600&h=600&fit=crop'],
    description: {
      nl: 'Premium handvorm gevelsteen met authentieke uitstraling. Vorstbestendig.',
      fr: 'Brique de parement moulée main premium avec aspect authentique. Résistante au gel.',
    },
    specs: {
      dimensions: '215x102x65mm',
      format: 'WF',
      color: { nl: 'Rood genuanceerd', fr: 'Rouge nuancé' },
      finish: { nl: 'Handvorm', fr: 'Moulé main' },
      quantity: '1000',
      coverage: '~65 m²',
    },
  },
  {
    id: 'prod-015',
    sku: 'LED-PNL-60',
    name: { nl: 'LED paneel 60x60cm 40W 4000K', fr: 'Panneau LED 60x60cm 40W 4000K' },
    slug: 'led-paneel-60x60cm',
    category: 'electrical',
    subcategory: 'lighting',
    brand: 'Philips',
    price: 49.95,
    salePrice: 39.95,
    stock: 'in-stock',
    stockQuantity: 100,
    images: ['https://images.unsplash.com/photo-1742814574983-c4d570e4e251?w=600&h=600&fit=crop'],
    description: {
      nl: 'Professioneel LED-paneel voor systeemplafonds. Hoge lichtopbrengst.',
      fr: 'Panneau LED professionnel pour faux plafonds. Rendement lumineux élevé.',
    },
    specs: {
      power: '40W',
      lumens: '4000lm',
      colorTemp: '4000K (neutraal wit)',
      dimensions: '595x595x10mm',
      lifespan: '50.000 uur',
    },
    isOnSale: true,
  },
  // Additional products for variety
  {
    id: 'prod-016',
    sku: 'THR-DIG-WIF',
    name: { nl: 'Slimme thermostaat WiFi', fr: 'Thermostat intelligent WiFi' },
    slug: 'slimme-thermostaat-wifi',
    category: 'plumbing',
    subcategory: 'heating',
    brand: 'Honeywell',
    price: 199.00,
    salePrice: 169.00,
    stock: 'in-stock',
    stockQuantity: 35,
    images: ['https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=600&h=600&fit=crop'],
    description: {
      nl: 'Programmeerbare WiFi-thermostaat met app-bediening. Bespaar tot 30% energie.',
      fr: 'Thermostat WiFi programmable avec contrôle via app. Économisez jusqu\'à 30% d\'énergie.',
    },
    specs: {
      connectivity: 'WiFi 2.4GHz',
      app: 'iOS/Android',
      display: { nl: 'Touchscreen kleur', fr: 'Écran tactile couleur' },
      compatibility: { nl: 'Alle CV-systemen', fr: 'Tous systèmes chauffage' },
    },
    isOnSale: true,
  },
  {
    id: 'prod-017',
    sku: 'MSR-LAS-30M',
    name: { nl: 'Laser afstandsmeter 30m', fr: 'Télémètre laser 30m' },
    slug: 'laser-afstandsmeter-30m',
    category: 'tools',
    subcategory: 'measuring',
    brand: 'Bosch',
    price: 79.95,
    salePrice: null,
    stock: 'in-stock',
    stockQuantity: 45,
    images: ['https://images.unsplash.com/photo-1765277789236-18b14cb7869f?w=600&h=600&fit=crop'],
    description: {
      nl: 'Compacte laser afstandsmeter met oppervlakte- en volumeberekening.',
      fr: 'Télémètre laser compact avec calcul de surface et volume.',
    },
    specs: {
      range: '0.05-30m',
      accuracy: '±2mm',
      functions: { nl: 'Afstand, oppervlakte, volume', fr: 'Distance, surface, volume' },
      battery: '2x AAA',
    },
  },
  {
    id: 'prod-018',
    sku: 'SIL-SAN-WHT',
    name: { nl: 'Sanitairkit wit 310ml', fr: 'Silicone sanitaire blanc 310ml' },
    slug: 'sanitairkit-wit',
    category: 'plumbing',
    subcategory: 'pipes',
    brand: 'Bison',
    price: 8.95,
    salePrice: 6.95,
    stock: 'in-stock',
    stockQuantity: 200,
    images: ['https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=600&h=600&fit=crop'],
    description: {
      nl: 'Schimmelwerende sanitairkit voor badkamer en keuken.',
      fr: 'Silicone sanitaire anti-moisissure pour salle de bain et cuisine.',
    },
    specs: {
      content: '310ml',
      color: { nl: 'Wit', fr: 'Blanc' },
      dryingTime: { nl: '24 uur volledig', fr: '24h complètement' },
      application: { nl: 'Natte ruimtes', fr: 'Pièces humides' },
    },
    isOnSale: true,
    isBestSeller: true,
  },
];

// Blog/advice posts
export const blogPosts = [
  {
    id: 'blog-001',
    title: { 
      nl: 'Hoe kies je de juiste isolatie?', 
      fr: 'Comment choisir la bonne isolation?' 
    },
    slug: 'hoe-kies-je-de-juiste-isolatie',
    excerpt: {
      nl: 'Ontdek welke isolatiematerialen het beste passen bij jouw project en budget.',
      fr: 'Découvrez quels matériaux d\'isolation conviennent le mieux à votre projet et budget.',
    },
    image: 'https://images.unsplash.com/photo-1637241612956-b7309005288b?w=600&h=400&fit=crop',
    category: 'construction',
  },
  {
    id: 'blog-002',
    title: { 
      nl: 'Elektrische installatie: de basis', 
      fr: 'Installation électrique: les bases' 
    },
    slug: 'elektrische-installatie-de-basis',
    excerpt: {
      nl: 'Alles wat je moet weten over veilige elektrische installaties in huis.',
      fr: 'Tout ce que vous devez savoir sur les installations électriques sécurisées.',
    },
    image: 'https://images.unsplash.com/photo-1742814574983-c4d570e4e251?w=600&h=400&fit=crop',
    category: 'electrical',
  },
  {
    id: 'blog-003',
    title: { 
      nl: 'Badkamerrenovatie stap voor stap', 
      fr: 'Rénovation salle de bain étape par étape' 
    },
    slug: 'badkamerrenovatie-stap-voor-stap',
    excerpt: {
      nl: 'Een complete gids voor je badkamerrenovatie, van planning tot afwerking.',
      fr: 'Un guide complet pour la rénovation de votre salle de bain.',
    },
    image: 'https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=600&h=400&fit=crop',
    category: 'plumbing',
  },
];

// Applications/solutions for "Shop by need"
export const applications = [
  {
    id: 'app-bathroom',
    name: { nl: 'Badkamerrenovatie', fr: 'Rénovation salle de bain' },
    slug: 'badkamerrenovatie',
    icon: 'Bath',
    image: 'https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=400&h=300&fit=crop',
  },
  {
    id: 'app-heating',
    name: { nl: 'Verwarming installeren', fr: 'Installation chauffage' },
    slug: 'verwarming-installeren',
    icon: 'Flame',
    image: 'https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=400&h=300&fit=crop',
  },
  {
    id: 'app-electrical',
    name: { nl: 'Elektrische installatie', fr: 'Installation électrique' },
    slug: 'elektrische-installatie',
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1742814574983-c4d570e4e251?w=400&h=300&fit=crop',
  },
  {
    id: 'app-construction',
    name: { nl: 'Nieuwbouw & renovatie', fr: 'Construction & rénovation' },
    slug: 'nieuwbouw-renovatie',
    icon: 'Building',
    image: 'https://images.unsplash.com/photo-1672541298906-4aeb3edd3520?w=400&h=300&fit=crop',
  },
  {
    id: 'app-plumbing',
    name: { nl: 'Sanitair & leidingen', fr: 'Sanitaire & tuyauterie' },
    slug: 'sanitair-leidingen',
    icon: 'Droplet',
    image: 'https://images.unsplash.com/photo-1766330977065-4458b54c6d1a?w=400&h=300&fit=crop',
  },
  {
    id: 'app-insulation',
    name: { nl: 'Isolatie', fr: 'Isolation' },
    slug: 'isolatie',
    icon: 'Snowflake',
    image: 'https://images.unsplash.com/photo-1637241612956-b7309005288b?w=400&h=300&fit=crop',
  },
];

// Brands for filtering
export const brands = [
  'Fischer', 'Nexans', 'Wavin', 'Niko', 'Grohe', 'Rockwool', 'ABB', 
  'CBR', 'Levis', 'Villeroy & Boch', 'Vaillant', 'Makita', 'Wienerberger',
  'Philips', 'Honeywell', 'Bosch', 'Bison'
];

// Promotions
export const promotions = [
  {
    id: 'promo-001',
    title: { nl: 'Isolatie actie', fr: 'Action isolation' },
    subtitle: { nl: 'Tot 20% korting op alle isolatiematerialen', fr: 'Jusqu\'à 20% de réduction sur tous les matériaux d\'isolation' },
    image: 'https://images.unsplash.com/photo-1637241612956-b7309005288b?w=800&h=400&fit=crop',
    link: '/collecties/isolatie',
    badge: '-20%',
  },
  {
    id: 'promo-002',
    title: { nl: 'LED verlichting sale', fr: 'Vente éclairage LED' },
    subtitle: { nl: 'Bespaar op energiezuinige verlichting', fr: 'Économisez sur l\'éclairage économe en énergie' },
    image: 'https://images.unsplash.com/photo-1742814574983-c4d570e4e251?w=800&h=400&fit=crop',
    link: '/collecties/verlichting',
    badge: 'Sale',
  },
];

// Helper function to get products by category
export function getProductsByCategory(categoryId) {
  return products.filter(p => p.category === categoryId);
}

// Helper function to get best sellers
export function getBestSellers(limit = 8) {
  return products.filter(p => p.isBestSeller).slice(0, limit);
}

// Helper function to get products on sale
export function getProductsOnSale(limit = 8) {
  return products.filter(p => p.isOnSale || p.salePrice).slice(0, limit);
}

// Helper function to search products
export function searchProducts(query, locale = 'nl') {
  if (!query) return [];
  const q = query.toLowerCase();
  return products.filter(p => {
    const name = p.name[locale]?.toLowerCase() || '';
    const description = p.description[locale]?.toLowerCase() || '';
    const brand = p.brand?.toLowerCase() || '';
    const sku = p.sku?.toLowerCase() || '';
    return name.includes(q) || description.includes(q) || brand.includes(q) || sku.includes(q);
  });
}

// Helper function to get product by slug
export function getProductBySlug(slug) {
  return products.find(p => p.slug === slug);
}

// Helper function to get category by slug
export function getCategoryBySlug(slug) {
  return categories.find(c => c.slug === slug);
}
