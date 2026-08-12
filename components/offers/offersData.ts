export interface Offer {
  id: string;
  title: string;
  tagline: string;
  destination: string;
  category: "Seasonal" | "Wellness" | "Romance" | "Extended" | "EarlyBird";
  badge: string;
  discount: string;
  image: string;
  description: string;
  inclusions: string[];
  validUntil: string;
  stayPeriod: string;
  promoCode: string;
  minNights: number;
  featured?: boolean;
}

export const offersData: Offer[] = [
  {
    id: "mediterranean-summer-escape",
    title: "Mediterranean Summer Sojourn",
    tagline: "Up to 25% off when you reserve your summer sanctuary in advance.",
    destination: "Rhodes & Chania, Greece",
    category: "Seasonal",
    badge: "SUMMER 2026",
    discount: "25% OFF",
    image: "/about_hero.png",
    description:
      "Embrace sun-drenched days and tranquil Aegean nights. Enjoy curated discounts across our Greek island retreats with daily artisanal breakfasts and private pool bed reservations included.",
    inclusions: [
      "Daily artisanal farm-to-table breakfast buffet",
      "Complimentary bottle of organic Greek wine on arrival",
      "Reserved sunbed cabana at the main reflection pool",
      "15% savings on all botanical spa treatments",
    ],
    validUntil: "April 30, 2026",
    stayPeriod: "May 1 – October 31, 2026",
    promoCode: "SUMMER25",
    minNights: 3,
    featured: true,
  },
  {
    id: "holistic-wellness-immersion",
    title: "The Botanical Wellness Immersion",
    tagline: "A restorative 5-day journey for body, breath, and inner tranquility.",
    destination: "El Gouna & Rhodes",
    category: "Wellness",
    badge: "WELLNESS RETREAT",
    discount: "SPA INCLUDED",
    image: "/offer_wellness.png",
    description:
      "Rebalance your natural rhythms with our holistic package. Includes daily sunrise yoga on open-air pavilions, custom herbal scrub rituals, and unlimited thermal steam suite access.",
    inclusions: [
      "60-minute signature Greek botanical massage per guest",
      "Daily private oceanfront yoga & breathwork classes",
      "Daily organic detox smoothies & botanical teas",
      "Unlimited access to sauna, steam grotto & cold plunge",
    ],
    validUntil: "May 31, 2026",
    stayPeriod: "Year-Round 2026",
    promoCode: "SOULWELL",
    minNights: 4,
    featured: true,
  },
  {
    id: "bohemian-honeymoon-romance",
    title: "Bohemian Romance & Honeymoon",
    tagline: "An intimate escape crafted for two under starlit coastal skies.",
    destination: "Ibiza & Kiotari",
    category: "Romance",
    badge: "ROMANCE PACKAGE",
    discount: "COMPLIMENTARY DINNER",
    image: "/offer_romance.png",
    description:
      "Celebrate love with private candlelit dining on the sand, chilled champagne waiting in your suite, and tailored romantic excursions along secluded Mediterranean coves.",
    inclusions: [
      "Candlelit 4-course private beach dinner with sommelier wine pairing",
      "Bottle of Laurent-Perrier Champagne & handcrafted chocolates in-room",
      "Couples sunset massage in an open-air olive grove pavilion",
      "Guaranteed late check-out until 3:00 PM",
    ],
    validUntil: "June 15, 2026",
    stayPeriod: "May 15 – November 15, 2026",
    promoCode: "ROMANCE2026",
    minNights: 3,
    featured: true,
  },
  {
    id: "slow-living-extended-stay",
    title: "Slow Living: The Extended Haven",
    tagline: "Stay 7 nights or more and receive 30% off plus bespoke privileges.",
    destination: "All Casa Cook Sanctuaries",
    category: "Extended",
    badge: "STAY LONGER",
    discount: "30% OFF",
    image: "/pool_villa.png",
    description:
      "Allow time to dissolve. Our extended stay privilege is designed for creative nomads and long-stay seekers looking to immerse deeply into coastal serenity.",
    inclusions: [
      "30% savings on suites and private pool villas",
      "Dedicated high-speed ergonomic workspace setup in-room",
      "Weekly complimentary laundry service & housekeeping",
      "$200 food & beverage resort credit per week",
    ],
    validUntil: "December 31, 2026",
    stayPeriod: "Year-Round 2026",
    promoCode: "SLOWSTAY30",
    minNights: 7,
    featured: false,
  },
  {
    id: "early-bird-2027-preview",
    title: "Early Bird 2027 Sanctuary Preview",
    tagline: "Lock in premier suites with maximum flexibility and lowest guaranteed rates.",
    destination: "All Sanctuaries",
    category: "EarlyBird",
    badge: "ADVANCE PRIVILEGE",
    discount: "SAVE 20%",
    image: "/sea_view.png",
    description:
      "Plan ahead and reserve your favorite sunset pool villa or penthouse months in advance. Enjoy 100% flexible date changes and early access to premier room categories.",
    inclusions: [
      "20% off all standard & premium suite rates",
      "Complimentary one-way luxury airport transfer",
      "100% flexible date modifications up to 7 days before arrival",
      "VIP welcome amenity basket with local Greek honey & olive oil",
    ],
    validUntil: "March 31, 2026",
    stayPeriod: "January 1 – December 31, 2027",
    promoCode: "EARLYBIRD20",
    minNights: 2,
    featured: false,
  },
  {
    id: "desert-luxe-kitesurf-safari",
    title: "Desert Luxe & Lagoon Kitesurf",
    tagline: "Action meets barefoot tranquility on the shores of El Gouna.",
    destination: "El Gouna, Egypt",
    category: "Seasonal",
    badge: "ADVENTURE & LUXURY",
    discount: "EQUIPMENT INCLUDED",
    image: "/penthouse.png",
    description:
      "World-class kitesurfing conditions meets warm desert minimalism. Enjoy unlimited lagoon launch access, storage, and private coaching alongside luxury villa repose.",
    inclusions: [
      "Complimentary premium kitesurf gear storage & rescue service",
      "Two 1-on-1 private coaching sessions with pro kitesurfers",
      "Daily post-session sports recovery massage (30 mins)",
      "Evening bedouin desert stargazing dinner",
    ],
    validUntil: "September 30, 2026",
    stayPeriod: "April 1 – November 30, 2026",
    promoCode: "DESERTWIND",
    minNights: 4,
    featured: false,
  },
];
