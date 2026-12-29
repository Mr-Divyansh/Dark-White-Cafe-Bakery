import dwHeroBg from '../assets/images/dw_hero_bg_1798561009166.jpg';
import vegSteamedMomosImg from '../assets/images/dish_veg_steamed_momos_1798561490130.jpg';
import kurkureVegMomosImg from '../assets/images/dish_kurkure_veg_momos_1798561491443.jpg';
import vegFriedMomosImg from '../assets/images/dish_veg_fried_momos_1798561492348.jpg';
import hakkaNoodlesImg from '../assets/images/dw_hakka_noodles_1798561008653.jpg';
import paneerRollImg from '../assets/images/dw_paneer_roll_1798561010493.jpg';
import vegMaggiImg from '../assets/images/dish_veg_maggi_1798561491303.jpg';
import strawberryShakeImg from '../assets/images/dish_strawberry_shake_1798561491690.jpg';
import kesharbadamShakeImg from '../assets/images/dish_kesharbadam_shake_1798561492652.jpg';
import hotCoffeeImg from '../assets/images/coffee_espresso_cortado_1798560648416.jpg';
import garlicCheeseBreadImg from '../assets/images/dw_garlic_cheese_bread_1798561010461.jpg';

// Additional distinct photography assets for editorial gallery
import cafeCounterHero from '../assets/images/hero_cafe_bakery_1798560646376.jpg';
import momosTastingPlatter from '../assets/images/dw_momos_platter_1798561010166.jpg';
import shakesDuo from '../assets/images/dw_shakes_pair_1798561010043.jpg';
import croissantPastry from '../assets/images/pastry_croissant_noir_1798560649064.jpg';
import basqueCheesecake from '../assets/images/pastry_cheesecake_basque_1798560649256.jpg';
import darkGanacheCake from '../assets/images/cake_dark_chocolate_ganache_1798560646815.jpg';
import whiteVanillaCake from '../assets/images/cake_white_vanilla_velvet_1798560648215.jpg';

export type MenuCategoryId = 'all' | 'momos' | 'fast-food' | 'beverages' | 'sides';

export interface MenuItemConfig {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  shortNote: string;
  /**
   * Set a verified numeric price (in INR) once confirmed by the café owner.
   * Keep `null` to display "Price on Request".
   */
  price: number | null;
  image: string;
  imageAlt: string;
  tone: 'dark' | 'cream';
  isPopular?: boolean;
  available?: boolean;
}

export const HERO_MEDIA = {
  background: dwHeroBg,
  backgroundAlt:
    'Atmospheric café counter with espresso latte art, iced coffee, and baked pastries on dark wood and slate',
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
    shortNote: 'Delicate steamed vegetable dumplings served hot with spicy red chili garlic chutney.',
    price: null,
    image: vegSteamedMomosImg,
    imageAlt:
      'Steaming soft white Veg Steamed Momos inside a bamboo basket beside red chili garlic chutney',
    tone: 'cream',
    isPopular: true,
    available: true,
  },
  {
    id: 'kurkure-veg-momos',
    name: 'Kurkure Veg Momos',
    category: 'momos',
    categoryLabel: 'Momos',
    shortNote: 'Extra-crunchy golden coated vegetable momos served with creamy dip and chili sauce.',
    price: null,
    image: kurkureVegMomosImg,
    imageAlt:
      'Golden crispy Kurkure Veg Momos on a matte dark espresso plate with creamy white dip and red chutney',
    tone: 'dark',
    isPopular: true,
    available: true,
  },
  {
    id: 'veg-fried-momos',
    name: 'Veg Fried Momos',
    category: 'momos',
    categoryLabel: 'Momos',
    shortNote: 'Golden pan-fried vegetable momos finished with spring onions and toasted sesame.',
    price: null,
    image: vegFriedMomosImg,
    imageAlt:
      'Blistered golden pan-fried Veg Fried Momos garnished with scallions and sesame on an ivory platter',
    tone: 'dark',
    available: true,
  },
  {
    id: 'hakka-noodles',
    name: 'Hakka Noodles',
    category: 'fast-food',
    categoryLabel: 'Fast Food',
    shortNote: 'Wok-tossed noodles with crisp bell peppers, cabbage, carrots, and spring onions.',
    price: null,
    image: hakkaNoodlesImg,
    imageAlt:
      'Steaming vegetable Hakka Noodles tossed with colorful bell peppers in a matte dark stoneware bowl',
    tone: 'dark',
    isPopular: true,
    available: true,
  },
  {
    id: 'paneer-roll',
    name: 'Paneer Roll',
    category: 'fast-food',
    categoryLabel: 'Fast Food',
    shortNote: 'Warm flaky flatbread rolled around spiced grilled paneer, onions, and mint chutney.',
    price: null,
    image: paneerRollImg,
    imageAlt:
      'Diagonally sliced grilled Paneer Roll showing spiced paneer cubes beside fresh mint chutney on dark slate',
    tone: 'cream',
    isPopular: true,
    available: true,
  },
  {
    id: 'veg-maggi',
    name: 'Veg Maggi',
    category: 'fast-food',
    categoryLabel: 'Fast Food',
    shortNote: 'Comforting masala noodles cooked hot with sweet corn, peas, carrot, and fresh herbs.',
    price: null,
    image: vegMaggiImg,
    imageAlt:
      'Steaming bowl of Veg Maggi masala noodles with sweet corn, peas, and fresh cilantro in a forest green bowl',
    tone: 'cream',
    available: true,
  },
  {
    id: 'strawberry-shake',
    name: 'Strawberry Shake',
    category: 'beverages',
    categoryLabel: 'Beverages',
    shortNote: 'Chilled, thick strawberry milkshake crowned with soft cream and fresh halved berry.',
    price: null,
    image: strawberryShakeImg,
    imageAlt:
      'Tall chilled glass of pink Strawberry Shake topped with whipped cream and a fresh strawberry on ivory marble',
    tone: 'cream',
    isPopular: true,
    available: true,
  },
  {
    id: 'kesharbadam-shake',
    name: 'Kesharbadam Shake',
    category: 'beverages',
    categoryLabel: 'Beverages',
    shortNote: 'Velvety saffron and roasted almond shake finished with slivered nuts and saffron strands.',
    price: null,
    image: kesharbadamShakeImg,
    imageAlt:
      'Chilled golden Kesharbadam Shake topped with almonds, crushed pistachios, and crimson saffron strands',
    tone: 'dark',
    isPopular: true,
    available: true,
  },
  {
    id: 'hot-coffee',
    name: 'Hot Coffee',
    category: 'beverages',
    categoryLabel: 'Beverages',
    shortNote: 'Rich, frothy hot café coffee poured smooth with fine velvety microfoam.',
    price: null,
    image: hotCoffeeImg,
    imageAlt:
      'Freshly poured Hot Coffee with delicate latte art in a fluted glass on a matte charcoal saucer',
    tone: 'dark',
    available: true,
  },
  {
    id: 'garlic-cheese-bread',
    name: 'Garlic Cheese Bread',
    category: 'sides',
    categoryLabel: 'Sides',
    shortNote: 'Crisp oven-toasted bread layered with bubbling melted mozzarella, garlic, and herbs.',
    price: null,
    image: garlicCheeseBreadImg,
    imageAlt:
      'Golden baked Garlic Cheese Bread with melted mozzarella and chopped herbs served on a dark walnut board',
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

export const GALLERY_MEDIA_ASSETS = {
  dwHeroBg,
  cafeCounterHero,
  momosTastingPlatter,
  shakesDuo,
  croissantPastry,
  basqueCheesecake,
  darkGanacheCake,
  whiteVanillaCake,
  hakkaNoodlesImg,
  vegMaggiImg,
  garlicCheeseBreadImg,
  hotCoffeeImg,
  paneerRollImg,
  vegSteamedMomosImg,
  kurkureVegMomosImg,
  vegFriedMomosImg,
  strawberryShakeImg,
  kesharbadamShakeImg,
};

export function formatMenuPrice(price: number | null): string {
  if (price === null || Number.isNaN(price)) {
    return 'Price on Request';
  }
  return `₹${price.toLocaleString('en-IN')}`;
}
