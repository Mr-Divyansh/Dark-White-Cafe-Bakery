import dwHeroBg from '../assets/images/dw_hero_bg_1798561009166.jpg';
import dwMomosPlatter from '../assets/images/dw_momos_platter_1798561010166.jpg';
import dwHakkaNoodles from '../assets/images/dw_hakka_noodles_1798561008653.jpg';
import dwPaneerRoll from '../assets/images/dw_paneer_roll_1798561010493.jpg';
import dwShakesPair from '../assets/images/dw_shakes_pair_1798561010043.jpg';
import dwGarlicCheeseBread from '../assets/images/dw_garlic_cheese_bread_1798561010461.jpg';
import espressoCortado from '../assets/images/coffee_espresso_cortado_1798560648416.jpg';
import cafeCounterHero from '../assets/images/hero_cafe_bakery_1798560646376.jpg';

export type MenuCategoryId = 'all' | 'momos' | 'fast-food' | 'beverages' | 'sides';

export interface MenuItemConfig {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  shortNote: string;
  /**
   * Set a verified numeric price (in INR) when confirmed by the owner.
   * Keep `null` to display "Price on Request".
   */
  price: number | null;
  image?: string;
  imageAlt: string;
  tone: 'dark' | 'cream';
  isPopular?: boolean;
  available?: boolean;
}

export const HERO_MEDIA = {
  background: dwHeroBg,
  backgroundAlt: 'Moody dark café counter with steaming latte art, iced coffee, and fresh pastries',
};

export const MENU_CATEGORIES: Array<{ id: MenuCategoryId; label: string }> = [
  { id: 'all', label: 'All Items' },
  { id: 'momos', label: 'Momos' },
  { id: 'fast-food', label: 'Fast Food' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'sides', label: 'Sides' },
];

export const MENU_ITEMS: MenuItemConfig[] = [
  {
    id: 'veg-steamed-momos',
    name: 'Veg Steamed Momos',
    category: 'momos',
    categoryLabel: 'Momos',
    shortNote: 'Soft steamed dumplings served with spicy chutney & dip.',
    price: null,
    image: dwMomosPlatter,
    imageAlt: 'Veg steamed momos and crispy momos served with red chili chutney and dip',
    tone: 'cream',
    isPopular: true,
    available: true,
  },
  {
    id: 'kurkure-veg-momos',
    name: 'Kurkure Veg Momos',
    category: 'momos',
    categoryLabel: 'Momos',
    shortNote: 'Crispy golden coated veg momos with bold crunchy texture.',
    price: null,
    image: dwMomosPlatter,
    imageAlt: 'Crispy golden kurkure veg momos served on a matte black plate',
    tone: 'dark',
    isPopular: true,
    available: true,
  },
  {
    id: 'veg-fried-momos',
    name: 'Veg Fried Momos',
    category: 'momos',
    categoryLabel: 'Momos',
    shortNote: 'Golden pan-fried vegetable momos paired with tangy dip.',
    price: null,
    tone: 'dark',
    available: true,
    imageAlt: 'Veg Fried Momos',
  },
  {
    id: 'hakka-noodles',
    name: 'Hakka Noodles',
    category: 'fast-food',
    categoryLabel: 'Fast Food',
    shortNote: 'Wok-tossed noodles with crisp vegetables and spring onions.',
    price: null,
    image: dwHakkaNoodles,
    imageAlt: 'Steaming vegetable Hakka noodles in a dark ceramic bowl',
    tone: 'dark',
    isPopular: true,
    available: true,
  },
  {
    id: 'paneer-roll',
    name: 'Paneer Roll',
    category: 'fast-food',
    categoryLabel: 'Fast Food',
    shortNote: 'Warm flaky flatbread wrapped around spiced grilled paneer.',
    price: null,
    image: dwPaneerRoll,
    imageAlt: 'Sliced paneer roll served with fresh mint chutney on dark slate',
    tone: 'cream',
    isPopular: true,
    available: true,
  },
  {
    id: 'veg-maggi',
    name: 'Veg Maggi',
    category: 'fast-food',
    categoryLabel: 'Fast Food',
    shortNote: 'Classic café-style masala noodles cooked with vegetables.',
    price: null,
    tone: 'cream',
    available: true,
    imageAlt: 'Veg Maggi',
  },
  {
    id: 'strawberry-shake',
    name: 'Strawberry Shake',
    category: 'beverages',
    categoryLabel: 'Beverages',
    shortNote: 'Chilled, creamy pink strawberry milkshake topped lightly.',
    price: null,
    image: dwShakesPair,
    imageAlt: 'Chilled strawberry shake beside saffron almond kesharbadam shake',
    tone: 'cream',
    isPopular: true,
    available: true,
  },
  {
    id: 'kesharbadam-shake',
    name: 'Kesharbadam Shake',
    category: 'beverages',
    categoryLabel: 'Beverages',
    shortNote: 'Rich saffron and almond shake garnished with slivered nuts.',
    price: null,
    image: dwShakesPair,
    imageAlt: 'Golden saffron kesharbadam shake garnished with almonds',
    tone: 'dark',
    isPopular: true,
    available: true,
  },
  {
    id: 'hot-coffee',
    name: 'Hot Coffee',
    category: 'beverages',
    categoryLabel: 'Beverages',
    shortNote: 'Warm, frothy café coffee brewed fresh for relaxed sips.',
    price: null,
    image: espressoCortado,
    imageAlt: 'Freshly poured hot coffee with crisp latte art',
    tone: 'dark',
    available: true,
  },
  {
    id: 'garlic-cheese-bread',
    name: 'Garlic Cheese Bread',
    category: 'sides',
    categoryLabel: 'Sides',
    shortNote: 'Toasted bread topped with melted mozzarella and herbs.',
    price: null,
    image: dwGarlicCheeseBread,
    imageAlt: 'Golden toasted garlic cheese bread served beside hot coffee',
    tone: 'cream',
    isPopular: true,
    available: true,
  },
];

export const HERO_FEATURED_IDS = [
  'veg-steamed-momos',
  'hakka-noodles',
  'strawberry-shake',
  'paneer-roll',
  'garlic-cheese-bread',
];

export const SHARED_ASSETS = {
  cafeCounterHero,
  dwHeroBg,
  dwMomosPlatter,
  dwHakkaNoodles,
  dwPaneerRoll,
  dwShakesPair,
  dwGarlicCheeseBread,
  espressoCortado,
};

export function formatMenuPrice(price: number | null): string {
  if (price === null || Number.isNaN(price)) {
    return 'Price on Request';
  }
  return `₹${price.toLocaleString('en-IN')}`;
}
