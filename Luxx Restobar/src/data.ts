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

const both = (
  name: string,
  note: string,
): MenuItem => ({ name, note, full: PLACEHOLDER, meat: PLACEHOLDER })

const single = (name: string, note: string, group?: string): MenuItem => ({
  name,
  note,
  price: PLACEHOLDER,
  group,
})

export const MENU: MenuCategory[] = [
  {
    id: 'classics',
    title: 'Traditional Classics',
    blurb: 'Slow-cooked, deeply seasoned and made the way home tastes.',
    hasPortions: true,
    items: [
      both('Slow-Braised Oxtail', 'Fall-off-the-bone oxtail in a rich, slow-cooked gravy.'),
      both('Pudi (Goat) Stew', 'Tender goat simmered low with onion, tomato and spice.'),
      both('Lamb Curry', 'Fragrant, gently spiced lamb curry with a thick sauce.'),
      both('Hardbody Chicken', 'Firm-textured traditional chicken, stewed until tender.'),
      both('Beef Stew', 'Hearty beef stew with a savoury, spoonable gravy.'),
    ],
  },
  {
    id: 'kasi',
    title: 'Kasi & Heritage Specialties',
    blurb: 'Proper kasi favourites for those who know exactly what they came for.',
    hasPortions: true,
    items: [
      both('Half Skop (Sheep Head)', 'Slow-cooked half sheep head, a true kasi favourite.'),
      both('Cow Head', 'Cooked low and slow until meltingly tender.'),
      both('Mala & Mogodu', 'Tripe and offal stewed the traditional way.'),
      both('Pork & Beef Trotters', 'Slow-cooked trotters, rich and full of flavour.'),
      both('Ox Tongue', 'Braised and sliced until silky.'),
      both('Masonja (Mopane Worms)', 'Traditional mopane worms, pan-fried with onion and tomato.'),
      both('Chicken Livers & Gizzards', 'Pan-fried and tossed in a hot, savoury sauce.'),
    ],
  },
  {
    id: 'grills',
    title: 'Grills & Sharing Platters',
    blurb: 'Flame, smoke and a table full of friends.',
    hasPortions: true,
    items: [
      {
        name: 'Mega Shisanyama Platter',
        note: 'A table-centre feast of mixed grilled meats to share. Ask us about sizes.',
        price: PLACEHOLDER,
      },
      both('Sticky BBQ Ribs', 'Glazed, sticky and finished over the flame.'),
      both('Flame-Grilled Wings', 'Charred wings with a punchy basting.'),
      both('Pork Chops', 'Thick-cut chops, grilled and seasoned.'),
      both('Mixed Grill', 'A bit of everything off the fire.'),
    ],
  },
  {
    id: 'sides',
    title: 'Starches, Sides & Drinks',
    blurb: 'Everything you need to complete the plate, and the round.',
    hasPortions: false,
    items: [
      single('Pap', 'Soft, smooth maize meal.', 'Starches'),
      single('Samp', 'Samp, slow-cooked until creamy.', 'Starches'),
      single('Dombolo (Dumpling)', 'Steamed dumpling, perfect for mopping up gravy.', 'Starches'),
      single('Chakalaka', 'Spicy vegetable relish.', 'Sides'),
      single('Spinach', 'Sautéed spinach.', 'Sides'),
      single('Fresh Salads', 'Crisp, fresh and light.', 'Sides'),
      single('Signature Cocktails', 'Ask the bar for tonight’s selection.', 'Drinks'),
      single('Beers & Spirits', 'Cold beers and a full range of spirits.', 'Drinks'),
    ],
  },
]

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
  { id: 'dishes', label: 'Signature Dishes', caption: 'Oxtail, pudi and heritage plates', span: 'tall' },
  { id: 'platters', label: 'Sharing Platters', caption: 'Shisanyama for the whole table', span: 'wide' },
  { id: 'outdoor', label: 'Outdoor Seating', caption: 'Fresh air, good company', span: 'sq' },
  { id: 'bar', label: 'The Evening Bar', caption: 'Low light, cold glasses', span: 'sq' },
  { id: 'lounge', label: 'Late-Night Lounge', caption: 'Open until 2 AM, Thu – Sun', span: 'wide' },
  { id: 'grill', label: 'Off the Flame', caption: 'Ribs, wings and chops', span: 'tall' },
]
