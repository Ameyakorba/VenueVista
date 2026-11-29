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

export const EVENT_TYPES = ["Wedding", "Corporate", "Party", "Conference"];

export const venues: Venue[] = [
  {
    id: "royal-orchid", name: "The Royal Orchid Palace", city: "Mumbai", area: "Juhu",
    types: ["Wedding", "Party"], minGuests: 150, maxGuests: 800, pricePerDay: 450000, rating: 4.9,
    images: ["/venues/palace.jpg", "/venues/palace.jpg", "/venues/palace.jpg"],
    amenities: ["AC Banquet Hall", "Valet Parking", "In-house Catering", "Bridal Suite", "Lawn", "DJ Setup"],
    description: "A grand sea-facing palace with crystal chandeliers and manicured lawns, built for unforgettable weddings.",
  },
  {
    id: "skyline-loft", name: "Skyline Loft", city: "Mumbai", area: "Lower Parel",
    types: ["Corporate", "Party", "Conference"], minGuests: 30, maxGuests: 150, pricePerDay: 120000, rating: 4.6,
    images: ["/venues/loft.jpg", "/venues/loft.jpg", "/venues/loft.jpg"],
    amenities: ["Rooftop Terrace", "Projector and AV", "High-speed WiFi", "Bar Counter", "Lounge Seating"],
    description: "A modern rooftop loft with skyline views, ideal for product launches, mixers and cocktail evenings.",
  },
  {
    id: "lakeside-gardens", name: "Lakeside Gardens", city: "Pune", area: "Lavasa Road",
    types: ["Wedding", "Party"], minGuests: 100, maxGuests: 500, pricePerDay: 280000, rating: 4.8,
    images: ["/venues/lakeside.jpg", "/venues/lakeside.jpg", "/venues/lakeside.jpg"],
    amenities: ["Lakefront Lawn", "Open-air Mandap", "Guest Rooms", "Parking", "Catering"],
    description: "Tie the knot beside a serene lake with sunset views and lush landscaped gardens.",
  },
  {
    id: "summit-convention", name: "Summit Convention Centre", city: "Pune", area: "Hinjewadi",
    types: ["Corporate", "Conference"], minGuests: 50, maxGuests: 1000, pricePerDay: 200000, rating: 4.5,
    images: ["/venues/summit.jpg", "/venues/summit.jpg", "/venues/summit.jpg"],
    amenities: ["Auditorium", "Breakout Rooms", "Live Streaming Setup", "Food Court", "Ample Parking"],
    description: "A purpose-built convention centre with flexible halls for conferences, expos and offsites.",
  },
  {
    id: "sunset-shores", name: "Sunset Shores Resort", city: "Goa", area: "Candolim",
    types: ["Wedding", "Party"], minGuests: 40, maxGuests: 300, pricePerDay: 350000, rating: 4.9,
    images: ["/venues/beach.jpg", "/venues/beach.jpg", "/venues/beach.jpg"],
    amenities: ["Private Beach", "Pool Deck", "Suites", "Bonfire Setup", "Seafood Catering"],
    description: "Say your vows barefoot on a private beach, followed by a pool-deck party under the stars.",
  },
  {
    id: "heritage-haveli", name: "Heritage Haveli", city: "Delhi", area: "Mehrauli",
    types: ["Wedding", "Corporate", "Party"], minGuests: 80, maxGuests: 400, pricePerDay: 320000, rating: 4.7,
    images: ["/venues/haveli.jpg", "/venues/haveli.jpg", "/venues/haveli.jpg"],
    amenities: ["Courtyard", "Heritage Interiors", "Valet", "Catering", "Decor Services"],
    description: "A restored haveli with carved arches and a grand courtyard, steeped in old-Delhi charm.",
  },
  {
    id: "the-atrium", name: "The Atrium Hall", city: "Delhi", area: "Connaught Place",
    types: ["Corporate", "Conference", "Party"], minGuests: 20, maxGuests: 200, pricePerDay: 95000, rating: 4.3,
    images: ["/venues/atrium.jpg", "/venues/atrium.jpg", "/venues/atrium.jpg"],
    amenities: ["Central Location", "AV Equipment", "WiFi", "Catering", "Metro Access"],
    description: "A bright, central hall perfect for seminars, workshops and compact celebrations.",
  },
  {
    id: "palm-court", name: "Palm Court Banquets", city: "Goa", area: "Panjim",
    types: ["Party", "Corporate"], minGuests: 25, maxGuests: 120, pricePerDay: 75000, rating: 4.2,
    images: ["/venues/palm.jpg", "/venues/palm.jpg", "/venues/palm.jpg"],
    amenities: ["Garden Seating", "Live Music Stage", "Bar", "Parking"],
    description: "A relaxed, budget-friendly garden banquet for birthdays, anniversaries and team dinners.",
  },
];