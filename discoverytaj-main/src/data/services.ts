import type { ImageKey } from "@/config/images";

export interface Service {
  slug: string;
  title: string;
  /** Label used in the enquiry form's "Tour / service" field. */
  enquiryLabel: string;
  summary: string;
  /** One plain sentence on who the service suits. Advice only; it makes no claim about price or capacity. */
  goodFor: string;
  /** Short list of what the traveller can ask for, shown as chips on the services page. */
  canRequest: string[];
  intro: string[];
  /** Facts published by Discovery Taj for this service. */
  points: { title: string; items: string[] }[];
  /** What the booking enquiry asks for (mirrors the published enquiry form). */
  enquiryAsks: string[];
  image: ImageKey;
  /** Optional photo cards (e.g. vehicle types) shown on the service page. */
  gallery?: { image: ImageKey; label: string; note?: string }[];
}

/**
 * Services offered by Discovery Taj, compiled from discoverytaj.com (car rental, hotel booking, tour guide, tour escort pages).
 * Only published facts are used. No prices or capacities are published for any service, so every service is quote-based.
 */
export const services: Service[] = [
  {
    slug: "car-rental",
    title: "Car Rental in India",
    enquiryLabel: "Service: Car rental",
    summary: "Chauffeur-driven cars, SUVs, Tempo Travellers and coaches for your India journey.",
    goodFor: "Families, couples and groups who want one vehicle for the whole trip, sized to suit the party.",
    canRequest: ["Economy cars", "Luxury cars", "SUV / MUV cars", "Tempo Traveller", "Coaches"],
    intro: [
      "Discovery Taj arranges road transport for individual travellers, families and groups. Tell us your start date, the number of days you need a vehicle and the city, and we will respond with a quotation.",
      "Our transport fleet includes air-conditioned cars, air-conditioned mini buses and large air-conditioned coaches.",
    ],
    points: [
      { title: "Vehicle types you can request", items: ["Economy cars", "Luxury cars", "SUV / MUV cars", "Tempo Traveller", "Coaches"] },
      { title: "Fleet", items: ["AC cars", "AC mini buses", "Large AC coaches"] },
    ],
    gallery: [
      { image: "car-economy", label: "Economy cars" },
      { image: "car-luxury", label: "Luxury cars" },
      { image: "car-suv", label: "SUV / MUV cars" },
      { image: "car-tempo", label: "Tempo Traveller" },
      { image: "car-coach", label: "Coaches" },
    ],
    enquiryAsks: ["Tour start date", "Number of days you need the car", "Adults and children", "Car type", "City where you need the car", "Any further details"],
    image: "car-suv",
  },
  {
    slug: "hotel-booking",
    title: "Hotel Booking",
    enquiryLabel: "Service: Hotel booking",
    summary: "Hotels from budget to luxury in the cities you are visiting.",
    goodFor: "Travellers who want rooms matched to their route and their comfort level.",
    canRequest: ["Luxury hotel", "5-star hotel", "4-star hotel", "3-star hotel", "Budget hotel"],
    intro: [
      "Tell us the city, your check-in and check-out dates, how many guests are travelling and the hotel category you prefer. We will reply with suitable options and a quotation.",
    ],
    points: [{ title: "Hotel categories you can request", items: ["Luxury hotel", "5-star hotel", "4-star hotel", "3-star hotel", "Budget hotel"] }],
    enquiryAsks: ["Check-in and check-out dates", "Adults and children", "Hotel category", "City where you need a hotel", "Any further details"],
    image: "city-palace-gate",
  },
  {
    slug: "tour-guide",
    title: "Tour Guide",
    enquiryLabel: "Service: Tour guide",
    summary: "Travel experts who design and accompany tours across North and South India.",
    goodFor: "First-time visitors who want a knowledgeable expert to bring the monuments and cities to life.",
    canRequest: ["Taj heritage tours", "Same-day Agra tours", "Golden Triangle tours", "Luxury tours", "India by train or road"],
    intro: [
      "India is too large for one destination management company to cover alone. Discovery Taj has grown as a specialist operator for North India and South India tour packages, with travel experts who design tours for individuals, groups and corporate clients.",
      "Our specialities include Taj heritage tours, same-day Agra tours, Taj Mahal tours, Agra and Jaipur tours and Golden Triangle tours covering Delhi, Agra and Jaipur. We also offer luxury tours, India by train and India by road journeys.",
    ],
    points: [
      { title: "Where we work", items: ["Head office in Agra", "Associate offices in Khajuraho, Varanasi and Rajasthan"] },
      { title: "Specialities", items: ["Same-day Agra tours", "Golden Triangle tours", "Rajasthan tours", "Wildlife adventure tours"] },
      { title: "On your trip", items: ["A safe India tour", "Practical travel tips from our travel experts while you are in India"] },
    ],
    enquiryAsks: ["Your dates and destinations", "Group size", "Any language or interest requirements (we will confirm availability)"],
    image: "red-fort-arcade",
  },
  {
    slug: "tour-escort",
    title: "Tour Escort",
    enquiryLabel: "Service: Tour escort",
    summary: "Travel support and escorted tours for individuals, groups and corporate travel.",
    goodFor: "Individuals, groups and corporate parties who want someone to look after the journey from start to finish.",
    canRequest: ["Individual travellers", "Groups", "Corporate travel"],
    intro: [
      "Discovery Taj's travel experts design and run tours for individuals, groups and corporate clients, and are established as a niche operator for North India and South India tour packages.",
      "Our commitment is a safe India tour, backed by practical travel tips from our experts for as long as you are in India.",
    ],
    points: [
      { title: "Who we escort", items: ["Individual travellers", "Groups", "Corporate travel"] },
      { title: "Transport", items: ["AC cars", "AC mini buses", "Large AC coaches"] },
      { title: "Network", items: ["Head office in Agra", "Associate offices in Khajuraho, Varanasi and Rajasthan", "A wide network of Indian tour operators and travel agents"] },
    ],
    enquiryAsks: ["Your dates and route", "Group size and type of group", "Any special requirements"],
    image: "humayun-hd",
  },
  {
    slug: "ground-handling",
    title: "Ground Handling in Agra",
    enquiryLabel: "Service: Ground handling",
    summary: "Ground handling in Agra for selected travel companies.",
    goodFor: "Travel companies that need a dependable partner on the ground in Agra.",
    canRequest: ["Ground handling in Agra", "Support for selected travel companies"],
    intro: [
      "Alongside our own tours, Discovery Taj provides ground handling services in Agra to a few selected Indian travel companies, several of which have won tourism awards.",
      "Our strength is our travel expert team and a wide network of Indian tour operators and travel agents committed to Indian tourism.",
    ],
    points: [{ title: "Based in", items: ["Head office in Agra", "Associate offices in Khajuraho, Varanasi and Rajasthan"] }],
    enquiryAsks: ["Your company and the services you need", "Dates and group size", "Any further details"],
    image: "taj-side",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
