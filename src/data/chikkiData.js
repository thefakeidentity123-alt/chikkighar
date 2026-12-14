export const CONFIG = {
  brandName: 'CHIKKI GHAR',
  brandSubtitle: 'House of Chikki',
  brandTagline: 'House of Crunch',
  slogan: 'तिल गुळ घ्या, गोड गोड बोला...',
  heroHindiTitle: 'असली गुड़। कड़क स्वाद।',
  heroEnglishTitle: 'Pure Jaggery. Artisanal Crunch.',
  whatsappNumber: '919876543210',
  stallAddress: 'Near Narol Circle, Narol, Ahmedabad, Gujarat 382405',
  stallHoursLabel: '5:30 PM – 10:00 PM Daily (Winter & Uttarayan Season)',
  stallShortHours: '5:30 PM – 10 PM IST',
  lat: 22.9600,
  lng: 72.5836,
  fssai: '20726XXXXXXXXX (Applied)',
  freeDeliveryMin: 499,
  deliveryFee: 40,
  sleeveFee: 25,
  logoPath: '/assets/Chikki_Ghar_Logo.png',
  stickerPath: '/assets/sticker.webp',
};

export const HERO_PROPS = [
  {
    src: '/assets/prop-gud.webp',
    className: 'prop-layer prop-gud',
  },
  {
    src: '/assets/prop-peanut.webp',
    className: 'prop-layer prop-peanut',
  },
  {
    src: '/assets/prop-pista.webp',
    className: 'prop-layer prop-pista',
  },
];

export const TRUST_ITEMS = [
  '100% Pure Jaggery',
  'Zero Maida • Zero Glucose',
  'FSSAI Registered',
  'Same-Day Ahmedabad Delivery',
];

export const FLAVOR_FILTERS = [
  { id: 'all', label: 'All Flavors (4)' },
  { id: 'peanut', label: 'Peanut Classics' },
  { id: 'sesame', label: 'Sesame (Til)' },
  { id: 'luxury', label: 'Luxury Dry-Fruit' },
];

export const PRODUCTS = [
  {
    id: 'classic_sing',
    category: 'peanut',
    short: 'Classic Sing',
    name: 'Classic Sing (Peanut) Chikki',
    weight: '250g',
    price: 90,
    badge: 'Bestseller',
    desc: 'Bold slow-roasted peanuts locked in pure golden desi jaggery — clean crisp snap with zero stickiness.',
    img: '/assets/cutout-sing.webp',
  },
  {
    id: 'royal_til',
    category: 'sesame',
    short: 'Royal Til',
    name: 'Royal Til (Sesame) Chikki',
    weight: '250g',
    price: 105,
    badge: 'Uttarayan Classic',
    desc: 'Wafer-thin toasted white sesame brittle with authentic winter jaggery warmth — pure “तिल गुळ” perfection.',
    img: '/assets/cutout-til.webp',
  },
  {
    id: 'crushed_sing',
    category: 'peanut',
    short: 'Crushed Sing',
    name: 'Crushed Sing / Mava Chikki',
    weight: '250g',
    price: 100,
    badge: 'Soft Crunch',
    desc: 'Finely crushed roasted peanut bars with rich caramelized gud — effortless melt-in-mouth bite for kids & elders.',
    img: '/assets/cutout-crushed.webp',
  },
  {
    id: 'premium_dryfruit',
    category: 'luxury',
    short: 'Dry-Fruit Choco',
    name: 'Premium Dry-Fruit / Choco Chikki',
    weight: '250g',
    price: 160,
    badge: 'Luxury Gifting',
    desc: 'Loaded with whole roasted almonds, vibrant green pistachios, cashews & a delicate dark cocoa drizzle.',
    img: '/assets/cutout-dryfruit.webp',
  },
];

export const COMBO = {
  id: 'uttarayan_combo',
  short: 'Uttarayan 3-Pack Combo',
  name: 'Uttarayan 3-Pack Family Combo (Sing + Til + Crushed Sing)',
  title: 'Uttarayan 3-Pack Family Combo',
  weight: '750g Total',
  price: 269,
  originalPrice: 295,
  savings: 26,
  bullets: [
    '1 × Classic Sing (Peanut) Chikki (250g)',
    '1 × Royal Til (Sesame) Chikki (250g)',
    '1 × Crushed Sing / Mava Chikki (250g)',
  ],
};

export const ALL_ITEMS = [...PRODUCTS, COMBO];

export const CRAFT_PILLARS = [
  {
    num: '01',
    title: 'Pure Desi Jaggery',
    desc: 'Zero refined sugar filler, zero maida, and zero liquid glucose. Every slab snaps crisply without sticking to teeth.',
  },
  {
    num: '02',
    title: 'The Free Tasting Ritual',
    desc: 'Visit our warm-lit evening stall in Narol, sample fresh pieces from airtight glass jars with zero obligation, and pick your favorite.',
  },
  {
    num: '03',
    title: 'Batch-Dated & Sealed',
    desc: 'Every 250g pack carries its exact manufacturing batch date, FSSAI registration, and a 5-second WhatsApp Reorder QR.',
  },
];
