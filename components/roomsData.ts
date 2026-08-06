export interface Room {
  slug: string;
  name: string;
  desc: string;
  longDesc: string;
  size: string;
  guests: string;
  maxGuests: number;
  accent: string;
  image: string;
  images: string[];
  price: number;
  view: "Garden View" | "Sea View" | "Pool View" | "Panoramas";
  amenities: string[];
  highlights: string[];
}

export const roomsData: Room[] = [
  {
    slug: "garden-suite",
    name: "Garden Suite",
    desc: "Private terrace immersed in olive groves and lavender. Indoor-outdoor rain shower.",
    longDesc: "Immerse yourself in the tranquility of nature in our Garden Suite. Designed with earth-toned colors and raw natural materials, this suite features a seamless transition between the indoor luxury and a private, sun-dappled outdoor terrace surrounded by olive groves. Enjoy a signature indoor-outdoor rain shower and carefully curated artisan details.",
    size: "55 m²",
    guests: "2 Adults",
    maxGuests: 2,
    accent: "#7a9a8a",
    image: "/garden_suite.png",
    images: ["/garden_suite.png", "/hotel_bg.png", "/garden_suite.png"],
    price: 320,
    view: "Garden View",
    amenities: [
      "Private Terrace",
      "Indoor-Outdoor Rain Shower",
      "Organic Toiletries",
      "King Size Bed",
      "Marshall Sound System",
      "Nespresso Machine",
      "Complimentary Wi-Fi",
      "Mini Bar"
    ],
    highlights: ["Immersion in Nature", "Private Terrace Garden", "Outdoor Rain Shower"]
  },
  {
    slug: "sea-view-room",
    name: "Sea View Room",
    desc: "Floor-to-ceiling windows framing endless blue. King bed, deep-soak tub, ocean breeze.",
    longDesc: "Wake up to the gentle sound of the waves and panoramic views of the turquoise sea. The Sea View Room features floor-to-ceiling glass windows that frame the coast perfectly. Relax in the deep-soak free-standing bathtub or step out onto the balcony to feel the fresh morning ocean breeze. The ultimate coastal escape.",
    size: "42 m²",
    guests: "2 Adults",
    maxGuests: 2,
    accent: "#8aabc0",
    image: "/sea_view.png",
    images: ["/sea_view.png", "/hotel_bg.png", "/sea_view.png"],
    price: 450,
    view: "Sea View",
    amenities: [
      "Oceanfront Balcony",
      "Free-standing Deep Tub",
      "Custom Bathrobes",
      "King Size Bed",
      "Smart TV",
      "Nespresso Machine",
      "Complimentary Wi-Fi",
      "Fully Stocked Bar"
    ],
    highlights: ["Unobstructed Sea Views", "Deep-soak Bathtub", "Private Ocean Balcony"]
  },
  {
    slug: "pool-villa",
    name: "Pool Villa",
    desc: "Your own infinity plunge pool, sun deck, and outdoor lounge. Ultimate privacy.",
    longDesc: "For those seeking absolute sanctuary, our Pool Villa offers unparalleled privacy and relaxed luxury. This villa features its own private heated infinity plunge pool, a wooden sun deck with comfortable double daybeds, and a covered outdoor living lounge. Inside, you will find spacious open-plan living with raw concrete finishes and premium textiles.",
    size: "85 m²",
    guests: "2 Adults + 1 Child",
    maxGuests: 3,
    accent: "#b0a88a",
    image: "/pool_villa.png",
    images: ["/pool_villa.png", "/hotel_bg.png", "/pool_villa.png"],
    price: 680,
    view: "Pool View",
    amenities: [
      "Private Infinity Plunge Pool",
      "Spacious Sun Deck & Daybeds",
      "Outdoor Dining Area",
      "Living Lounge",
      "Rain Shower & Tub",
      "Marshall Sound System",
      "Premium Wine Cooler",
      "In-room Spa Services"
    ],
    highlights: ["Private Infinity Pool", "Daybed Sun Deck", "Extra Large Floor Area"]
  },
  {
    slug: "penthouse-suite",
    name: "Penthouse Suite",
    desc: "Panoramic rooftop views, private bar, and an expansive wrap-around terrace.",
    longDesc: "Perched at the highest point of the resort, the Penthouse Suite offers breathtaking 360-degree views of the entire coastline and surrounding mountains. This architectural masterpiece features a massive wrap-around terrace, custom-designed private bar, and an outdoor fireplace. Inside, enjoy bespoke mid-century bohemian furniture and a luxurious master bathroom.",
    size: "110 m²",
    guests: "4 Adults",
    maxGuests: 4,
    accent: "#9a8a7a",
    image: "/penthouse.png",
    images: ["/penthouse.png", "/hotel_bg.png", "/penthouse.png"],
    price: 950,
    view: "Panoramas",
    amenities: [
      "360° Wrap-around Terrace",
      "Private Custom Bar",
      "Outdoor Fireplace",
      "Separate Living Room",
      "Walk-in Wardrobe",
      "Dyson Styling Set",
      "Nespresso & Tea Bar",
      "24/7 Butler Service"
    ],
    highlights: ["Highest View Point", "Expansive Rooftop Terrace", "Private Cocktail Bar"]
  }
];
