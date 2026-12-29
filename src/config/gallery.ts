import { SHARED_ASSETS } from './menu';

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
 * Owner can replace any `image` path below with actual photographs of
 * Dark & White Cafe & Bakery and set `isIllustrative: false`.
 */
export const GALLERY_ITEMS: GalleryItemConfig[] = [
  {
    id: 'gal-momos',
    title: 'Steamed & Kurkure Momos',
    category: 'Momos',
    caption: 'Illustrative preview · Replace with café photography',
    image: SHARED_ASSETS.dwMomosPlatter,
    alt: 'Steamed and crispy kurkure vegetable momos with red chutney and cream dip',
    isIllustrative: true,
  },
  {
    id: 'gal-noodles',
    title: 'Hakka Noodles Bowl',
    category: 'Noodles',
    caption: 'Illustrative preview · Replace with café photography',
    image: SHARED_ASSETS.dwHakkaNoodles,
    alt: 'Hot vegetable Hakka noodles served in a dark stoneware bowl',
    isIllustrative: true,
  },
  {
    id: 'gal-shakes',
    title: 'Strawberry & Kesharbadam Shakes',
    category: 'Coffee & Shakes',
    caption: 'Illustrative preview · Replace with café photography',
    image: SHARED_ASSETS.dwShakesPair,
    alt: 'Tall glasses of strawberry shake and kesharbadam almond shake',
    isIllustrative: true,
  },
  {
    id: 'gal-ambience',
    title: 'Warm Counter & Seating Mood',
    category: 'Cafe Ambience',
    caption: 'Illustrative preview · Replace with café photography',
    image: SHARED_ASSETS.dwHeroBg,
    alt: 'Cozy dark wood and warm cream café counter with coffee and pastries',
    isIllustrative: true,
  },
  {
    id: 'gal-garlic-bread',
    title: 'Garlic Cheese Bread & Hot Coffee',
    category: 'Pizza & Fast Food',
    caption: 'Illustrative preview · Replace with café photography',
    image: SHARED_ASSETS.dwGarlicCheeseBread,
    alt: 'Toasted garlic cheese bread served beside hot coffee',
    isIllustrative: true,
  },
  {
    id: 'gal-paneer-roll',
    title: 'Paneer Roll & Mint Dip',
    category: 'Food & Drinks',
    caption: 'Illustrative preview · Replace with café photography',
    image: SHARED_ASSETS.dwPaneerRoll,
    alt: 'Grilled paneer roll sliced cleanly with mint chutney',
    isIllustrative: true,
  },
  {
    id: 'gal-coffee',
    title: 'Freshly Poured Coffee',
    category: 'Coffee & Shakes',
    caption: 'Illustrative preview · Replace with café photography',
    image: SHARED_ASSETS.espressoCortado,
    alt: 'Steamed coffee in fluted glass on matte charcoal saucer',
    isIllustrative: true,
  },
  {
    id: 'gal-counter',
    title: 'Dark & White Table Pairing',
    category: 'Cafe Ambience',
    caption: 'Illustrative preview · Replace with café photography',
    image: SHARED_ASSETS.cafeCounterHero,
    alt: 'Monochrome slate and marble café table with espresso and pastry',
    isIllustrative: true,
  },
];
