import type { ImageMetadata } from "astro";

import aislePantry from "../assets/shop/aisle-pantry.jpg";
import candlesVeladoras from "../assets/shop/candles-veladoras.jpg";
import dairyLacteos from "../assets/shop/dairy-lacteos.jpg";
import exteriorFacade from "../assets/shop/exterior-facade.jpg";
import exteriorParking from "../assets/shop/exterior-parking.jpg";
import exteriorWide from "../assets/shop/exterior-wide.jpg";
import panaderiaDulce from "../assets/shop/panaderia-dulce.jpg";
import pinatasParty from "../assets/shop/pinatas-party.jpg";
import produceFrutas from "../assets/shop/produce-frutas.jpg";
import spicesHerbsWall from "../assets/shop/spices-herbs-wall.jpg";

export const BUSINESS = {
  name: "Tienda Y Carnicería Latina La Preferida",
  shortName: "La Preferida",
  tagline: "Tienda Y Carnicería Latina · Roanoke, VA",
  street: "4720 Williamson Rd",
  city: "Roanoke",
  state: "VA",
  zip: "24012",
  fullAddress: "4720 Williamson Rd, Roanoke, VA 24012",
  plusCode: "827W+X7 Roanoke, Virginia",
  phoneDisplay: "(540) 366-2439",
  phoneHref: "tel:+15403662439",
  phoneE164: "+15403662439",
  rating: "4.4",
  reviewCount: 138,
  lat: 37.3149298,
  lng: -79.9542995,
  mapsUrl:
    "https://www.google.com/maps/place/Tienda+Y+Carnicer%C3%ADa+Latina+La+Preferida/@37.3278451,-79.9528444,15z/data=!4m6!3m5!1s0x884d0e60d5356c6b:0x75efe29bb2aad35a!8m2!3d37.3149298!4d-79.9542995!16s%2Fg%2F1td6sy27",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=4720+Williamson+Rd,+Roanoke,+VA+24012",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9615%2C37.3105%2C-79.9470%2C37.3195&layer=mapnik&marker=37.3149298%2C-79.9542995",
} as const;

export const SHOP_IMAGES = {
  aislePantry,
  candlesVeladoras,
  dairyLacteos,
  exteriorFacade,
  exteriorParking,
  exteriorWide,
  panaderiaDulce,
  pinatasParty,
  produceFrutas,
  spicesHerbsWall,
} as const;

export interface ButcherCut {
  id: string;
  category: "beef" | "pork" | "poultry";
  tagKey: string;
  tagDefault: string;
  nameKey: string;
  nameDefault: string;
  spanishLabel: string;
  descKey: string;
  descDefault: string;
  prepKey: string;
  prepDefault: string;
  orderValue: string;
}

export const BUTCHER_CUTS: ButcherCut[] = [
  {
    id: "arrachera",
    category: "beef",
    tagKey: "cutTagUnseasoned",
    tagDefault: "Unseasoned Fresh Cut",
    nameKey: "cut1Name",
    nameDefault: "Carne Arrachera (Skirt Steak)",
    spanishLabel: "Arrachera Fresca",
    descKey: "cut1Desc",
    descDefault:
      "Thin-sliced, tender skirt steak kept completely unseasoned at the counter—so you can marinate it with your own citrus, garlic, and family spices.",
    prepKey: "cut1Prep",
    prepDefault: "Ideal for Carne Asada & Fajitas",
    orderValue: "Carne Arrachera (Unseasoned Skirt Steak)",
  },
  {
    id: "diezmillo",
    category: "beef",
    tagKey: "cutTagButcherChoice",
    tagDefault: "Butcher's Counter",
    nameKey: "cut2Name",
    nameDefault: "Bistec & Diezmillo (Chuck Steak)",
    spanishLabel: "Bistec y Diezmillo",
    descKey: "cut2Desc",
    descDefault:
      "Hand-trimmed beef chuck and thin-cut bistec sliced to your preferred thickness while you wait—great for tacos, guisados, or weekend cookouts.",
    prepKey: "cut2Prep",
    prepDefault: "Cut Thick or Thin to Order",
    orderValue: "Bistec / Diezmillo (Fresh Beef Cuts)",
  },
  {
    id: "caldo-beef",
    category: "beef",
    tagKey: "cutTagTraditional",
    tagDefault: "Traditional",
    nameKey: "cut3Name",
    nameDefault: "Chamorro, Costilla & Caldo Cuts",
    spanishLabel: "Hueso y Costilla de Res",
    descKey: "cut3Desc",
    descDefault:
      "Rich beef ribs, shank, and soup cuts trimmed clean for authentic Caldo de Res, Birria, and slow-simmered Sunday pots.",
    prepKey: "cut3Prep",
    prepDefault: "Ready for Birria & Caldo de Res",
    orderValue: "Beef Ribs / Chamorro / Soup Cuts",
  },
  {
    id: "costillas-pork",
    category: "pork",
    tagKey: "cutTagPopular",
    tagDefault: "Customer Favorite",
    nameKey: "cut4Name",
    nameDefault: "Costillas & Pierna de Puerco",
    spanishLabel: "Puerco Fresco",
    descKey: "cut4Desc",
    descDefault:
      "Fresh pork ribs, shoulder, and boneless leg cut cleanly for Carnitas, Tamales, Pozole Rojo, or Chile Verde—always fair local pricing.",
    prepKey: "cut4Prep",
    prepDefault: "Perfect for Carnitas & Tamales",
    orderValue: "Pork Ribs / Shoulder / Carnitas Cuts",
  },
  {
    id: "chorizo-pork",
    category: "pork",
    tagKey: "cutTagHouseStyle",
    tagDefault: "Counter Staple",
    nameKey: "cut5Name",
    nameDefault: "Chuletas, Espinazo & Chorizo",
    spanishLabel: "Chuletas y Chorizo",
    descKey: "cut5Desc",
    descDefault:
      "Center-cut pork chops, traditional espinazo for broths, and authentic Latin chorizo alongside fresh seafood selections.",
    prepKey: "cut5Prep",
    prepDefault: "Daily Fresh Restocks",
    orderValue: "Pork Chops / Chorizo / Seafood",
  },
  {
    id: "pollo-fresco",
    category: "poultry",
    tagKey: "cutTagFamilyPack",
    tagDefault: "Family Packs",
    nameKey: "cut6Name",
    nameDefault: "Pollo Fresco & Custom Family Packs",
    spanishLabel: "Pollo y Pescado",
    descKey: "cut6Desc",
    descDefault:
      "Fresh chicken cuts, whole birds, and seafood portions weighed and wrapped neatly at the back counter for weekday meals or family gatherings.",
    prepKey: "cut6Prep",
    prepDefault: "Weighed & Wrapped to Order",
    orderValue: "Fresh Chicken / Family Meat Pack",
  },
];

export interface DepartmentCard {
  id: string;
  filter: "produce" | "pantry" | "dairy" | "home";
  badgeKey: string;
  badgeDefault: string;
  titleKey: string;
  titleDefault: string;
  descKey: string;
  descDefault: string;
  itemsKey: string;
  itemsDefault: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const DEPARTMENTS: DepartmentCard[] = [
  {
    id: "produce",
    filter: "produce",
    badgeKey: "deptBadgeProduce",
    badgeDefault: "Frutas y Vegetales",
    titleKey: "dept1Title",
    titleDefault: "Fresh Tropical Produce & Dried Chiles",
    descKey: "dept1Desc",
    descDefault:
      "Crisp everyday produce alongside familiar Latin American staples at fair prices—green plantains, ripe mangos, yuca, fresh herbs, onions, and bulk dried chiles.",
    itemsKey: "dept1Items",
    itemsDefault: "Mangos · Plantains · Yuca · Cilantro · Dried Chiles",
    image: produceFrutas,
    imageAlt:
      "Fresh mangos, green plantains, yuca, bagged dried chiles, and large aluminum tamale steamers in the Frutas section at La Preferida",
  },
  {
    id: "spices",
    filter: "pantry",
    badgeKey: "deptBadgeSpices",
    badgeDefault: "Especias y Hierbas",
    titleKey: "dept2Title",
    titleDefault: "Full Wall of Latin Spices, Achiote & Teas",
    descKey: "dept2Desc",
    descDefault:
      "Hard-to-find ingredients stocked neatly on one organized wall—achiote paste, whole cinnamon, Mexican oregano, bay leaves, hibiscus, and traditional herbal teas.",
    itemsKey: "dept2Items",
    itemsDefault: "Achiote Paste · Whole Spices · Herbal Teas · Dried Peppers",
    image: spicesHerbsWall,
    imageAlt:
      "Full wall of El Club Mexicano spices, dried herbs, teas, and chiles next to an aluminum cooking pot at La Preferida",
  },
  {
    id: "dairy",
    filter: "dairy",
    badgeKey: "deptBadgeDairy",
    badgeDefault: "Lácteos y Quesos",
    titleKey: "dept3Title",
    titleDefault: "Quesos Frescos, Cremas & Refrigerated Staples",
    descKey: "dept3Desc",
    descDefault:
      "Spotless glass-door coolers stocked with Mexican and Central American cheeses, sour creams, eggs, chilled beverages, and classic sweets like Mazapán de la Rosa.",
    itemsKey: "dept3Items",
    itemsDefault: "Queso Fresco · Crema Centroamericana · Eggs · Cold Drinks",
    image: dairyLacteos,
    imageAlt:
      "Bright, spotless tiled aisle alongside the Lacteos o Quesos refrigerated dairy cases and Mazapan snacks at La Preferida",
  },
  {
    id: "pantry",
    filter: "pantry",
    badgeKey: "deptBadgePantry",
    badgeDefault: "Abarrotes Latinos",
    titleKey: "dept4Title",
    titleDefault: "Multi-Cultural Latin Pantry & Snacks",
    descKey: "dept4Desc",
    descDefault:
      "Wide, spotless aisles carrying foods from across Mexico, Central America, and South America—Goya beans, San Marcos chiles, masa harina, noodles, and favorite snacks.",
    itemsKey: "dept4Items",
    itemsDefault: "Goya · San Marcos · Masa Harina · Regional Snacks",
    image: aislePantry,
    imageAlt:
      "Spotless, well-organized grocery aisle filled with Goya beans, San Marcos canned chiles, soups, and Latin pantry staples",
  },
  {
    id: "fiesta",
    filter: "home",
    badgeKey: "deptBadgeFiesta",
    badgeDefault: "Cocina y Fiesta",
    titleKey: "dept5Title",
    titleDefault: "Tamale Steamers, Piñatas & Veladoras",
    descKey: "dept5Desc",
    descDefault:
      "Everything for family celebrations and cooking for a crowd—large heavy-duty aluminum tamale steamers, handmade character & number piñatas, candies, and veladoras.",
    itemsKey: "dept5Items",
    itemsDefault: "Large Tamale Pots · Handmade Piñatas · Veladoras · Party Dulces",
    image: pinatasParty,
    imageAlt:
      "Colorful handmade number and character piñatas hanging above dry beans and household goods at La Preferida",
  },
];

export interface GalleryPhoto {
  id: string;
  category: "produce" | "bakery" | "aisles" | "exterior";
  image: ImageMetadata;
  alt: string;
  labelKey: string;
  labelDefault: string;
  captionKey: string;
  captionDefault: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "exterior-sign",
    category: "exterior",
    image: exteriorParking,
    alt: "Tienda Y Carnicería Latina La Preferida storefront sign and entrance at 4720 Williamson Rd in Roanoke, VA",
    labelKey: "galLabel1",
    labelDefault: "Williamson Rd Storefront",
    captionKey: "galCap1",
    captionDefault:
      "4720 Williamson Rd — Iconic La Preferida marquee showing Carnes y Pescados, Abarrotes Lácteos, and Frutas y Vegetales",
  },
  {
    id: "frutas-pots",
    category: "produce",
    image: produceFrutas,
    alt: "Fresh mangos, plantains, yuca, bagged dried chiles, and aluminum tamale steamers at La Preferida",
    labelKey: "galLabel2",
    labelDefault: "Frutas & Tamale Pots",
    captionKey: "galCap2",
    captionDefault:
      "Fresh tropical produce, bagged dried chiles, and large aluminum tamale steamers stocked above the Frutas display",
  },
  {
    id: "panaderia",
    category: "bakery",
    image: panaderiaDulce,
    alt: "Pan dulce bakery cases from La Sabrosita and Nachito's Bakery beneath colorful piñatas and Carlos V chocolate",
    labelKey: "galLabel3",
    labelDefault: "Panadería & Pan Dulce",
    captionKey: "galCap3",
    captionDefault:
      "Fresh pan dulce, conchas, and sweet breads stocked in self-serve bakery cases beneath hanging piñatas",
  },
  {
    id: "spices-wall",
    category: "produce",
    image: spicesHerbsWall,
    alt: "El Club Mexicano wall of dried spices, chiles, herbs, and teas at La Preferida",
    labelKey: "galLabel4",
    labelDefault: "Wall of Spices & Herbs",
    captionKey: "galCap4",
    captionDefault:
      "Complete El Club Mexicano spice wall featuring whole spices, herbal teas, dried chiles, and cooking essentials",
  },
  {
    id: "dairy-coolers",
    category: "bakery",
    image: dairyLacteos,
    alt: "Clean tiled aisle with Lácteos o Quesos refrigerated glass-door coolers and Mazapán candies",
    labelKey: "galLabel5",
    labelDefault: "Lácteos & Quesos",
    captionKey: "galCap5",
    captionDefault:
      "Spotless tiled floors alongside Lácteos o Quesos coolers filled with Latin cheeses, cremas, milk, and eggs",
  },
  {
    id: "pantry-aisle",
    category: "aisles",
    image: aislePantry,
    alt: "Bright, clean grocery aisle stocked with Goya beans, San Marcos chiles, and Latin canned goods",
    labelKey: "galLabel6",
    labelDefault: "Spotless Pantry Aisles",
    captionKey: "galCap6",
    captionDefault:
      "Brightly lit, neatly organized aisles stocked end-to-end with Goya, San Marcos, and everyday Hispanic staples",
  },
  {
    id: "pinatas",
    category: "aisles",
    image: pinatasParty,
    alt: "Handmade birthday number and character piñatas hanging above dry beans and household goods",
    labelKey: "galLabel7",
    labelDefault: "Handmade Piñatas",
    captionKey: "galCap7",
    captionDefault:
      "Festive handmade birthday number and character piñatas ready for family celebrations across Roanoke",
  },
  {
    id: "veladoras",
    category: "aisles",
    image: candlesVeladoras,
    alt: "Neatly organized rows of colorful glass veladoras and traditional candles",
    labelKey: "galLabel8",
    labelDefault: "Veladoras & Traditions",
    captionKey: "galCap8",
    captionDefault:
      "Neatly faced shelves of traditional glass veladoras and specialty cultural items",
  },
  {
    id: "exterior-wide",
    category: "exterior",
    image: exteriorWide,
    alt: "Wide view of Tienda Y Carnicería Latina La Preferida pole sign, storefront, and Williamson Road parking lot",
    labelKey: "galLabel9",
    labelDefault: "Pole Sign & Lot",
    captionKey: "galCap9",
    captionDefault:
      "Easy-to-spot La Preferida pole sign on Williamson Road NW with pull-in front parking",
  },
  {
    id: "exterior-accessible",
    category: "exterior",
    image: exteriorFacade,
    alt: "Panoramic front entrance of La Preferida showing wheelchair-accessible parking spaces and outdoor ice chest",
    labelKey: "galLabel10",
    labelDefault: "Accessible Parking",
    captionKey: "galCap10",
    captionDefault:
      "Front entrance with marked wheelchair-accessible parking spaces and easy pull-in access off Williamson Rd",
  },
];

export interface ReviewItem {
  author: string;
  rating: number;
  relativeDate: string;
  tagKey: string;
  tagDefault: string;
  quote: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    author: "Carina Hilbert",
    rating: 5,
    relativeDate: "Google Review",
    tagKey: "revTagProduceMeat",
    tagDefault: "Produce & Meat Quality",
    quote:
      "It's been awhile since I've been in such a wonderful Latin American grocery store. Great produce for good prices! The meat prices are very fair for the obviously good quality, and there was just such a good selection of everything. Staff was courteous and helpful, and we will be back.",
  },
  {
    author: "jason Sharp",
    rating: 5,
    relativeDate: "Google Review",
    tagKey: "revTagCleanSpices",
    tagDefault: "Very Clean & Well Stocked",
    quote:
      "From the outside the store looks pretty small but it is much larger than you think. Very clean inside and easily found what I needed (achiote paste). I would highly recommend and will definitely go back!!",
  },
  {
    author: "Planet Pyrma",
    rating: 5,
    relativeDate: "Google Review",
    tagKey: "revTagBakerySnap",
    tagDefault: "Pan de Huevo & SNAP",
    quote:
      "Very clean with busy staff stocking and asking if you need help. Large pots for cooking for the masses! Teas, pan de huevo, piñatas, you name it, they have it! Accepts snap benefits.",
  },
  {
    author: "Samuel Aguilar",
    rating: 4,
    relativeDate: "Google Review",
    tagKey: "revTagCarniceria",
    tagDefault: "Unseasoned Arrachera & Spotless",
    quote:
      "This is the only Carnicería I've found that doesn't pre-season all of their meats. I was able to buy my Carne Arrachera without being tossed in traditional spices... Also this place is super clean. No funny smells, no sticky floors, and the shelves were properly dusted and wiped down. The cashier even cleans the belt between customers.",
  },
  {
    author: "Jorienny Perez",
    rating: 5,
    relativeDate: "Google Review",
    tagKey: "revTagSnacks",
    tagDefault: "Hispanic Foods & Snacks",
    quote:
      "amazing place if you want to fin a good snack and they sell food of different Hispanic cultures",
  },
  {
    author: "M G",
    rating: 4,
    relativeDate: "Google Review",
    tagKey: "revTagMeatCounter",
    tagDefault: "Meat Counter Service",
    quote:
      "The lady at the meat counter was very polite and helpful... The store is nice and organized.",
  },
];

export const HOURS_ROWS = [
  { dayIndex: 1, i18nKey: "dayMon", label: "Monday", hours: "8:00 AM – 9:00 PM" },
  { dayIndex: 2, i18nKey: "dayTue", label: "Tuesday", hours: "8:00 AM – 9:00 PM" },
  { dayIndex: 3, i18nKey: "dayWed", label: "Wednesday", hours: "8:00 AM – 9:00 PM" },
  { dayIndex: 4, i18nKey: "dayThu", label: "Thursday", hours: "8:00 AM – 9:00 PM" },
  { dayIndex: 5, i18nKey: "dayFri", label: "Friday", hours: "8:00 AM – 9:00 PM" },
  { dayIndex: 6, i18nKey: "daySat", label: "Saturday", hours: "8:00 AM – 9:00 PM" },
  { dayIndex: 0, i18nKey: "daySun", label: "Sunday", hours: "8:00 AM – 9:00 PM" },
] as const;
