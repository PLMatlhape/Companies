// ─────────────────────────────────────────────────────────────
// Everything the owner is likely to edit lives in this file:
// business details, trading hours, menu items and prices.
// ─────────────────────────────────────────────────────────────

/** Shown wherever a real price has not been entered yet. */
export const PLACEHOLDER = 'R...'

export const BUSINESS = {
  name: 'Luxx Restobar',
  phoneDisplay: '066 016 1939',
  phoneTel: '+27660161939',
  /** WhatsApp number, international format, digits only. */
  whatsapp: '27660161939',
  instagramHandle: '@luxx_restobar',
  instagramUrl: 'https://www.instagram.com/luxx_restobar/',
  addressLines: [
    'Shop B24, Carlswald Decor Centre',
    'Cnr Harry Galaun Dr & Fifth St',
    'Midrand, 1685',
  ],
  mapEmbed:
    'https://www.google.com/maps?q=Carlswald+Decor+Centre,+Harry+Galaun+Dr,+Midrand&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Carlswald+Decor+Centre+Harry+Galaun+Dr+Midrand',
  // TODO: replace with the direct store links once Luxx is listed.
  uberEatsUrl: 'https://www.ubereats.com/za/search?q=Luxx%20Restobar',
  mrDUrl: 'https://www.mrdfood.com/',
} as const

export interface TradingHours {
  label: string
  open: string
  close: string
  /** JS weekday numbers: 0 = Sunday … 6 = Saturday */
  days: number[]
  /** Closing time in minutes after the start of the *next* day (0 = midnight). */
  closeMinutes: number
}

export const HOURS: TradingHours[] = [
  {
    label: 'Monday – Wednesday',
    open: '12:00 PM',
    close: '12:00 AM',
    days: [1, 2, 3],
    closeMinutes: 0,
  },
  {
    label: 'Thursday – Sunday',
    open: '12:00 PM',
    close: '2:00 AM',
    days: [4, 5, 6, 0],
    closeMinutes: 120,
  },
]

export const SERVICES = [
  'Dine-in',
  'Outdoor Seating',
  'Takeaway',
  'Group Platters',
  'Late-Night Lounge',
  'Delivery',
]

export interface MenuItem {
  name: string
  note: string
  /** Price with starch + sides. */
  full?: string
  /** Price for the meat portion only. */
  meat?: string
  /** Single price, used when there is no full/meat split. */
  price?: string
  /** Optional sub-heading inside a category. */
  group?: string
}

export interface MenuCategory {
  id: string
  title: string
  blurb: string
  /** `meal` categories show the Full Meal / Meat Only toggle. */
  hasPortions: boolean
  items: MenuItem[]
}

const single = (name: string, note: string, group?: string): MenuItem => ({
  name,
  note,
  price: PLACEHOLDER,
  group,
})

export const MENU: MenuCategory[] = [
  {
    id: 'light-meals',
    title: 'Light Meals',
    blurb: 'Easy starters, quick bites and seafood favourites.',
    hasPortions: false,
    items: [
      single(
        'Luxx Green Salad',
        'Mixed greens, mixed peppers, julienne carrots, cucumber, olives, feta, red onion and tomatoes. Also referred to as Gushima Green Salad on some menus.',
      ),
      single('Chips', 'Classic chips portion.'),
      single('Fried Malana (Plain or Chilli)', 'Crispy fried malana, served plain or chilli.'),
      single(
        'Biltong Supreme (Plain / Chilli)',
        'Beef biltong shavings, toasted cashew nuts and dried chilli.',
      ),
      single(
        'Chicken Winglets (6 pieces)',
        'BBQ, Chilli or Lemon & Herb, with a side salad or small chips.',
      ),
      single(
        'Chicken Winglets (12 pieces)',
        'BBQ, Chilli or Lemon & Herb, with a side salad or small chips.',
      ),
      single('Grilled Prawns', 'Served with chips or salad.'),
      single(
        'Hake Fillet',
        'Served with chips or salad and Luxx zesty lemon butter sauce.',
      ),
    ],
  },
  {
    id: 'grills',
    title: 'Grills',
    blurb: 'All grills include your choice of 1 starch and 3 sides / side salad / chips.',
    hasPortions: false,
    items: [
      single('Wors', 'Flame grilled wors.'),
      single('Chicken Quarter Leg', 'Quarter leg grilled and basted.'),
      single('T-Bone Steak (250g)', 'Grilled 250g T-bone steak.'),
      single('400g Pork Loin Ribs', 'Sticky grilled pork loin ribs.'),
    ],
  },
  {
    id: 'traditional',
    title: 'Traditional Meals',
    blurb:
      'Served with 1 starch (Pap, Samp or Dumpling) and 3 sides. Some prices vary by service menu or option.',
    hasPortions: false,
    items: [
      single('Wors Stew', 'Juicy wors stew braised in tomato gravy, served with pap and atchar salsa.'),
      single('Masonja', 'Served crispy & dry, or with added tomato gravy.'),
      single('Fried Malana', 'Traditional fried malana plate.'),
      single('Malana, Maotwana & Dikilana', 'Served fried or with added chicken gravy.'),
      single('Beef Stew', 'Rich home-style beef stew.'),
      single('Hardbody (Chicken)', 'Traditional hardbody chicken stew.'),
      single('Cow Head', 'Slow-cooked and seasoned.'),
      single('Mala Mogodu', 'Classic mala mogodu preparation.'),
      single('Pork Trotters', 'Slow-cooked and savoury.'),
      single('Half Skop (Sheep Head)', 'Kasi favourite, prepared tender.'),
      single('Lamb Curry', 'Fragrant, spiced curry with gravy.'),
      single('Pudi (Goat) Stew', 'Tender goat stew simmered low.'),
    ],
  },
  {
    id: 'platters',
    title: 'Platters',
    blurb:
      'Sharing platters with your choice of chips, salad, or starch + sides depending on platter type.',
    hasPortions: false,
    items: [
      single('Mini Me Platter', 'Chicken quarter leg and 200g wors.'),
      single('Mixed Grill', '250g T-Bone steak, 200g wors and chicken quarter leg.'),
      single('Seafood Platter', 'Grilled hake fillet, 6 grilled prawns, 3 mussels, 6 calamari rings/tubes.'),
      single(
        "Surf 'n Turf Platter",
        '2 hake fillets, 6 prawns, 6 mussels, 6 chicken winglets, 200g wors and 250g T-Bone steak.',
      ),
      single(
        'Chesanyama Platter (Feeds 4–6 Pax)',
        '500g T-Bone steak, 400g wors, 12 winglets, 300g pork loin ribs and 2 chicken quarter legs.',
      ),
      single(
        'Mega Chesanyama Platter (Feeds 8–10 Pax)',
        '24 winglets, 600g wors, 3 chicken quarter legs, 750g T-Bone steak and 600g pork ribs.',
      ),
      single(
        'Traditional Platter 3–4 Pax',
        'Choice of 3 starches and 4 proteins, served with chakalaka, morogo, cabbage and salad of the day.',
        'Traditional Meal Platters',
      ),
      single(
        'Traditional Platter 5–6 Pax',
        'Choice of 5 starches and 6 proteins, served with chakalaka, morogo, cabbage and salad of the day.',
        'Traditional Meal Platters',
      ),
      single(
        'Traditional Platter 7–8 Pax',
        'Choice of 7 starches and 8 proteins, served with chakalaka, morogo, cabbage and salad of the day.',
        'Traditional Meal Platters',
      ),
      single(
        'Traditional Platter 9–10 Pax',
        'Choice of 9 starches and 10 proteins, served with chakalaka, morogo, cabbage and salad of the day.',
        'Traditional Meal Platters',
      ),
    ],
  },
  {
    id: 'extras',
    title: 'Extras / Sides',
    blurb: 'Add-ons and side portions.',
    hasPortions: false,
    items: [
      single('Morogo / Spinach', 'Traditional morogo or spinach side.'),
      single('Cabbage', 'Stewed cabbage side.'),
      single('Atchar', 'Tangy atchar side.'),
      single('Chopped Chilli', 'Fresh chopped chilli.'),
      single('Chakalaka', 'Spicy chakalaka.'),
      single('Salad of the Day', 'Fresh daily side salad.'),
      single('Pap', 'Portion of pap.'),
      single('Samp', 'Portion of samp.'),
      single('Dumpling / Dombolo (2 Pieces)', 'Steamed dumplings, 2 pieces per portion.'),
      single('Gushima Green Salad', 'Mixed greens salad side.'),
    ],
  },
  {
    id: 'specials',
    title: 'Drink Specials',
    blurb: 'Bottle and mixer specials as listed in-house.',
    hasPortions: false,
    items: [
      single('Pagama Dry Gin + Dash & Mo Tonic', 'Gin special package.'),
      single('2 MFD White Wine', 'Two-bottle white wine special.'),
      single('Malfy Gin + 1L Dash & Mo Tonic', 'Malfy with tonic combo.'),
      single('Martell VS + 4 Mixers', 'Martell VS bundle.'),
      single('Jameson Select Reserve + 4 Mixers', 'Jameson reserve bundle.'),
      single('Glenlivet 12YO + 4 Mixers', 'Glenlivet 12 year old bundle.'),
      single('2GH Mumm Brut + Mixed Grill', 'Mumm Brut paired with mixed grill.'),
    ],
  },
]

const PRICE_MAP: Record<string, string> = {
  'Luxx Green Salad': 'R35,00',
  Chips: 'R35,00',
  'Fried Malana (Plain or Chilli)': 'R50,00',
  'Biltong Supreme (Plain / Chilli)': 'R60,00 / R80,00',
  'Chicken Winglets (6 pieces)': 'R65,00',
  'Chicken Winglets (12 pieces)': 'R85,00 / R100,00',
  'Grilled Prawns': 'R95,00',
  'Hake Fillet': 'R85,00 / R100,00',
  Wors: 'R50,00',
  'Chicken Quarter Leg': 'R60,00',
  'T-Bone Steak (250g)': 'R70,00',
  '400g Pork Loin Ribs': 'R150,00',
  'Wors Stew': 'R70,00',
  Masonja: 'R70,00 / R75,00',
  'Fried Malana': 'R75,00',
  'Malana, Maotwana & Dikilana': 'R95,00',
  'Beef Stew': 'R100,00',
  'Hardbody (Chicken)': 'R100,00',
  'Cow Head': 'R100,00',
  'Mala Mogodu': 'R100,00',
  'Pork Trotters': 'R110,00',
  'Half Skop (Sheep Head)': 'R120,00',
  'Lamb Curry': 'R130,00 / R140,00 / R150,00',
  'Pudi (Goat) Stew': 'R160,00 / R170,00 / R180,00',
  'Mini Me Platter': 'R90,00',
  'Mixed Grill': 'R180,00',
  'Seafood Platter': 'R360,00',
  "Surf 'n Turf Platter": 'R450,00 / R580,00',
  'Chesanyama Platter (Feeds 4–6 Pax)': 'R650,00',
  'Mega Chesanyama Platter (Feeds 8–10 Pax)': 'R1150,00',
  'Traditional Platter 3–4 Pax': 'R440,00',
  'Traditional Platter 5–6 Pax': 'R750,00',
  'Traditional Platter 7–8 Pax': 'R900,00',
  'Traditional Platter 9–10 Pax': 'R1200,00',
  'Morogo / Spinach': 'R10,00 / R15,00',
  'Cabbage': 'R10,00',
  'Atchar': 'R10,00',
  'Chopped Chilli': 'R10,00',
  'Chakalaka': 'R15,00',
  'Salad of the Day': 'R15,00',
  'Pap': 'R15,00',
  'Samp': 'R25,00',
  'Dumpling / Dombolo (2 Pieces)': 'R30,00',
  'Gushima Green Salad': 'R35,00',
  'Pagama Dry Gin + Dash & Mo Tonic': 'R450',
  '2 MFD White Wine': 'R600',
  'Malfy Gin + 1L Dash & Mo Tonic': 'R650',
  'Martell VS + 4 Mixers': 'R900',
  'Jameson Select Reserve + 4 Mixers': 'R1000',
  'Glenlivet 12YO + 4 Mixers': 'R1000',
  '2GH Mumm Brut + Mixed Grill': 'R2000',
}

for (const category of MENU) {
  for (const item of category.items) {
    if (!item.price && PRICE_MAP[item.name]) item.price = PRICE_MAP[item.name]
  }
}

export interface GalleryTile {
  id: string
  label: string
  caption: string
  /** Optional photo, e.g. '/gallery/oxtail.jpg' (drop files in /public/gallery). */
  image?: string
  /** Grid placement class, see index.css. */
  span: 'tall' | 'wide' | 'sq'
}

export const GALLERY: GalleryTile[] = [
  {
    id: 'dishes',
    label: 'Signature Dishes',
    caption: 'Traditional plates and house favourites',
    image: '/Images/food.png',
    span: 'tall',
  },
  {
    id: 'platters',
    label: 'Sharing Platters',
    caption: 'Big portions made for the full table',
    image: '/Images/meal.png',
    span: 'wide',
  },
  {
    id: 'outdoor',
    label: 'Outdoor Seating',
    caption: 'Fresh air and laid-back afternoons',
    image: '/Images/outdoor-look.png',
    span: 'sq',
  },
  {
    id: 'bar',
    label: 'The Evening Bar',
    caption: 'Low light, cold glasses and good company',
    image: '/Images/glass-of-drink.jpg',
    span: 'sq',
  },
  {
    id: 'lounge',
    label: 'Inside Lounge',
    caption: 'Comfort seating for late-night sessions',
    image: '/Images/Indoor-look.png',
    span: 'wide',
  },
  {
    id: 'grill',
    label: 'Kitchen Action',
    caption: 'Flame-kissed favourites from the pass',
    image: '/Images/IMG_1260.jpeg',
    span: 'tall',
  },
]
