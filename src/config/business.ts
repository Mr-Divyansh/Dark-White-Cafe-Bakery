export interface BusinessConfig {
  name: string;
  hindiName: string;
  shortName: string;
  tagline: string;
  subheadline: string;
  address: {
    line1: string;
    line2: string;
    full: string;
    plusCode: string;
  };
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  rating: number;
  reviewCount: number;
  averageBudget: string;
  openingHours: string;
  serviceOptions: string[];
  about: {
    heading: string;
    description: string;
    highlights: Array<{
      title: string;
      detail: string;
    }>;
  };
  /**
   * Add verified social profile URLs here when available.
   * Empty array hides unverified links automatically.
   */
  socialLinks: Array<{
    label: string;
    href: string;
  }>;
}

export const BUSINESS: BusinessConfig = {
  name: 'Dark & White Cafe & Bakery',
  hindiName: 'डार्क & व्हाइट कैफे & बेकरी',
  shortName: 'Dark & White',
  tagline: 'Good Food. Great Moments.',
  subheadline:
    'Discover delicious flavours, freshly prepared food and refreshing drinks at Dark & White Cafe & Bakery.',
  address: {
    line1: 'GT Road, Near Blue World School, Hari Vilas Nagar',
    line2: 'Bannadevi, Aligarh, Uttar Pradesh 202001, India',
    full: 'GT Road, Near Blue World School, Hari Vilas Nagar, Bannadevi, Aligarh, Uttar Pradesh 202001, India',
    plusCode: 'V3X5+96 Aligarh, Uttar Pradesh',
  },
  phoneDisplay: '+91 70785 88538',
  phoneHref: 'tel:+917078588538',
  whatsappNumber: '917078588538',
  googleMapsUrl:
    'https://www.google.co.in/maps/place/Dark+%26+White+Cafe+%26+Bakery/@27.8984867,78.0554458,674m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3974a50ab7c955eb:0xdc614bb82e7d26ed!8m2!3d27.898482!4d78.0580207!16s%2Fg%2F11q9pj4k1l?entry=ttu',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=27.898482,78.0580207&z=16&output=embed',
  rating: 4.4,
  reviewCount: 125,
  averageBudget: '₹200–₹400 per person',
  openingHours: '10:00 AM – 10:00 PM',
  serviceOptions: ['Dine-in', 'Takeaway', 'Delivery'],
  about: {
    heading: 'A Place for Every Craving',
    description:
      "Welcome to Dark & White Cafe & Bakery, a cozy place in Aligarh where delicious food meets great ambience. Whether you're meeting friends, enjoying a quick snack or spending quality time, we offer a welcoming café experience.",
    highlights: [
      {
        title: 'Comfortable ambience',
        detail: 'A relaxed, welcoming café space designed for unhurried conversations.',
      },
      {
        title: 'Delicious food',
        detail: 'Popular comfort favourites from steamed momos to sizzling noodles.',
      },
      {
        title: 'Affordable pricing',
        detail: 'Typical spend of ₹200–₹400 per person for a satisfying café visit.',
      },
      {
        title: 'Perfect for friends & small groups',
        detail: 'Cozy seating suited well for groups of 4–5 friends and casual catch-ups.',
      },
    ],
  },
  socialLinks: [],
};
