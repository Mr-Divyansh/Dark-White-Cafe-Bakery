import { GALLERY_MEDIA_ASSETS } from './menu';

export type GalleryCategory =
  | 'All'
  | 'Food & Drinks'
  | 'Cafe Ambience'
  | 'Pizza & Fast Food'
  | 'Momos'
  | 'Noodles'
  | 'Coffee & Shakes';

export interface GalleryItemConfig {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  aspect: 'landscape' | 'square' | 'tall';
  isIllustrative: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Food & Drinks',
  'Cafe Ambience',
  'Pizza & Fast Food',
  'Momos',
  'Noodles',
  'Coffee & Shakes',
];

/**
 * Editorial gallery using distinct local photographs.
 * Owner can swap any `image` path with real café photographs and set `isIllustrative: false`.
 */
export const GALLERY_ITEMS: GalleryItemConfig[] = [
  {
    id: 'gal-momos-platter',
    title: 'Momos Tasting Platter',
    category: 'Momos',
    caption: 'Illustrative preview · Steamed & crunchy duo',
    image: GALLERY_MEDIA_ASSETS.momosTastingPlatter,
    alt: 'Assorted steamed and crunchy momos platter with red chili chutney and creamy dip',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-ambience-counter',
    title: 'Evening Espresso Counter',
    category: 'Cafe Ambience',
    caption: 'Illustrative preview · Warm café mood',
    image: GALLERY_MEDIA_ASSETS.dwHeroBg,
    alt: 'Warm espresso wood café counter with steaming latte, iced coffee, and bakery treats',
    aspect: 'tall',
    isIllustrative: true,
  },
  {
    id: 'gal-shakes-duo',
    title: 'Strawberry & Kesharbadam Duo',
    category: 'Coffee & Shakes',
    caption: 'Illustrative preview · Chilled café shakes',
    image: GALLERY_MEDIA_ASSETS.shakesDuo,
    alt: 'Pair of chilled pink strawberry shake and golden saffron almond kesharbadam shake',
    aspect: 'square',
    isIllustrative: true,
  },
  {
    id: 'gal-croissants',
    title: 'Freshly Baked Pastries',
    category: 'Food & Drinks',
    caption: 'Illustrative preview · Bakery counter selection',
    image: GALLERY_MEDIA_ASSETS.croissantPastry,
    alt: 'Flaky laminated butter croissants beside dark cocoa pain au chocolat',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-cheesecake',
    title: 'Burnt Basque Slice',
    category: 'Food & Drinks',
    caption: 'Illustrative preview · Patisserie highlight',
    image: GALLERY_MEDIA_ASSETS.basqueCheesecake,
    alt: 'Slice of caramelized burnt Basque cheesecake on a matte obsidian plate',
    aspect: 'square',
    isIllustrative: true,
  },
  {
    id: 'gal-monochrome-table',
    title: 'Dark & White Table Pairing',
    category: 'Cafe Ambience',
    caption: 'Illustrative preview · Slate & marble contrast',
    image: GALLERY_MEDIA_ASSETS.cafeCounterHero,
    alt: 'Matte black espresso cup and layered chocolate cake on black slate and white marble',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-dark-cake',
    title: 'Dark Chocolate Ganache',
    category: 'Pizza & Fast Food',
    caption: 'Illustrative preview · Celebration cake option',
    image: GALLERY_MEDIA_ASSETS.darkGanacheCake,
    alt: 'Glossy dark chocolate ganache cake dusted with cocoa on white ceramic stand',
    aspect: 'square',
    isIllustrative: true,
  },
  {
    id: 'gal-vanilla-cake',
    title: 'Ivory Vanilla Celebration',
    category: 'Food & Drinks',
    caption: 'Illustrative preview · Bakery cake style',
    image: GALLERY_MEDIA_ASSETS.whiteVanillaCake,
    alt: 'White vanilla bean cream cake with sculpted rosettes and dark chocolate shavings',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-noodles-steam',
    title: 'Steaming Veg Hakka Noodles',
    category: 'Noodles',
    caption: 'Illustrative preview · Wok-tossed classic',
    image: GALLERY_MEDIA_ASSETS.hakkaNoodlesImg,
    alt: 'Wok-tossed vegetable Hakka noodles with bell peppers in dark ceramic bowl',
    aspect: 'square',
    isIllustrative: true,
  },
  {
    id: 'gal-maggi-bowl',
    title: 'Hot Masala Veg Maggi',
    category: 'Noodles',
    caption: 'Illustrative preview · Comfort bowl',
    image: GALLERY_MEDIA_ASSETS.vegMaggiImg,
    alt: 'Hot Veg Maggi masala noodles in a muted forest green bowl with brass spoon',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'gal-garlic-bread',
    title: 'Toasted Garlic Cheese Bread',
    category: 'Pizza & Fast Food',
    caption: 'Illustrative preview · Melted cheese & herbs',
    image: GALLERY_MEDIA_ASSETS.garlicCheeseBreadImg,
    alt: 'Golden baked garlic cheese bread slices beside hot coffee on walnut board',
    aspect: 'square',
    isIllustrative: true,
  },
  {
    id: 'gal-hot-coffee',
    title: 'Café Pour & Microfoam',
    category: 'Coffee & Shakes',
    caption: 'Illustrative preview · Fresh brew',
    image: GALLERY_MEDIA_ASSETS.hotCoffeeImg,
    alt: 'Freshly poured hot coffee with crisp latte art in fluted glass',
    aspect: 'square',
    isIllustrative: true,
  },
];
