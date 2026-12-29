import { BUSINESS } from './business';

export interface ReviewHighlight {
  id: string;
  quote: string;
  tag: string;
}

export const REVIEWS_CONFIG = {
  rating: BUSINESS.rating,
  totalReviews: BUSINESS.reviewCount,
  googleMapsUrl: BUSINESS.googleMapsUrl,
  highlights: [
    {
      id: 'food-quality',
      quote: 'Food was very delicious and tasty.',
      tag: 'Food highlight',
    },
    {
      id: 'group-ambience',
      quote: 'Nice ambience, good for a group of 4–5 people.',
      tag: 'Ambience highlight',
    },
    {
      id: 'momos-favorite',
      quote: 'Veg steam momos must try of this place.',
      tag: 'Menu highlight',
    },
  ] as ReviewHighlight[],
};
