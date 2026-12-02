import type { ImageKey } from "@/config/images";

/** Icon names the service pages know how to draw. Kept as plain strings so this file stays serialisable. */
export type IconKey = "shield" | "map" | "clock" | "users" | "bed" | "car" | "star" | "route" | "plane" | "handshake" | "wallet" | "compass" | "calendar" | "check";

export interface ServiceOption {
  /** Exact text sent with the enquiry and shown in the form's select. */
  value: string;
  title: string;
  /** Short labelled lines, for example Models and Capacity. */
  facts?: { label: string; value: string }[];
  bestFor?: string;
  /** One-line description, used instead of facts and bestFor when a service lists simple categories. */
  description?: string;
  image?: ImageKey;
}

export interface ServiceDetail {
  eyebrow: string;
  /** Page H1 when it differs from the service name. */
  headline?: string;
  subtitle?: string;
  badges: { icon: IconKey; text: string }[];
  overview: string[];
  featuresHeading?: string;
  features: { icon: IconKey; title: string; text: string }[];
  optionsEyebrow: string;
  optionsHeading: string;
  optionsNote?: string;
  optionButton: string;
  options: ServiceOption[];
  popularHeading: string;
  popular: { icon: IconKey; title: string; text: string }[];
  includedHeading: string;
  included: { title: string; text?: string }[];
  steps: string[];
  form: {
    subtext: string;
    /** Which enquiry field carries the chosen option. */
    optionKey: "carType" | "hotelCategory" | "option";
    caption: string;
  };
}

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
  detail: ServiceDetail;
}

const STEPS_STANDARD = ["Share Your Route & Dates", "Receive a Personal Quote", "Confirm & Travel"];

/**
 * Services offered by Discovery Taj. The car rental page copy was supplied by the client; the other pages are built from
 * what discoverytaj.com publishes about each service. Prices are never published, so every service is quote-based.
 */
export const services: Service[] = [
  {
    slug: "car-rental",
    title: "Car Rental in India",
    enquiryLabel: "Service: Car rental",
    summary: "North India at your own pace: economy cars to coaches, with local drivers who know the roads.",
    goodFor: "Couples, families and groups who want one comfortable vehicle for every mile, sized to the party.",
    canRequest: ["Economy Cars", "Luxury Cars", "SUV / MUV", "Tempo Traveller", "AC Mini Buses and Coaches"],
    intro: [
      "Discovery Taj arranges road transport for individual travellers, families and groups. Tell us your start date, the number of days you need a vehicle and the city, and we will respond with a quotation.",
    ],
    points: [
      { title: "Vehicle types you can request", items: ["Economy cars", "Luxury cars", "SUV / MUV cars", "Tempo Traveller", "Coaches"] },
      { title: "Fleet", items: ["AC cars", "AC mini buses", "Large AC coaches"] },
    ],
    enquiryAsks: ["Tour start date", "Number of days you need the car", "Adults and children", "Car type", "City where you need the car", "Any further details"],
    image: "car-suv",
    detail: {
      eyebrow: "Car Rentals",
      headline: "Hit the road. Meet the real India.",
      subtitle: "With Discovery Taj, you choose the vehicle and we handle the rest.",
      badges: [],
      overview: [
        "North India is best discovered at your own pace. Expressways lead to the Taj at sunrise, highways run past the forts and palaces of Rajasthan, and small roads end at roadside chai stops and village markets. A road trip adds the stops no train or flight can offer.",
      ],
      features: [],
      optionsEyebrow: "Our fleet",
      optionsHeading: "Choose Your Ride",
      optionsNote: "Photos are illustrative examples of each vehicle category; the exact model and year are confirmed in your quotation.",
      optionButton: "Select Vehicle",
      options: [
        { value: "Economy Cars", title: "Economy Cars", description: "Smart and budget-friendly for solo travellers and couples", image: "car-economy" },
        { value: "Luxury Cars", title: "Luxury Cars", description: "Arrive in style for special trips", image: "car-luxury" },
        { value: "SUV / MUV", title: "SUV / MUV", description: "Space and comfort for families", image: "car-suv" },
        { value: "Tempo Traveller", title: "Tempo Traveller", description: "Ideal for friends and small groups", image: "car-tempo" },
        { value: "AC Mini Buses and Coaches", title: "AC Mini Buses and Coaches", description: "Made for large groups and events", image: "car-coach" },
      ],
      popularHeading: "",
      popular: [],
      includedHeading: "Why Ride with Us",
      included: [
        { title: "Local drivers who know the roads, the shortcuts and the best places to stop" },
        { title: "Clean, comfortable AC vehicles" },
        { title: "Flexible plans: airport transfers, same-day tours, Golden Triangle, Rajasthan and beyond" },
        { title: "Clear quotations with no hidden surprises" },
      ],      steps: ["Share Your Route & Dates", "Receive Custom Quote Within 2 Hours", "Confirm & Meet Your Chauffeur"],
      form: {
        subtext: "No fixed prices are published for this serviceâ€”every request is answered with a personalised, itemized quotation.",
        optionKey: "carType",
        caption: "We reply with a detailed vehicle and fare breakdown within 2 hours.",
      },
    },
  },
  {
    slug: "hotel-booking",
    title: "Hotel Booking",
    enquiryLabel: "Service: Hotel booking",
    summary: "Stay where India welcomes you, from budget hotels to palace and heritage stays.",
    goodFor: "Travellers who want every night matched to their itinerary and their comfort level.",
    canRequest: ["Luxury and heritage hotels", "5-star and 4-star hotels", "3-star hotels", "Budget hotels"],
    intro: [
      "Tell us the city, your check-in and check-out dates, how many guests are travelling and the hotel category you prefer. We will reply with suitable options and a quotation.",
    ],
    points: [{ title: "Hotel categories you can request", items: ["Luxury hotel", "5-star hotel", "4-star hotel", "3-star hotel", "Budget hotel"] }],
    enquiryAsks: ["Check-in and check-out dates", "Adults and children", "Hotel category", "City where you need a hotel", "Any further details"],
    image: "city-palace-gate",
    detail: {
      eyebrow: "Hotel Bookings",
      headline: "Stay where India welcomes you.",
      subtitle: "Tell us your city, dates, guests and budget, and we'll send you suitable options and a quote.",
      badges: [],
      overview: [
        "Be greeted with marigold garlands, a warm \"Namaste\" and a cup of masala chai. In Agra and Jaipur, you can sleep in havelis and palace hotels with courtyards, carved arches and views of the Taj or the Pink City.",
      ],
      features: [],
      optionsEyebrow: "Hotel categories",
      optionsHeading: "Stay Your Way",
      optionButton: "Select Category",
      options: [
        { value: "Luxury and heritage hotels", title: "Luxury and heritage hotels" },
        { value: "5-star and 4-star hotels", title: "5-star and 4-star hotels" },
        { value: "3-star hotels", title: "3-star hotels" },
        { value: "Budget hotels", title: "Budget hotels" },
      ],
      popularHeading: "Heritage Stays",
      popular: [
        { icon: "map", title: "Agra", text: "Hotels with Taj Mahal views, Mughal-style courtyards and rooftop dining." },
        { icon: "star", title: "Jaipur", text: "Restored havelis and palace hotels with Rajputana charm." },
      ],
      includedHeading: "Why Book with Us",
      included: [
        { title: "Hand-picked hotels" },
        { title: "Warm Indian hospitality" },
        { title: "Options for every budget" },
        { title: "Quick, clear quotations" },
      ],      steps: ["Share City, Dates & Guests", "Receive Options & a Quote", "Confirm Your Stay"],
      form: {
        subtext: "No fixed prices are published for this serviceâ€”every request is answered with a personalised quotation.",
        optionKey: "hotelCategory",
        caption: "A real person replies with suitable hotel options and a quotation.",
      },
    },
  },
  {
    slug: "tour-guide",
    title: "Tour Guide",
    enquiryLabel: "Service: Tour guide",
    summary: "Licensed, multilingual storytellers who turn every monument into a memory.",
    goodFor: "First-time visitors who want a knowledgeable expert to turn monuments into stories.",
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
    detail: {
      eyebrow: "Tour Guide",
      headline: "Expert Tour Guides across North India",
      subtitle: "Licensed, multilingual and passionate storytellers who turn every monument into a memory.",
      badges: [],
      overview: [
        "India is too vast and too layered to understand from a guidebook. A great guide is the difference between seeing the Taj Mahal and understanding why it was built, who laid its stones and what to look for when the morning light touches the marble. At Discovery Taj, our guides are the heart of every journey.",
        "Based in Agra with associate offices in Khajuraho, Varanasi and Rajasthan, we place knowledgeable local experts at every major stop of your trip.",
      ],
      features: [],
      optionsEyebrow: "",
      optionsHeading: "",
      optionButton: "",
      options: [],
      popularHeading: "",
      popular: [],
      includedHeading: "What Our Guides Bring to Your Journey",
      included: [
        { title: "Licensed and trained", text: "government-approved guides with deep knowledge of history, architecture, art and culture." },
        { title: "Multilingual", text: "English and other international languages on request." },
        { title: "Storytellers, not lecturers", text: "the legends, the Mughal and Rajput history, and the everyday life behind each place." },
        { title: "Time-smart", text: "they know the best hours, the quietest routes and the shortcuts through queues, so you see more with less stress." },
        { title: "Photography-friendly", text: "they know the best vantage points and will happily help you capture the moment." },
        { title: "Your safety and comfort first", text: "local travel tips, shopping and food advice, and help with anything you need on the ground." },
      ],      steps: STEPS_STANDARD,
      form: {
        subtext: "No fixed prices are published for this serviceâ€”every request is answered with a personalised quotation.",
        optionKey: "option",
        caption: "A travel expert replies personally with a quotation.",
      },
    },
  },
  {
    slug: "tour-escort",
    title: "Tour Escort",
    enquiryLabel: "Service: Tour escort",
    summary: "One expert beside you, from arrival to departure.",
    goodFor: "Individuals, groups and corporate parties who want the whole journey looked after.",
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
    detail: {
      eyebrow: "Tour Escort",
      headline: "One expert beside you, from arrival to departure.",
      badges: [],
      overview: [
        "A tour escort is more than a guide. Ours manages the details, such as timings, transfers, hotels and tickets, so your group spends its time enjoying India and not sorting out problems.",
        "A good escort also keeps your trip efficient. They plan smart routes, avoid queues and delays, and handle bookings on the ground, which saves you time and money.",
      ],
      features: [],
      optionsEyebrow: "",
      optionsHeading: "",
      optionButton: "",
      options: [],
      popularHeading: "",
      popular: [],
      includedHeading: "What Your Escort Handles",
      included: [
        { title: "Airport and hotel meet-and-greet" },
        { title: "Smooth transfers and timings" },
        { title: "Check-ins and entry tickets" },
        { title: "Local tips on food, shopping and safety" },
        { title: "Quick fixes if plans change" },
      ],      steps: STEPS_STANDARD,
      form: {
        subtext: "No fixed prices are published for this serviceâ€”every request is answered with a personalised quotation.",
        optionKey: "option",
        caption: "A real person replies personally with a quotation.",
      },
    },
  },
  {
    slug: "ground-handling",
    title: "Ground Handling in Agra",
    enquiryLabel: "Service: Ground handling",
    summary: "Seamless on-ground execution in Agra for India's leading travel companies.",
    goodFor: "Travel companies that need their guests looked after in Agra.",
    canRequest: ["Ground handling in Agra", "Support for selected travel companies"],
    intro: [
      "Alongside our own tours, Discovery Taj provides ground handling services in Agra to a few selected Indian travel companies, several of which have won tourism awards.",
      "Our strength is our travel expert team and a wide network of Indian tour operators and travel agents committed to Indian tourism.",
    ],
    points: [{ title: "Based in", items: ["Head office in Agra", "Associate offices in Khajuraho, Varanasi and Rajasthan"] }],
    enquiryAsks: ["Your company and the services you need", "Dates and group size", "Any further details"],
    image: "taj-side",
    detail: {
      eyebrow: "Ground Handling in Agra",
      headline: "Seamless on-ground execution for India's leading travel companies.",
      badges: [],
      overview: [
        "Discovery Taj partners with a select group of Indian travel companies, several of them award-winning, to deliver refined ground services in Agra. We act as a trusted extension of your team, so your clients receive the same standard of care you promise them.",
        "From arrival to departure, every detail is managed with discretion, precision and warmth.",
      ],
      features: [],
      optionsEyebrow: "",
      optionsHeading: "",
      optionButton: "",
      options: [],
      popularHeading: "",
      popular: [],
      includedHeading: "The Discovery Taj Standard",
      included: [
        { title: "Reliability", text: "punctual, consistent and accountable." },
        { title: "Discretion", text: "professional service that respects your brand and your clients." },
        { title: "Local authority", text: "our head office is in Agra, with associate offices in Khajuraho, Varanasi and Rajasthan." },
        { title: "Network strength", text: "longstanding partnerships across India's tourism industry." },
      ],      steps: ["Tell Us Your Guests & Dates", "Receive a Personal Quote", "Confirm & We Handle Agra"],
      form: {
        subtext: "No fixed prices are published for this serviceâ€”every request is answered with a personalised quotation.",
        optionKey: "option",
        caption: "A real person replies personally with a quotation.",
      },
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
