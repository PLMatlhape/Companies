// ─────────────────────────────────────────────────────────────
// Everything the owner is likely to edit lives in this file:
// business details, trading hours, menu items, prices and photos.
// ─────────────────────────────────────────────────────────────

export const BUSINESS = {
  name: 'Luxx Restobar',
  phoneDisplay: '066 016 1939',
  phoneTel: '+27660161939',
  /** WhatsApp number, international format, digits only. */
  whatsapp: '27660161939',
  instagramHandle: '@luxx_restobar',
  instagramUrl: 'https://www.instagram.com/luxx_restobar/',
  addressLines: [
    'Shop B24, Carlswald Decor Center, Harry Galaun Dr & 5th Rd, Halfway Gardens, Midrand, South Africa',
  ],
  mapEmbed:
    'https://www.google.com/maps?q=Shop+B24,+Carlswald+Decor+Center,+Harry+Galaun+Dr+%26+5th+Rd,+Halfway+Gardens,+Midrand,+South+Africa&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Shop+B24,+Carlswald+Decor+Center,+Harry+Galaun+Dr+%26+5th+Rd,+Halfway+Gardens,+Midrand,+South+Africa',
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
    label: 'Thursday',
    open: '12:00',
    close: '02:00',
    days: [4],
    closeMinutes: 120,
  },
  {
    label: 'Friday',
    open: '12:00',
    close: '02:00',
    days: [5],
    closeMinutes: 120,
  },
  {
    label: 'Saturday',
    open: '12:00',
    close: '02:00',
    days: [6],
    closeMinutes: 120,
  },
  {
    label: 'Sunday',
    open: '12:00',
    close: '02:00',
    days: [0],
    closeMinutes: 120,
  },
  {
    label: 'Monday',
    open: '12:00',
    close: '00:00',
    days: [1],
    closeMinutes: 0,
  },
  {
    label: 'Tuesday',
    open: '12:00',
    close: '00:00',
    days: [2],
    closeMinutes: 0,
  },
  {
    label: 'Wednesday',
    open: '12:00',
    close: '00:00',
    days: [3],
    closeMinutes: 0,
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

// ───────── Photos ─────────
// Optimised copies live in /public/Images/web (generated from the originals).
// Each photo has a small (≈800w) and a large version for srcset.

export interface Photo {
  sm: string
  lg: string
  smW: number
  lgW: number
  w: number
  h: number
  alt: string
}

const photo = (
  slug: string,
  smW: number,
  lgW: number,
  w: number,
  h: number,
  alt: string,
): Photo => ({
  sm: `/Images/web/${slug}-sm.webp`,
  lg: `/Images/web/${slug}-lg.webp`,
  smW,
  lgW,
  w,
  h,
  alt,
})

export const PHOTOS = {
  storefront: photo(
    'landing-page', 800, 1278, 1278, 816,
    'Luxx Restobar entrance at dusk with a glowing gold sign, hedges and patio seating',
  ),
  outdoor: photo(
    'outdoor-look', 800, 1200, 1200, 896,
    'Outdoor seating beneath the Luxx Restobar sign at night',
  ),
  lounge: photo(
    'indoor-windows-view', 800, 1376, 1376, 768,
    'Guests enjoying drinks inside Luxx Restobar while a DJ plays',
  ),
  indoor: photo(
    'indoor-look', 800, 1200, 1200, 896,
    'Inside Luxx Restobar: velvet booths, warm pendant lights and the bar',
  ),
  bar: photo(
    'indoor-left-look', 800, 1200, 1200, 896,
    'The softly lit bar at Luxx Restobar with a football match on screen',
  ),
  wings: photo(
    'meal', 800, 1200, 1200, 896,
    'Glazed flame-grilled chicken wings served with chips',
  ),
  stew: photo(
    'food', 800, 1508, 1508, 704,
    'Slow-cooked beef stew in a cast iron pot with samp, morogo, cabbage and chakalaka',
  ),
  cocktail: photo(
    'glass-of-drink', 735, 735, 735, 1105,
    'A chilled orange spritz cocktail on the bar with ice and orange slices',
  ),
  frontCars: photo(
    'img-1260', 786, 786, 786, 442,
    'The front of Luxx Restobar at night with cars parked outside',
  ),
} satisfies Record<string, Photo>

// ───────── Menu ─────────

export interface PriceOption {
  label: string
  price: string
}

export interface MenuItem {
  name: string
  note?: string
  /** Single price, or a range such as 'R85 – R100'. */
  price?: string
  /** Named variants, shown instead of `price`. */
  options?: PriceOption[]
  /** Small tag, e.g. 'Feeds 4–6'. */
  badge?: string
  /** Optional sub-heading inside a category. */
  group?: string
}

export interface MenuCategory {
  id: string
  title: string
  blurb: string
  /** What every dish in the category comes with. */
  includes?: string
  /** Notes shown under a sub-heading, keyed by group name. */
  groupNotes?: Record<string, string>
  photo: Photo
  /** CSS object-position for the category photo. */
  focus?: string
  items: MenuItem[]
}

// NOTE on prices: where the in-house menu and the delivery-app menu disagree
// (or the source shows more than one price) a range is shown. Confirm and
// replace with a single price when known.

export const MENU: MenuCategory[] = [
  {
    id: 'light-meals',
    title: 'Light Meals',
    blurb: 'Bar bites and quick plates, perfect with a cold one.',
    photo: PHOTOS.wings,
    focus: '30% 55%',
    items: [
      {
        name: 'Luxx Green Salad',
        note: 'Mixed greens, mixed peppers, julienne carrots, cucumber, olives, feta, red onion and tomatoes. Also referred to as Gushima Green Salad on some menus.',
        price: 'R35',
      },
      { name: 'Chips', price: 'R35' },
      { name: 'Fried Malana', note: 'Plain or chilli.', price: 'R50' },
      {
        name: 'Biltong Supreme',
        note: 'Beef biltong shavings, toasted cashew nuts and dried chilli.',
        options: [
          { label: 'Plain', price: 'R60' },
          { label: 'Chilli', price: 'R80' },
        ],
      },
      {
        name: 'Chicken Winglets',
        note: 'BBQ, chilli or lemon & herb, with a side salad or small chips.',
        options: [
          { label: '6 pieces', price: 'R65' },
          { label: '12 pieces', price: 'R85 – R100' },
        ],
      },
      {
        name: 'Grilled Prawns',
        note: 'Served with a side of chips or salad. Some sources list this from R85.',
        price: 'R95',
      },
      {
        name: 'Hake Fillet',
        note: 'Served with chips or salad and our Luxx zesty lemon butter sauce.',
        price: 'R85 – R100',
      },
    ],
  },
  {
    id: 'grills',
    title: 'Grills',
    blurb: 'Straight off the flame.',
    includes: 'Every grill comes with 1 starch and 3 sides, a side salad or chips.',
    photo: PHOTOS.wings,
    focus: '85% 40%',
    items: [
      { name: 'Wors', price: 'R50' },
      { name: 'Chicken Quarter Leg', price: 'R60' },
      { name: 'T-Bone Steak (250g)', price: 'R70' },
      { name: '400g Pork Loin Ribs', price: 'R150' },
    ],
  },
  {
    id: 'traditional',
    title: 'Traditional Meals',
    blurb: 'Slow-cooked, deeply seasoned and made the way home tastes.',
    includes: 'Served with 1 starch (pap, samp or dumpling) and 3 sides.',
    photo: PHOTOS.stew,
    focus: '75% 40%',
    items: [
      {
        name: 'Wors Stew',
        note: 'Juicy wors braised in tomato gravy, served with pap and atchar salsa.',
        price: 'R70',
      },
      {
        name: 'Masonja',
        note: 'Served crispy and dry, or with added tomato gravy.',
        price: 'R70 – R75',
      },
      { name: 'Fried Malana', price: 'R75' },
      {
        name: 'Malana, Maotwana & Dikilana',
        note: 'Served fried or with added chicken gravy.',
        price: 'R95',
      },
      { name: 'Beef Stew', price: 'R100' },
      { name: 'Hardbody (Chicken)', price: 'R100' },
      { name: 'Cow Head', price: 'R100' },
      { name: 'Mala Mogodu', price: 'R100' },
      { name: 'Pork Trotters', price: 'R110' },
      { name: 'Half Skop (Sheep Head)', price: 'R120' },
      { name: 'Lamb Curry', price: 'R130 – R140 – R150' },
      { name: 'Pudi (Goat) Stew', price: 'R160 – R170 – R180' },
    ],
  },
  {
    id: 'platters',
    title: 'Platters',
    blurb: 'Built for the table. Order one and watch it disappear.',
    includes: 'Every platter comes with your choice of chips, salad, or starch and 3 sides.',
    groupNotes: {
      'Traditional meal platters':
        'Choose your starches and proteins. Served with chakalaka, morogo, cabbage and the salad of the day.',
    },
    photo: PHOTOS.lounge,
    focus: '60% 50%',
    items: [
      {
        name: 'Mini Me Platter',
        note: 'Chicken quarter leg, 200g wors.',
        price: 'R90',
        group: 'Grill & seafood platters',
      },
      {
        name: 'Mixed Grill',
        note: '250g T-bone steak, 200g wors, chicken quarter leg.',
        price: 'R180',
        group: 'Grill & seafood platters',
      },
      {
        name: 'Seafood Platter',
        note: 'Grilled hake fillet, 6 grilled prawns, 3 mussels, 6 calamari rings/tubes.',
        price: 'R360',
        group: 'Grill & seafood platters',
      },
      {
        name: 'Surf ’n Turf Platter',
        note: '2 hake fillets, 6 prawns, 6 mussels, 6 chicken winglets, 200g wors and a 250g T-bone steak.',
        price: 'R450 – R580',
        group: 'Grill & seafood platters',
      },
      {
        name: 'Chesanyama Platter',
        note: '500g T-bone steak, 400g wors, 12 winglets, 300g pork loin ribs, 2 chicken quarter legs.',
        price: 'R650',
        badge: 'Feeds 4–6',
        group: 'Grill & seafood platters',
      },
      {
        name: 'Mega Chesanyama Platter',
        note: '24 winglets, 600g wors, 3 chicken quarter legs, 750g T-bone steak, 600g pork ribs.',
        price: 'R1150',
        badge: 'Feeds 8–10',
        group: 'Grill & seafood platters',
      },
      {
        name: 'Platter 3–4 Pax',
        note: 'Choice of 3 starches, 4 proteins.',
        price: 'R440',
        group: 'Traditional meal platters',
      },
      {
        name: 'Platter 5–6 Pax',
        note: 'Choice of 5 starches, 6 proteins.',
        price: 'R750',
        group: 'Traditional meal platters',
      },
      {
        name: 'Platter 7–8 Pax',
        note: 'Choice of 7 starches, 8 proteins.',
        price: 'R900',
        group: 'Traditional meal platters',
      },
      {
        name: 'Platter 9–10 Pax',
        note: 'Choice of 9 starches, 10 proteins.',
        price: 'R1200',
        group: 'Traditional meal platters',
      },
    ],
  },
  {
    id: 'extras',
    title: 'Extras & Sides',
    blurb: 'Round out the plate.',
    photo: PHOTOS.stew,
    focus: '20% 50%',
    items: [
      { name: 'Morogo / Spinach', price: 'R10 – R15' },
      { name: 'Cabbage', price: 'R10' },
      { name: 'Atchar', price: 'R10' },
      { name: 'Chopped Chilli', price: 'R10' },
      { name: 'Chakalaka', price: 'R15' },
      { name: 'Salad of the Day', price: 'R15' },
      { name: 'Pap', price: 'R15' },
      { name: 'Samp', price: 'R25' },
      { name: 'Dumpling / Dombolo', note: 'Portion of 2 pieces.', price: 'R30' },
      { name: 'Gushima Green Salad', price: 'R35' },
    ],
  },
  {
    id: 'drinks',
    title: 'Drink Specials',
    blurb: 'Bottle and table specials for the group. Ask the bar for availability.',
    photo: PHOTOS.cocktail,
    focus: '50% 40%',
    items: [
      { name: 'Pagama Dry Gin + Dash & Mo Tonic', price: 'R450' },
      { name: '2 MFD White Wine', price: 'R600' },
      { name: 'Malfy Gin + 1L Dash & Mo Tonic', price: 'R650' },
      { name: 'Martell VS + 4 Mixers', price: 'R900' },
      { name: 'Jameson Select Reserve + 4 Mixers', price: 'R1000' },
      { name: 'Glenlivet 12YO + 4 Mixers', price: 'R1000' },
      { name: '2GH Mumm Brut + Mixed Grill', price: 'R2000' },
    ],
  },
]

// ───────── Gallery ─────────

export interface GalleryTile {
  id: string
  photo: Photo
  label: string
  /** Layout: 'big' = 2×2, 'tall' = 1×2, 'wide' = 2×1, 'sq' = 1×1 */
  shape: 'big' | 'tall' | 'wide' | 'sq'
  focus?: string
  cta?: { label: string; href: string; menuTab?: string }
}

export const GALLERY: GalleryTile[] = [
  {
    id: 'front',
    photo: PHOTOS.storefront,
    label: 'Carlswald, Midrand',
    shape: 'big',
    cta: { label: 'Find us', href: '#location' },
  },
  {
    id: 'cocktail',
    photo: PHOTOS.cocktail,
    label: 'Cold glasses',
    shape: 'tall',
    focus: '50% 35%',
    cta: { label: 'Drink specials', href: '#menu', menuTab: 'drinks' },
  },
  {
    id: 'outdoor',
    photo: PHOTOS.outdoor,
    label: 'Outdoor seating',
    shape: 'sq',
    cta: { label: 'Reserve', href: '#book' },
  },
  { id: 'indoor', photo: PHOTOS.indoor, label: 'The lounge', shape: 'sq' },
  {
    id: 'crowd',
    photo: PHOTOS.lounge,
    label: 'Thursday – Sunday, till 2 AM',
    shape: 'wide',
    focus: '50% 40%',
    cta: { label: 'Weekend lounge', href: '#lounge' },
  },
  {
    id: 'stew',
    photo: PHOTOS.stew,
    label: 'Traditional meals',
    shape: 'wide',
    cta: { label: 'See the menu', href: '#menu', menuTab: 'traditional' },
  },
  {
    id: 'wings',
    photo: PHOTOS.wings,
    label: 'Off the flame',
    shape: 'tall',
    focus: '35% 50%',
    cta: { label: 'Grills', href: '#menu', menuTab: 'grills' },
  },
  { id: 'bar', photo: PHOTOS.bar, label: 'The bar', shape: 'tall', focus: '30% 50%' },
]
