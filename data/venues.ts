export type Venue = {
  id: string;
  name: string;
  city: string;
  area: string;
  types: string[];
  minGuests: number;
  maxGuests: number;
  pricePerDay: number; // INR
  rating: number;
  images: string[];
  amenities: string[];
  description: string;
};

// Placeholder images. Swap for Unsplash URLs (https://images.unsplash.com/photo-...?w=1200) if you like.
const img = (seed: string) => `https://picsum.photos/seed/${seed}/1200/800`;

export const EVENT_TYPES = ["Wedding", "Corporate", "Party", "Conference"];

export const venues: Venue[] = [
  {
    id: "royal-orchid", name: "The Royal Orchid Palace", city: "Mumbai", area: "Juhu",
    types: ["Wedding", "Party"], minGuests: 150, maxGuests: 800, pricePerDay: 450000, rating: 4.9,
    images: [img("palace1"), img("palace2"), img("palace3")],
    amenities: ["AC Banquet Hall", "Valet Parking", "In-house Catering", "Bridal Suite", "Lawn", "DJ Setup"],
    description: "A grand sea-facing palace with crystal chandeliers and manicured lawns, built for unforgettable weddings.",
  },
  {
    id: "skyline-loft", name: "Skyline Loft", city: "Mumbai", area: "Lower Parel",
    types: ["Corporate", "Party", "Conference"], minGuests: 30, maxGuests: 150, pricePerDay: 120000, rating: 4.6,
    images: [img("loft1"), img("loft2"), img("loft3")],
    amenities: ["Rooftop Terrace", "Projector and AV", "High-speed WiFi", "Bar Counter", "Lounge Seating"],
    description: "A modern rooftop loft with skyline views, ideal for product launches, mixers and cocktail evenings.",
  },
  {
    id: "lakeside-gardens", name: "Lakeside Gardens", city: "Pune", area: "Lavasa Road",
    types: ["Wedding", "Party"], minGuests: 100, maxGuests: 500, pricePerDay: 280000, rating: 4.8,
    images: [img("lake1"), img("lake2"), img("lake3")],
    amenities: ["Lakefront Lawn", "Open-air Mandap", "Guest Rooms", "Parking", "Catering"],
    description: "Tie the knot beside a serene lake with sunset views and lush landscaped gardens.",
  },
  {
    id: "summit-convention", name: "Summit Convention Centre", city: "Pune", area: "Hinjewadi",
    types: ["Corporate", "Conference"], minGuests: 50, maxGuests: 1000, pricePerDay: 200000, rating: 4.5,
    images: [img("summit1"), img("summit2"), img("summit3")],
    amenities: ["Auditorium", "Breakout Rooms", "Live Streaming Setup", "Food Court", "Ample Parking"],
    description: "A purpose-built convention centre with flexible halls for conferences, expos and offsites.",
  },
  {
    id: "sunset-shores", name: "Sunset Shores Resort", city: "Goa", area: "Candolim",
    types: ["Wedding", "Party"], minGuests: 40, maxGuests: 300, pricePerDay: 350000, rating: 4.9,
    images: [img("goa1"), img("goa2"), img("goa3")],
    amenities: ["Private Beach", "Pool Deck", "Suites", "Bonfire Setup", "Seafood Catering"],
    description: "Say your vows barefoot on a private beach, followed by a pool-deck party under the stars.",
  },
  {
    id: "heritage-haveli", name: "Heritage Haveli", city: "Delhi", area: "Mehrauli",
    types: ["Wedding", "Corporate", "Party"], minGuests: 80, maxGuests: 400, pricePerDay: 320000, rating: 4.7,
    images: [img("haveli1"), img("haveli2"), img("haveli3")],
    amenities: ["Courtyard", "Heritage Interiors", "Valet", "Catering", "Decor Services"],
    description: "A restored haveli with carved arches and a grand courtyard, steeped in old-Delhi charm.",
  },
  {
    id: "the-atrium", name: "The Atrium Hall", city: "Delhi", area: "Connaught Place",
    types: ["Corporate", "Conference", "Party"], minGuests: 20, maxGuests: 200, pricePerDay: 95000, rating: 4.3,
    images: [img("atrium1"), img("atrium2"), img("atrium3")],
    amenities: ["Central Location", "AV Equipment", "WiFi", "Catering", "Metro Access"],
    description: "A bright, central hall perfect for seminars, workshops and compact celebrations.",
  },
  {
    id: "palm-court", name: "Palm Court Banquets", city: "Goa", area: "Panjim",
    types: ["Party", "Corporate"], minGuests: 25, maxGuests: 120, pricePerDay: 75000, rating: 4.2,
    images: [img("palm1"), img("palm2"), img("palm3")],
    amenities: ["Garden Seating", "Live Music Stage", "Bar", "Parking"],
    description: "A relaxed, budget-friendly garden banquet for birthdays, anniversaries and team dinners.",
  },
];