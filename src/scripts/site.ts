/* ==========================================================================
   Tienda Y Carnicería Latina La Preferida — Interactive & Bilingual Script
   4720 Williamson Rd, Roanoke, VA 24012 · (540) 366-2439
   ========================================================================== */

type Lang = "en" | "es";

interface I18nDict {
  [key: string]: string | ((timeStr: string) => string);
  statusOpen: (closeStr: string) => string;
  statusClosedToday: (openStr: string) => string;
  statusClosedNext: (openStr: string) => string;
  errName: string;
}

const STORE_PHONE_E164 = "+15403662439";

// Verified daily hours: 8:00 AM – 9:00 PM (Mon–Sun, America/New_York)
const HOURS: Record<number, [number, number]> = {
  0: [8 * 60, 21 * 60],
  1: [8 * 60, 21 * 60],
  2: [8 * 60, 21 * 60],
  3: [8 * 60, 21 * 60],
  4: [8 * 60, 21 * 60],
  5: [8 * 60, 21 * 60],
  6: [8 * 60, 21 * 60],
};

const I18N: Record<Lang, I18nDict> = {
  en: {
    skip: "Skip to main content",
    brandSub: "Tienda y Carnicería · Williamson Rd",
    navCarniceria: "Carnicería",
    navPanaderia: "Panadería",
    navDepartments: "Departments",
    navStandard: "Our Store",
    navGallery: "Gallery",
    navReviews: "Reviews",
    navVisit: "Visit",
    ctaMeatCounter: "Butcher Order",
    langLabel: "Language / Idioma",
    callNow: "Call (540) 366-2439",
    heroWelcome: "Bienvenidos · Tienda Y Carnicería Latina",
    heroTitle: "Fresh Cuts.<br /><em>Authentic Latin Pantry.</em>",
    heroLead:
      "Roanoke’s spotless, Latino-owned market and full-service carnicería on Williamson Road. Come for unseasoned fresh-cut meats sliced to order, warm tortillas, pan dulce, tropical produce, and hard-to-find spices from across Latin America.",
    heroPrimaryCta: "Prepare Butcher Order",
    heroSecondaryCta: "Explore Departments",
    proofReviews: "138 Verified Google Reviews",
    proofOwnedBadge: "Latino-Owned",
    proofHoursKey: "Open 7 Days",
    proofHoursVal: "Mon–Sun · 8:00 AM – 9:00 PM",
    proofMeatKey: "Carnicería",
    proofMeatVal: "Fresh Unseasoned Cuts · Sliced to Order",
    proofPayKey: "Payments",
    proofPayVal: "SNAP / EBT · Cards · NFC Tap-to-Pay",
    proofSvcKey: "Onsite",
    proofSvcVal: "Warm Tortillas · Panadería · Envíos",
    getDirections: "Directions to 4720 Williamson Rd",
    ribbon1: "Fresh Unseasoned Carnicería",
    ribbon2: "Warm Tortillas & Pan de Huevo",
    ribbon3: "Spotless Organized Aisles",
    ribbon4: "SNAP / EBT Accepted",
    carnEyebrow: "Carnicería · Fresh Butcher Counter",
    carnTitle: "Unseasoned Fresh Cuts, Sliced Your Way",
    carnIntro:
      "Unlike markets that pre-season every tray, our back-counter carnicería keeps fresh beef, pork, and poultry unseasoned so you control the marinade at home—cut quickly and cleanly by polite, bilingual butchers at fair everyday prices.",
    tabAllCuts: "All Cuts",
    tabBeef: "Beef / Res",
    tabPork: "Pork / Puerco",
    tabPoultry: "Poultry & Packs",
    prom1Title: "Unseasoned by Default",
    prom1Sub: "Buy Carne Arrachera & bistec ready for your own family spices.",
    prom2Title: "Cut Cleanly to Order",
    prom2Sub: "Fast, careful trimming—thick for the grill or thin for tacos.",
    prom3Title: "Fair Local Pricing",
    prom3Sub: "Honest per-pound value & SNAP/EBT accepted at checkout.",
    cutTagUnseasoned: "Unseasoned Fresh Cut",
    cutTagButcherChoice: "Butcher's Counter",
    cutTagTraditional: "Traditional",
    cutTagPopular: "Customer Favorite",
    cutTagHouseStyle: "Counter Staple",
    cutTagFamilyPack: "Family Packs",
    cut1Name: "Carne Arrachera (Skirt Steak)",
    cut1Desc:
      "Thin-sliced, tender skirt steak kept completely unseasoned at the counter—so you can marinate it with your own citrus, garlic, and family spices.",
    cut1Prep: "Ideal for Carne Asada & Fajitas",
    cut2Name: "Bistec & Diezmillo (Chuck Steak)",
    cut2Desc:
      "Hand-trimmed beef chuck and thin-cut bistec sliced to your preferred thickness while you wait—great for tacos, guisados, or weekend cookouts.",
    cut2Prep: "Cut Thick or Thin to Order",
    cut3Name: "Chamorro, Costilla & Caldo Cuts",
    cut3Desc:
      "Rich beef ribs, shank, and soup cuts trimmed clean for authentic Caldo de Res, Birria, and slow-simmered Sunday pots.",
    cut3Prep: "Ready for Birria & Caldo de Res",
    cut4Name: "Costillas & Pierna de Puerco",
    cut4Desc:
      "Fresh pork ribs, shoulder, and boneless leg cut cleanly for Carnitas, Tamales, Pozole Rojo, or Chile Verde—always fair local pricing.",
    cut4Prep: "Perfect for Carnitas & Tamales",
    cut5Name: "Chuletas, Espinazo & Chorizo",
    cut5Desc:
      "Center-cut pork chops, traditional espinazo for broths, and authentic Latin chorizo alongside fresh seafood selections.",
    cut5Prep: "Daily Fresh Restocks",
    cut6Name: "Pollo Fresco & Custom Family Packs",
    cut6Desc:
      "Fresh chicken cuts, whole birds, and seafood portions weighed and wrapped neatly at the back counter for weekday meals or family gatherings.",
    cut6Prep: "Weighed & Wrapped to Order",
    cutRequestBtn: "Inquire / Order →",
    carnBannerTitle: "Planning a weekend Carne Asada, Tamalada, or family cookout?",
    carnBannerSub:
      "Call ahead to check daily counter cuts or prepare a quick list for pickup at 4720 Williamson Rd. Open daily 8:00 AM – 9:00 PM.",
    callShop: "Call (540) 366-2439",
    panPhotoCaption: "Self-serve panadería cases & festive piñatas inside La Preferida",
    panEyebrow: "Warm Tortillas & Panadería",
    panTitle: "Warm Tortillas for the Table. Fresh Pan Dulce for Coffee.",
    panLead:
      "Pair your fresh meat counter cuts with stacks of warm corn tortillas and sweet bread straight from our stocked bakery cases—favorites across Roanoke for weekday dinners and Sunday mornings.",
    panFeat1Title: "Warm Fresh Tortillas",
    panFeat1Text:
      "Soft, warm tortillas stocked fresh so you can go straight from our counter to dinner without settling for dry supermarket packs.",
    panFeat2Title: "Pan de Huevo, Conchas & Pastries",
    panFeat2Text:
      "Self-serve bakery cabinets stocked with traditional pan dulce, pan de huevo, empanadas, and specialty pastries from beloved local Latin bakeries.",
    panFeat3Title: "Sweets, Chocolate & Cafecito",
    panFeat3Text:
      "Pick up Carlos V chocolate, Mazapán de la Rosa, Mexican candies, and traditional teas right alongside the bakery aisle.",
    deptEyebrow: "Latin Pantry & Produce",
    deptTitle: "Much Larger Inside Than You Expect",
    deptIntro:
      "First-time visitors are always surprised by how deep our selection runs: fresh tropical produce, every dried chile and spice you need, Latin cheeses and cremas, multi-cultural pantry aisles, and huge aluminum pots built to cook for a crowd.",
    deptTabAll: "All",
    deptTabProduce: "Produce",
    deptTabPantry: "Pantry & Spices",
    deptTabDairy: "Dairy",
    deptTabHome: "Fiesta & Pots",
    deptBadgeProduce: "Frutas y Vegetales",
    deptBadgeSpices: "Especias y Hierbas",
    deptBadgeDairy: "Lácteos y Quesos",
    deptBadgePantry: "Abarrotes Latinos",
    deptBadgeFiesta: "Cocina y Fiesta",
    dept1Title: "Fresh Tropical Produce & Dried Chiles",
    dept1Desc:
      "Crisp everyday produce alongside familiar Latin American staples at fair prices—green plantains, ripe mangos, yuca, fresh herbs, onions, and bulk dried chiles.",
    dept1Items: "Mangos · Plantains · Yuca · Cilantro · Dried Chiles",
    dept2Title: "Full Wall of Latin Spices, Achiote & Teas",
    dept2Desc:
      "Hard-to-find ingredients stocked neatly on one organized wall—achiote paste, whole cinnamon, Mexican oregano, bay leaves, hibiscus, and traditional herbal teas.",
    dept2Items: "Achiote Paste · Whole Spices · Herbal Teas · Dried Peppers",
    dept3Title: "Quesos Frescos, Cremas & Refrigerated Staples",
    dept3Desc:
      "Spotless glass-door coolers stocked with Mexican and Central American cheeses, sour creams, eggs, chilled beverages, and classic sweets like Mazapán de la Rosa.",
    dept3Items: "Queso Fresco · Crema Centroamericana · Eggs · Cold Drinks",
    dept4Title: "Multi-Cultural Latin Pantry & Snacks",
    dept4Desc:
      "Wide, spotless aisles carrying foods from across Mexico, Central America, and South America—Goya beans, San Marcos chiles, masa harina, noodles, and favorite snacks.",
    dept4Items: "Goya · San Marcos · Masa Harina · Regional Snacks",
    dept5Title: "Tamale Steamers, Piñatas & Veladoras",
    dept5Desc:
      "Everything for family celebrations and cooking for a crowd—large heavy-duty aluminum tamale steamers, handmade character & number piñatas, candies, and veladoras.",
    dept5Items: "Large Tamale Pots · Handmade Piñatas · Veladoras · Party Dulces",
    onsite1Kicker: "Envíos de Dinero",
    onsite1Title: "In-Store Money Exchange & Transfers",
    onsite1Text: "Convenient money transfer counter available right in the back while you shop.",
    onsite2Kicker: "Accepted Payments",
    onsite2Title: "SNAP / EBT, Cards & NFC Mobile Pay",
    onsite2Text: "Tap to pay with your phone, debit, credit, cash, or SNAP/EBT benefits.",
    onsite3Kicker: "Quick Visit",
    onsite3Title: "Easy Access on Williamson Rd",
    onsite3Text: "Wheelchair-accessible entrance and marked accessible parking right out front.",
    cleanEyebrow: "The La Preferida Difference",
    cleanTitle: "Spotless Aisles. Wiped Checkout Belts. Zero Shortcuts.",
    cleanLead:
      "Ask Roanoke shoppers why they drive across the valley to shop at La Preferida and one detail comes up in review after review: how remarkably clean, fresh-smelling, and neatly organized every single aisle is.",
    clean1Title: "Fresh Floors & Dusted Shelves",
    clean1Text:
      "No sticky floors, no odd odors—just bright LED lighting, spotless tile walkways, and stocked shelves wiped down with pride.",
    clean2Title: "Sanitized Checkout Between Customers",
    clean2Text:
      "Our cashiers routinely wipe down the register belt between shoppers—especially after fresh meat purchases—so your produce and groceries stay spotless.",
    clean3Title: "Welcoming Bilingual Community Market",
    clean3Text:
      "Proudly Latino-owned, LGBTQ+ friendly, and staffed by helpful team members happy to assist in Español or English whether you know every ingredient or are trying a recipe for the first time.",
    am1: "Latino-Owned Small Business",
    am2: "SNAP / EBT Accepted",
    am3: "Wheelchair Accessible",
    am4: "Good for Quick Visits",
    cleanCap1: "Bright, neatly faced pantry aisles — spotless tile from front door to meat counter",
    cleanCap2: "Lácteos o Quesos glass-door coolers kept cold, bright, and fully stocked daily",
    galleryEyebrow: "Inside La Preferida · Real Photos",
    galleryTitle: "Tour Our Market Aisles",
    galAll: "All",
    galProduce: "Produce & Spices",
    galBakery: "Panadería & Dairy",
    galAisles: "Aisles & Fiesta",
    galExterior: "Storefront",
    galLabel1: "Williamson Rd Storefront",
    galLabel2: "Frutas & Tamale Pots",
    galLabel3: "Panadería & Pan Dulce",
    galLabel4: "Wall of Spices & Herbs",
    galLabel5: "Lácteos & Quesos",
    galLabel6: "Spotless Pantry Aisles",
    galLabel7: "Handmade Piñatas",
    galLabel8: "Veladoras & Traditions",
    galLabel9: "Pole Sign & Lot",
    galLabel10: "Accessible Parking",
    galCap1: "4720 Williamson Rd — Iconic La Preferida marquee showing Carnes y Pescados, Abarrotes Lácteos, and Frutas y Vegetales",
    galCap2: "Fresh tropical produce, bagged dried chiles, and large aluminum tamale steamers stocked above the Frutas display",
    galCap3: "Fresh pan dulce, conchas, and sweet breads stocked in self-serve bakery cases beneath hanging piñatas",
    galCap4: "Complete El Club Mexicano spice wall featuring whole spices, herbal teas, dried chiles, and cooking essentials",
    galCap5: "Spotless tiled floors alongside Lácteos o Quesos coolers filled with Latin cheeses, cremas, milk, and eggs",
    galCap6: "Brightly lit, neatly organized aisles stocked end-to-end with Goya, San Marcos, and everyday Hispanic staples",
    galCap7: "Festive handmade birthday number and character piñatas ready for family celebrations across Roanoke",
    galCap8: "Neatly faced shelves of traditional glass veladoras and specialty cultural items",
    galCap9: "Easy-to-spot La Preferida pole sign on Williamson Road NW with pull-in front parking",
    galCap10: "Front entrance with marked wheelchair-accessible parking spaces and easy pull-in access off Williamson Rd",
    reviewsEyebrow: "Verified Google Reviews",
    reviewsTitle: "Loved by Roanoke Families & Home Cooks",
    scoreMeta: "4.4 stars across 138 Google reviews",
    revTagProduceMeat: "Produce & Meat Quality",
    revTagCleanSpices: "Very Clean & Well Stocked",
    revTagBakerySnap: "Pan de Huevo & SNAP",
    revTagCarniceria: "Unseasoned Arrachera & Spotless",
    revTagSnacks: "Hispanic Foods & Snacks",
    revTagMeatCounter: "Meat Counter Service",
    readAllReviews: "Read All 138 Reviews on Google Maps →",
    visitEyebrow: "Location & Hours",
    visitTitle: "Visit Us on Williamson Road",
    addressHeading: "Address",
    parkingNote: "Front lot parking · Wheelchair accessible entrance & spaces · Plus Code 827W+X7 Roanoke, Virginia",
    phoneHeading: "Phone & Payments",
    paymentsNote: "SNAP / EBT · Credit & Debit Cards · NFC Mobile Pay · Cash · Envíos de Dinero",
    hoursHeading: "Hours of Operation",
    dayMon: "Monday",
    dayTue: "Tuesday",
    dayWed: "Wednesday",
    dayThu: "Thursday",
    dayFri: "Friday",
    daySat: "Saturday",
    daySun: "Sunday",
    openDirections: "Get Directions",
    mapCardTitle: "Look for the Red & Gold La Preferida Sign",
    mapCardSub: "Right on Williamson Road NW in North Roanoke—easy pull-in parking and marked accessible spots out front.",
    footerTagline: "Fresh Carnicería, Warm Tortillas & Latin Grocery · 4720 Williamson Rd, Roanoke, VA 24012",
    stickyCall: "Call",
    stickyMap: "Map",
    modalEyebrow: "La Preferida · Carnicería Counter",
    modalTitle: "Prepare a Butcher Order or Stock Check",
    modalSub: "Tell us what fresh cuts or groceries you need. We’ll prepare a quick message or direct call to our counter at (540) 366-2439.",
    lblItem: "Carnicería Cut / Department",
    lblAmount: "Approx. Amount / Style",
    lblWindow: "Pickup Window",
    lblName: "Your Name",
    prepareOrder: "Prepare Counter Request",
    confirmTitle: "Your List Is Ready",
    confirmSub: "Call our Williamson Road store directly or send your pre-filled text message so our counter can assist you right away.",
    callDirect: "Call (540) 366-2439 Directly",
    sendSms: "Send Text to (540) 366-2439",
    editOrder: "Edit Details",
    errName: "Please enter your name so our counter knows who is calling or stopping by.",
    statusOpen: (closeStr) => `Open Now · Closes ${closeStr}`,
    statusClosedToday: (openStr) => `Closed · Opens Today at ${openStr}`,
    statusClosedNext: (openStr) => `Closed · Opens Tomorrow at ${openStr}`,
  },
  es: {
    skip: "Saltar al contenido principal",
    brandSub: "Tienda y Carnicería · Williamson Rd",
    navCarniceria: "Carnicería",
    navPanaderia: "Panadería",
    navDepartments: "Departamentos",
    navStandard: "Nuestra Tienda",
    navGallery: "Galería",
    navReviews: "Reseñas",
    navVisit: "Visítanos",
    ctaMeatCounter: "Pedido de Carne",
    langLabel: "Idioma / Language",
    callNow: "Llamar (540) 366-2439",
    heroWelcome: "Bienvenidos · Tienda Y Carnicería Latina",
    heroTitle: "Cortes Frescos.<br /><em>Despensa Latina Auténtica.</em>",
    heroLead:
      "La tienda latina y carnicería más limpia y surtida en Williamson Road, Roanoke. Ven por cortes frescos sin marinar cortados al momento, tortillas calientitas, pan dulce, frutas tropicales y especias de toda Latinoamérica.",
    heroPrimaryCta: "Preparar Pedido de Carnicería",
    heroSecondaryCta: "Explorar Departamentos",
    proofReviews: "138 Reseñas Verificadas en Google",
    proofOwnedBadge: "Negocio Latino",
    proofHoursKey: "Abierto 7 Días",
    proofHoursVal: "Lun–Dom · 8:00 AM – 9:00 PM",
    proofMeatKey: "Carnicería",
    proofMeatVal: "Cortes Frescos Sin Sazonar · Al Gusto",
    proofPayKey: "Pagos",
    proofPayVal: "SNAP / EBT · Tarjetas · Pago Móvil NFC",
    proofSvcKey: "Servicios",
    proofSvcVal: "Tortillas Calientes · Panadería · Envíos",
    getDirections: "Cómo llegar a 4720 Williamson Rd",
    ribbon1: "Carnicería Fresca Sin Marinar",
    ribbon2: "Tortillas Calientes y Pan de Huevo",
    ribbon3: "Pasillos Impecables y Organizados",
    ribbon4: "Aceptamos SNAP / EBT",
    carnEyebrow: "Carnicería · Mostrador de Carnes Frescas",
    carnTitle: "Cortes Frescos Sin Marinar, Cortados a Tu Gusto",
    carnIntro:
      "A diferencia de otros lugares que sazonan toda la carne, nuestra carnicería mantiene la res, puerco y pollo frescos y sin marinar para que tú pongas el sazón de tu familia—cortados con rapidez y limpieza a precios justos.",
    tabAllCuts: "Todos",
    tabBeef: "Res",
    tabPork: "Puerco",
    tabPoultry: "Pollo y Paquetes",
    prom1Title: "Sin Marinar por Defecto",
    prom1Sub: "Llévate Carne Arrachera y bistec listos para tu propio adobo casero.",
    prom2Title: "Corte Limpio al Momento",
    prom2Sub: "Corte rápido y preciso—grueso para asar o delgado para tacos.",
    prom3Title: "Precios Justos Cada Día",
    prom3Sub: "Excelente calidad por libra y aceptamos SNAP / EBT en caja.",
    cutTagUnseasoned: "Fresco Sin Marinar",
    cutTagButcherChoice: "Mostrador",
    cutTagTraditional: "Tradicional",
    cutTagPopular: "Favorito",
    cutTagHouseStyle: "De Siempre",
    cutTagFamilyPack: "Familiar",
    cut1Name: "Carne Arrachera Fresca",
    cut1Desc:
      "Arrachera suave y fresca sin condimentos premezclados, lista para que la prepares con tu limón, ajo y especias en casa.",
    cut1Prep: "Ideal para Carne Asada y Fajitas",
    cut2Name: "Bistec y Diezmillo de Res",
    cut2Desc:
      "Diezmillo y bistec recién cortados al grosor que prefieras mientras esperas—perfectos para tacos, guisados o parrilladas.",
    cut2Prep: "Corte Grueso o Delgado al Gusto",
    cut3Name: "Chamorro, Costilla y Cortes para Caldo",
    cut3Desc:
      "Costilla de res, chamorro y cortes con hueso limpios y frescos para un auténtico Caldo de Res o Birria de domingo.",
    cut3Prep: "Listo para Birria y Caldo de Res",
    cut4Name: "Costillas y Pierna de Puerco",
    cut4Desc:
      "Costilla, espaldilla y pierna fresca cortadas limpiamente para Carnitas, Tamales, Pozole Rojo o Chile Verde.",
    cut4Prep: "Perfecto para Carnitas y Tamales",
    cut5Name: "Chuletas, Espinazo y Chorizo",
    cut5Desc:
      "Chuletas de puerco, espinazo tradicional para caldos y chorizo latino auténtico junto a nuestra selección de pescados.",
    cut5Prep: "Surtido Fresco Diario",
    cut6Name: "Pollo Fresco y Paquetes Familiares",
    cut6Desc:
      "Piezas frescas de pollo, pollo entero y porciones de pescado pesadas y empacadas limpiamente para la semana o reuniones.",
    cut6Prep: "Pesado y Empacado al Momento",
    cutRequestBtn: "Consultar / Pedir →",
    carnBannerTitle: "¿Planeas una Carne Asada, Tamalada o reunión familiar este fin de semana?",
    carnBannerSub:
      "Llama para consultar cortes del día o prepara tu lista rápida para recoger en 4720 Williamson Rd. Abierto todos los días 8:00 AM – 9:00 PM.",
    callShop: "Llamar (540) 366-2439",
    panPhotoCaption: "Vitrinas de panadería autoservicio y piñatas dentro de La Preferida",
    panEyebrow: "Tortillas Calientitas y Panadería",
    panTitle: "Tortillas Calientes para la Mesa. Pan Dulce para el Café.",
    panLead:
      "Acompaña tus cortes frescos de carnicería con tortillas de maíz calientitas y pan dulce recién surtido en nuestras vitrinas—el favorito de Roanoke para comidas diarias y mañanas de domingo.",
    panFeat1Title: "Tortillas Frescas Calientitas",
    panFeat1Text:
      "Tortillas suaves y calientes listas para llevar directo del mostrador a tu mesa familiar.",
    panFeat2Title: "Pan de Huevo, Conchas y Pan Dulce",
    panFeat2Text:
      "Vitrinas llenas de pan dulce tradicional, pan de huevo, empanadas y repostería de panaderías latinas reconocidas.",
    panFeat3Title: "Dulces, Chocolate y Cafecito",
    panFeat3Text:
      "Encuentra chocolate Carlos V, Mazapán de la Rosa, dulces mexicanos y tés tradicionales junto a la panadería.",
    deptEyebrow: "Abarrotes Latinos y Frutas",
    deptTitle: "Mucho Más Grande por Dentro de Lo Que Imaginas",
    deptIntro:
      "Quienes nos visitan por primera vez se sorprenden con nuestro amplio surtido: frutas y verduras tropicales, pared completa de chiles secos y especias, lácteos y quesos, abarrotes de varias culturas hispanas y ollas grandes para cocinar en grande.",
    deptTabAll: "Todo",
    deptTabProduce: "Frutas y Verduras",
    deptTabPantry: "Abarrotes y Especias",
    deptTabDairy: "Lácteos",
    deptTabHome: "Fiesta y Ollas",
    deptBadgeProduce: "Frutas y Vegetales",
    deptBadgeSpices: "Especias y Hierbas",
    deptBadgeDairy: "Lácteos y Quesos",
    deptBadgePantry: "Abarrotes Latinos",
    deptBadgeFiesta: "Cocina y Fiesta",
    dept1Title: "Frutas Tropicales, Verduras y Chiles Secos",
    dept1Desc:
      "Productos frescos a buen precio: plátano verde, mango, yuca, hierbas frescas, cebollas y chiles secos empacados.",
    dept1Items: "Mangos · Plátanos · Yuca · Cilantro · Chiles Secos",
    dept2Title: "Pared Completa de Especias, Achiote y Tés",
    dept2Desc:
      "Ingredientes difíciles de conseguir bien organizados: pasta de achiote, canela entera, orégano mexicano, hojas de laurel, jamaica y tés herbales.",
    dept2Items: "Achiote · Especias Enteras · Tés Herbales · Chiles Secos",
    dept3Title: "Quesos Frescos, Cremas y Refrigerados",
    dept3Desc:
      "Refrigeradores impecables con quesos mexicanos y centroamericanos, cremas, huevos, bebidas frías y dulces tradicionales.",
    dept3Items: "Queso Fresco · Crema Centroamericana · Huevos · Bebidas",
    dept4Title: "Abarrotes y Antojitos de Toda Latinoamérica",
    dept4Desc:
      "Pasillos amplios y limpios con productos de México, Centroamérica y Sudamérica—frijoles Goya, chiles San Marcos, maseca, sopas y botanas.",
    dept4Items: "Goya · San Marcos · Harina de Maíz · Botanas Latinas",
    dept5Title: "Vaporeras para Tamales, Piñatas y Veladoras",
    dept5Desc:
      "Todo para tus fiestas y comidas grandes: ollas vaporeras grandes de aluminio, piñatas artesanales de números y personajes, dulces y veladoras.",
    dept5Items: "Ollas Vaporeras · Piñatas Artesanales · Veladoras · Dulces",
    onsite1Kicker: "Envíos de Dinero",
    onsite1Title: "Cambio y Envíos de Dinero en Tienda",
    onsite1Text: "Servicio práctico de envíos y cambio de dinero disponible dentro de la tienda.",
    onsite2Kicker: "Métodos de Pago",
    onsite2Title: "SNAP / EBT, Tarjetas y Pago Móvil NFC",
    onsite2Text: "Aceptamos SNAP/EBT, tarjetas de crédito y débito, efectivo y pagos sin contacto.",
    onsite3Kicker: "Visita Rápida",
    onsite3Title: "Fácil Acceso en Williamson Rd",
    onsite3Text: "Entrada accesible y espacios marcados de estacionamiento justo al frente.",
    cleanEyebrow: "El Estándar de La Preferida",
    cleanTitle: "Pasillos Impecables. Bandas Limpias. Cero Descuidos.",
    cleanLead:
      "Pregunta a las familias de Roanoke por qué cruzan el valle para comprar en La Preferida y siempre mencionan lo mismo: lo extraordinariamente limpia, fresca y ordenada que está toda la tienda.",
    clean1Title: "Pisos Limpios y Anaqueles Sin Polvo",
    clean1Text:
      "Sin olores raros ni pisos pegajosos—iluminación brillante, pisos relucientes y anaqueles limpios y bien acomodados.",
    clean2Title: "Limpieza en Caja Entre Cada Cliente",
    clean2Text:
      "Nuestras cajeras limpian la banda de cobro entre clientes—especialmente después de carnes frescas—para cuidar tus alimentos.",
    clean3Title: "Atención Bilingüe y Comunidad",
    clean3Text:
      "Negocio latino, ambiente amable y personal dispuesto a ayudarte en Español o Inglés para encontrar exactamente lo que buscas.",
    am1: "Negocio Local Latino",
    am2: "Aceptamos SNAP / EBT",
    am3: "Entrada y Parqueo Accesibles",
    am4: "Ideal para Visita Rápida",
    cleanCap1: "Pasillos de abarrotes brillantes y ordenados — limpieza impecable en toda la tienda",
    cleanCap2: "Refrigeradores de Lácteos o Quesos siempre fríos, limpios y bien surtidos",
    galleryEyebrow: "Dentro de La Preferida · Fotos Reales",
    galleryTitle: "Recorre Nuestros Pasillos",
    galAll: "Todo",
    galProduce: "Frutas y Especias",
    galBakery: "Panadería y Lácteos",
    galAisles: "Pasillos y Fiesta",
    galExterior: "Fachada",
    galLabel1: "Fachada Williamson Rd",
    galLabel2: "Frutas y Ollas Tamaleras",
    galLabel3: "Panadería y Pan Dulce",
    galLabel4: "Pared de Especias y Tés",
    galLabel5: "Lácteos y Quesos",
    galLabel6: "Pasillos Impecables",
    galLabel7: "Piñatas Artesanales",
    galLabel8: "Veladoras y Tradición",
    galLabel9: "Letrero y Parqueo",
    galLabel10: "Parqueo Accesible",
    galCap1: "4720 Williamson Rd — Letrero principal de La Preferida con Carnes y Pescados, Abarrotes Lácteos y Frutas y Vegetales",
    galCap2: "Frutas tropicales, chiles secos y ollas vaporeras grandes de aluminio en la sección de Frutas",
    galCap3: "Pan dulce fresco, conchas y pan tradicional en vitrinas bajo nuestras piñatas artesanales",
    galCap4: "Pared completa de especias El Club Mexicano con hierbas, tés, chiles secos y condimentos",
    galCap5: "Pasillo reluciente junto a los refrigeradores de Lácteos o Quesos con quesos latinos, cremas y huevos",
    galCap6: "Pasillos bien iluminados y organizados con frijoles Goya, chiles San Marcos y abarrotes hispanos",
    galCap7: "Piñatas festivas de números y personajes listas para cumpleaños y celebraciones familiares",
    galCap8: "Estantes organizados de veladoras tradicionales y artículos culturales",
    galCap9: "Letrero visible de La Preferida en Williamson Road NW con estacionamiento al frente",
    galCap10: "Entrada frontal con espacios marcados de estacionamiento accesible sobre Williamson Rd",
    reviewsEyebrow: "Reseñas Verificadas en Google",
    reviewsTitle: "Recomendada por Familias y Cocineros de Roanoke",
    scoreMeta: "4.4 estrellas en 138 reseñas de Google",
    revTagProduceMeat: "Calidad en Frutas y Carnes",
    revTagCleanSpices: "Muy Limpia y Surtida",
    revTagBakerySnap: "Pan de Huevo y SNAP",
    revTagCarniceria: "Arrachera Sin Marinar y Limpieza",
    revTagSnacks: "Comida y Botanas Hispanas",
    revTagMeatCounter: "Atención en Carnicería",
    readAllReviews: "Ver las 138 Reseñas en Google Maps →",
    visitEyebrow: "Ubicación y Horario",
    visitTitle: "Visítanos en Williamson Road",
    addressHeading: "Dirección",
    parkingNote: "Estacionamiento al frente · Entrada y espacios accesibles · Plus Code 827W+X7 Roanoke, Virginia",
    phoneHeading: "Teléfono y Pagos",
    paymentsNote: "SNAP / EBT · Tarjetas de Crédito y Débito · Pago Móvil NFC · Efectivo · Envíos de Dinero",
    hoursHeading: "Horario de Atención",
    dayMon: "Lunes",
    dayTue: "Martes",
    dayWed: "Miércoles",
    dayThu: "Jueves",
    dayFri: "Viernes",
    daySat: "Sábado",
    daySun: "Domingo",
    openDirections: "Cómo Llegar",
    mapCardTitle: "Busca el Letrero Rojo y Dorado de La Preferida",
    mapCardSub: "Sobre Williamson Road NW en el norte de Roanoke con estacionamiento cómodo justo frente a la entrada.",
    footerTagline: "Carnicería Fresca, Tortillas Calientes y Tienda Latina · 4720 Williamson Rd, Roanoke, VA 24012",
    stickyCall: "Llamar",
    stickyMap: "Mapa",
    modalEyebrow: "La Preferida · Mostrador de Carnicería",
    modalTitle: "Prepara Tu Pedido o Consulta de Stock",
    modalSub: "Cuéntanos qué cortes frescos o productos necesitas. Prepararemos un mensaje rápido o llamada directa al (540) 366-2439.",
    lblItem: "Corte de Carnicería / Departamento",
    lblAmount: "Cantidad Aprox. / Preparación",
    lblWindow: "Horario de Recogida",
    lblName: "Tu Nombre",
    prepareOrder: "Preparar Solicitud",
    confirmTitle: "Tu Lista Está Lista",
    confirmSub: "Llama directamente a nuestra tienda en Williamson Road o envía tu mensaje de texto prellenado para atenderte enseguida.",
    callDirect: "Llamar al (540) 366-2439",
    sendSms: "Enviar Texto al (540) 366-2439",
    editOrder: "Editar Datos",
    errName: "Por favor escribe tu nombre para que sepamos quién llama o pasa a recoger.",
    statusOpen: (closeStr) => `Abierto Ahora · Cierra ${closeStr}`,
    statusClosedToday: (openStr) => `Cerrado · Abre Hoy a las ${openStr}`,
    statusClosedNext: (openStr) => `Cerrado · Abre Mañana a las ${openStr}`,
  },
};

export function initSite(): void {
  let currentLang: Lang = "en";

  function formatMinutes(totalMins: number): string {
    const h24 = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getRoanokeClock(): { day: number; mins: number } {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map: Record<string, string> = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      const dayLookup: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };
      const day = dayLookup[map.weekday] ?? now.getDay();
      const hour = Number(map.hour) % 24;
      const minute = Number(map.minute);
      return { day, mins: hour * 60 + minute };
    } catch {
      const now = new Date();
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const [openMins, closeMins] = HOURS[day];
    const tomorrowDay = (day + 1) % 7;
    const [tomorrowOpen] = HOURS[tomorrowDay];
    const dict = I18N[currentLang];

    let isOpen = false;
    let label = "";

    if (mins >= openMins && mins < closeMins) {
      isOpen = true;
      label = dict.statusOpen(formatMinutes(closeMins));
    } else if (mins < openMins) {
      isOpen = false;
      label = dict.statusClosedToday(formatMinutes(openMins));
    } else {
      isOpen = false;
      label = dict.statusClosedNext(formatMinutes(tomorrowOpen));
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  function applyLanguage(lang: Lang): void {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update lightbox caption if currently open
    if (lightbox?.classList.contains("is-open")) {
      renderLightbox(activeGalleryIndex);
    }

    updateOpenStatus();
  }

  document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.lang === "es" ? "es" : "en";
      applyLanguage(target);
    });
  });

  // Sticky Header
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Carnicería Cut Category Filtering
  const cutTabs = document.querySelectorAll<HTMLButtonElement>("[data-cut-filter]");
  const cutCards = document.querySelectorAll<HTMLElement>("#cuts-grid .cut-card");

  cutTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.cutFilter ?? "all";
      cutTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      cutCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Department Category Filtering
  const deptTabs = document.querySelectorAll<HTMLButtonElement>("[data-dept-filter]");
  const deptCards = document.querySelectorAll<HTMLElement>("#departments-grid .dept-card");

  deptTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.deptFilter ?? "all";
      deptTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      deptCards.forEach((card) => {
        const show = filter === "all" || card.dataset.dept === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filtering & Lightbox
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryFilters.forEach((b) => b.classList.toggle("is-active", b === btn));
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    const capKey = item.dataset.captionKey;
    const localized = capKey ? I18N[currentLang][capKey] : undefined;
    lbCaption.textContent = typeof localized === "string" ? localized : item.dataset.caption || "";
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Butcher Counter Order / Inquiry Modal
  const modal = document.getElementById("order-modal");
  const orderForm = document.getElementById("order-form") as HTMLFormElement | null;
  const formView = document.getElementById("order-form-view");
  const confirmView = document.getElementById("order-confirm-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const smsLaunchBtn = document.getElementById("sms-launch-btn") as HTMLAnchorElement | null;
  const resetBtn = document.getElementById("order-reset-btn");
  const errEl = document.getElementById("order-error");
  const itemSelect = document.getElementById("ord-item") as HTMLSelectElement | null;

  function openOrderModal(preselectedItem?: string): void {
    if (!modal) return;
    if (preselectedItem && itemSelect) {
      itemSelect.value = preselectedItem;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeOrderModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-order").forEach((btn) => {
    btn.addEventListener("click", () => openOrderModal(btn.dataset.item));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeOrderModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  orderForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(orderForm);
    const item = String(data.get("item") || "");
    const amount = String(data.get("amount") || "");
    const windowStr = String(data.get("window") || "");
    const name = String(data.get("name") || "").trim();

    if (!name) {
      if (errEl) errEl.textContent = I18N[currentLang].errName;
      document.getElementById("ord-name")?.focus();
      return;
    }

    if (errEl) errEl.textContent = "";

    const smsBody =
      currentLang === "es"
        ? `Hola La Preferida! Soy ${name}. Quisiera consultar o apartar: ${item} (${amount}) — Recogida: ${windowStr}.`
        : `Hi La Preferida! This is ${name}. I'd like to check availability or prepare an order for: ${item} (${amount}) — Pickup: ${windowStr}.`;

    if (smsLaunchBtn) {
      smsLaunchBtn.href = `sms:${STORE_PHONE_E164}?body=${encodeURIComponent(smsBody)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        [currentLang === "es" ? "Nombre" : "Customer", name],
        [currentLang === "es" ? "Corte / Depto." : "Cut / Item", item],
        [currentLang === "es" ? "Cantidad / Estilo" : "Amount / Prep", amount],
        [currentLang === "es" ? "Recogida" : "Pickup Window", windowStr],
      ];
      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeOrderModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Copyright Year & Live Open Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
