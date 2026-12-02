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
    summary: "Your own chauffeur and the right vehicle for the whole journey, from a sedan for two to a coach for a delegation.",
    goodFor: "Couples, families and groups who want one comfortable vehicle for every mile, sized to the party.",
    canRequest: ["Executive sedan", "Premium SUV", "Tempo Traveller", "Luxury coach"],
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
      eyebrow: "Chauffeur-driven transport",
      subtitle: "Private air-conditioned sedans, luxury SUVs, Tempo Travellers, and coaches with experienced, English-speaking chauffeurs across India.",
      badges: [
        { icon: "shield", text: "Verified English-Speaking Chauffeurs" },
        { icon: "map", text: "All-India Tourist Permits & GPS Fleet" },
        { icon: "clock", text: "24/7 On-Trip Coordinator Support" },
      ],
      overview: [
        "Discovery Taj arranges reliable, door-to-door road transport for solo travellers, families, and private groups across India. Whether you need an airport transfer in Delhi, a same-day Taj Mahal excursion, or a multi-week Rajasthan circuit, every vehicle is maintained to strict safety standards and driven by a vetted, route-experienced chauffeur.",
      ],
      features: [
        { icon: "car", title: "Clean, Late-Model AC Fleet", text: "Inspected before every departure" },
        { icon: "wallet", title: "Transparent All-Inclusive Quotes", text: "Fuel, tolls, parking & permits itemized" },
        { icon: "route", title: "Flexible Sightseeing Stops", text: "Travel at your own pace" },
        { icon: "plane", title: "Punctual Doorstep Pickups", text: "Airports, railway stations & hotels" },
      ],
      optionsEyebrow: "Our fleet",
      optionsHeading: "Choose the vehicle that fits your party",
      optionsNote: "Photos are illustrative examples of each vehicle category; the exact model and year are confirmed in your quotation.",
      optionButton: "Select Vehicle",
      options: [
        {
          value: "Executive Sedan",
          title: "Executive Sedan",
          facts: [
            { label: "Models", value: "Toyota Etios, Maruti Dzire, Honda City" },
            { label: "Capacity", value: "3 Passengers • 2 Large Bags" },
          ],
          bestFor: "Couples, solo travellers, and city or airport transfers",
          image: "car-economy",
        },
        {
          value: "Premium SUV (Innova Crysta / Hycross)",
          title: "Premium SUV",
          facts: [
            { label: "Models", value: "Toyota Innova Crysta, Innova Hycross" },
            { label: "Capacity", value: "5–6 Passengers • 4 Large Bags" },
          ],
          bestFor: "Families and multi-day Golden Triangle or Rajasthan tours",
          image: "car-suv",
        },
        {
          value: "Tempo Traveller (9–14 Seater)",
          title: "Tempo Traveller",
          facts: [
            { label: "Models", value: "Force Urbania / Maharaja Tempo Traveller (AC)" },
            { label: "Capacity", value: "9–14 Passengers • 8–10 Bags" },
          ],
          bestFor: "Small groups and extended family journeys with extra legroom",
          image: "car-tempo",
        },
        {
          value: "Luxury Coach (20–45 Seater)",
          title: "Luxury Coach",
          facts: [
            { label: "Models", value: "Volvo / BharatBenz 27–45 Seater AC Coach" },
            { label: "Capacity", value: "20–45 Passengers • Full Luggage Hold" },
          ],
          bestFor: "Corporate delegations, wedding guests, and large tour groups",
          image: "car-coach",
        },
      ],
      popularHeading: "Popular rental services",
      popular: [
        { icon: "plane", title: "Airport & Railway Transfers", text: "Meet-and-greet pickup with flight tracking at Delhi, Jaipur, Agra, Udaipur, and Mumbai airports." },
        { icon: "route", title: "Multi-Day Private Circuits", text: "Dedicated car and driver for Golden Triangle (5–7 days), Rajasthan heritage tours, and North India itineraries." },
        { icon: "map", title: "Same-Day Intercity Trips", text: "Comfortable round-trip day excursions such as Delhi–Agra Taj Mahal, Delhi–Jaipur, and Jaipur–Pushkar." },
      ],
      includedHeading: "Every Quotation Includes",
      included: [
        { title: "Dedicated Chauffeur", text: "Uniformed, English-speaking driver familiar with highways and heritage sites." },
        { title: "All-Inclusive Fare Breakdown", text: "Clear upfront pricing covering vehicle rent, fuel, driver allowance, state permits, tolls, and parking—zero hidden charges." },
        { title: "24/7 On-Trip Assistance", text: "Direct coordinator support via WhatsApp and phone throughout your trip." },
        { title: "Customisable Itineraries", text: "Flexible routing and hotel pickups tailored to your schedule." },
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
    summary: "The right room in the right city, from budget stays to luxury hotels, chosen around your route.",
    goodFor: "Travellers who want every night matched to their itinerary and their comfort level.",
    canRequest: ["Luxury hotel", "5-star hotel", "4-star hotel", "3-star hotel", "Budget hotel"],
    intro: [
      "Tell us the city, your check-in and check-out dates, how many guests are travelling and the hotel category you prefer. We will reply with suitable options and a quotation.",
    ],
    points: [{ title: "Hotel categories you can request", items: ["Luxury hotel", "5-star hotel", "4-star hotel", "3-star hotel", "Budget hotel"] }],
    enquiryAsks: ["Check-in and check-out dates", "Adults and children", "Hotel category", "City where you need a hotel", "Any further details"],
    image: "city-palace-gate",
    detail: {
      eyebrow: "Stays across India",
      subtitle: "Hotels from budget to luxury in the cities on your route, chosen to match your dates, your comfort level and your itinerary.",
      badges: [
        { icon: "bed", text: "Budget to Luxury Categories" },
        { icon: "route", text: "Matched to Your Route & Dates" },
        { icon: "handshake", text: "Planned Together with Your Tour" },
      ],
      overview: [
        "Tell us the city, your check-in and check-out dates, how many guests are travelling and the hotel category you prefer. We reply with suitable options and a personal quotation.",
        "Because the same team plans your tour, your stays can be chosen around the places you will visit, so each day starts and ends smoothly.",
      ],
      features: [
        { icon: "star", title: "A Category for Every Traveller", text: "From budget hotels to luxury stays" },
        { icon: "map", title: "Right City, Right Area", text: "Stays chosen around your route" },
        { icon: "check", title: "Simple to Request", text: "Share dates and guests; we handle the options" },
        { icon: "handshake", title: "One Quote for It All", text: "Rooms, transport and tours quoted together" },
      ],
      optionsEyebrow: "Hotel categories",
      optionsHeading: "Choose the comfort level you want",
      optionsNote: "Exact hotels and room types are confirmed in your quotation.",
      optionButton: "Select Category",
      options: [
        { value: "Luxury hotel", title: "Luxury Hotel", facts: [{ label: "Level", value: "Our finest stays" }], bestFor: "Honeymoons, special occasions and travellers who want the best" },
        { value: "5-star hotel", title: "5-Star Hotel", facts: [{ label: "Level", value: "Full-service comfort" }], bestFor: "Travellers who want amenities and service throughout their stay" },
        { value: "4-star hotel", title: "4-Star Hotel", facts: [{ label: "Level", value: "Well-appointed, moderate" }], bestFor: "A comfortable stay at a balanced level" },
        { value: "3-star hotel", title: "3-Star Hotel", facts: [{ label: "Level", value: "Simple and comfortable" }], bestFor: "Sightseeing-focused trips where the room is a base" },
        { value: "Budget hotel", title: "Budget Hotel", facts: [{ label: "Level", value: "Clean and practical" }], bestFor: "Travellers who prefer to spend more on experiences" },
      ],
      popularHeading: "Popular ways to book",
      popular: [
        { icon: "bed", title: "City Stays", text: "One or two nights in Delhi, Agra or Jaipur around a day tour or a flight." },
        { icon: "route", title: "Golden Triangle Stays", text: "Matching hotels across Delhi, Agra and Jaipur for the classic circuit." },
        { icon: "compass", title: "Multi-City Itineraries", text: "Stays arranged city by city for longer Rajasthan and North India journeys." },
      ],
      includedHeading: "Every Quotation Includes",
      included: [
        { title: "Options Matched to You", text: "Hotels that fit your city, dates, guests and chosen category." },
        { title: "A Personal Reply", text: "A real person responds, not an automated list." },
        { title: "Clear Quotation", text: "Your stay set out plainly so you can compare and decide." },
        { title: "Joined-Up Planning", text: "Hotels can be arranged together with your tour and transport." },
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
    summary: "Travel experts who design your tour and bring the monuments to life, across North and South India.",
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
      eyebrow: "Expert local guides",
      subtitle: "Travel experts who design and accompany tours across North and South India, from a Taj heritage morning to a full Golden Triangle journey.",
      badges: [
        { icon: "compass", text: "Experts for North & South India" },
        { icon: "map", text: "Taj Heritage & Same-Day Tours" },
        { icon: "shield", text: "Practical Tips Throughout Your Trip" },
      ],
      overview: [
        "India is too large for one destination management company to cover alone. Discovery Taj has grown as a specialist operator for North India and South India tour packages, with travel experts who design tours for individuals, groups and corporate clients.",
        "Our specialities include Taj heritage tours, same-day Agra tours, Agra and Jaipur tours and Golden Triangle tours covering Delhi, Agra and Jaipur, as well as luxury tours and India by train or by road.",
      ],
      features: [
        { icon: "star", title: "Heritage in Context", text: "Monuments explained through their stories" },
        { icon: "users", title: "Designed Around You", text: "For individuals, groups and corporate clients" },
        { icon: "shield", title: "A Safe India Tour", text: "Our commitment on every journey" },
        { icon: "clock", title: "Your Pace, Your Length", text: "A focused morning or a multi-city journey" },
      ],
      optionsEyebrow: "Guided destinations",
      optionsHeading: "Choose where you would like a guide",
      optionButton: "Select Destination",
      options: [
        { value: "Taj Mahal & Agra", title: "Taj Mahal & Agra", facts: [{ label: "Highlights", value: "Taj Mahal, Agra Fort, Itimad-ud-Daulah, Fatehpur Sikri" }], bestFor: "First visits and same-day Agra tours", image: "taj-hd" },
        { value: "Delhi", title: "Delhi", facts: [{ label: "Highlights", value: "Red Fort, Humayun's Tomb, Qutub Minar, India Gate" }], bestFor: "Old and New Delhi in a single day", image: "red-fort-arcade" },
        { value: "Jaipur", title: "Jaipur", facts: [{ label: "Highlights", value: "Amber Fort, City Palace, Hawa Mahal, Jantar Mantar" }], bestFor: "Forts, palaces and bazaars of the Pink City", image: "amber-hd" },
        { value: "Golden Triangle", title: "Golden Triangle", facts: [{ label: "Highlights", value: "Delhi, Agra and Jaipur on one journey" }], bestFor: "A complete first introduction to India", image: "india-gate-hd" },
      ],
      popularHeading: "Popular guided tours",
      popular: [
        { icon: "star", title: "Taj Heritage Tours", text: "A guided visit to the Taj Mahal and the monuments of Agra, with the history behind each." },
        { icon: "clock", title: "Same-Day Agra Tours", text: "A focused day in Agra for travellers short on time." },
        { icon: "route", title: "Golden Triangle Tours", text: "Delhi, Agra and Jaipur with an expert alongside you throughout." },
      ],
      includedHeading: "Every Quotation Includes",
      included: [
        { title: "A Knowledgeable Expert", text: "A travel expert who knows the places and the stories." },
        { title: "A Tour Designed for You", text: "Planned around your dates, interests and group." },
        { title: "Practical Travel Tips", text: "Advice from our experts for as long as you are in India." },
        { title: "Clear Quotation", text: "A personal reply setting out what is covered." },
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
    summary: "Someone by your side from start to finish, for individuals, groups and corporate travel.",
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
      eyebrow: "Escorted journeys",
      subtitle: "Travel support and escorted tours for individuals, groups and corporate travel, with a safe India tour as our commitment.",
      badges: [
        { icon: "users", text: "Individuals, Groups & Corporate" },
        { icon: "car", text: "AC Cars, Mini Buses & Coaches" },
        { icon: "shield", text: "A Safe India Tour" },
      ],
      overview: [
        "Discovery Taj's travel experts design and run tours for individuals, groups and corporate clients, and are established as a niche operator for North India and South India tour packages.",
        "Our commitment is a safe India tour, backed by practical travel tips from our experts for as long as you are in India.",
      ],
      features: [
        { icon: "users", title: "For Every Kind of Party", text: "Solo travellers to large groups" },
        { icon: "car", title: "The Right Transport", text: "AC cars, mini buses and large coaches" },
        { icon: "handshake", title: "A Wide Network", text: "Indian tour operators and travel agents" },
        { icon: "map", title: "Rooted in Agra", text: "Head office in Agra, associate offices across North India" },
      ],
      optionsEyebrow: "Who we escort",
      optionsHeading: "Support shaped to your party",
      optionButton: "Select Traveller Type",
      options: [
        { value: "Individual traveller", title: "Individual Travellers", facts: [{ label: "Party", value: "Solo travellers and couples" }], bestFor: "First-time visitors who want company and confidence" },
        { value: "Family", title: "Families", facts: [{ label: "Party", value: "Parents, children and relatives" }], bestFor: "Travelling together with someone to look after the details" },
        { value: "Group", title: "Groups", facts: [{ label: "Party", value: "Friends, clubs and tour groups" }], bestFor: "Keeping a larger party moving smoothly and on time" },
        { value: "Corporate", title: "Corporate Travel", facts: [{ label: "Party", value: "Delegations and company trips" }], bestFor: "Business parties who need dependable organisation" },
      ],
      popularHeading: "Popular escorted journeys",
      popular: [
        { icon: "route", title: "Escorted Golden Triangle", text: "Delhi, Agra and Jaipur with an escort from start to finish." },
        { icon: "users", title: "Group Tours", text: "Friends, families and clubs travelling together with one point of contact." },
        { icon: "handshake", title: "Corporate Travel", text: "Organised travel for company parties and delegations." },
      ],
      includedHeading: "Every Quotation Includes",
      included: [
        { title: "A Trained Travel Expert", text: "Someone who knows the route and looks after the journey." },
        { title: "Suitable Transport", text: "AC cars, mini buses or large coaches to match your party." },
        { title: "Practical Travel Tips", text: "Advice from our experts for as long as you are in India." },
        { title: "Clear Quotation", text: "A personal reply setting out what is covered." },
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
    summary: "A dependable partner on the ground in Agra, trusted by selected Indian travel companies.",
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
      eyebrow: "For travel companies",
      subtitle: "Dependable ground handling in Agra for selected Indian travel companies, backed by our expert team and our wide network of operators.",
      badges: [
        { icon: "map", text: "Head Office in Agra" },
        { icon: "handshake", text: "Selected Indian Travel Companies" },
        { icon: "users", text: "Wide Network of Operators & Agents" },
      ],
      overview: [
        "Alongside our own tours, Discovery Taj provides ground handling services in Agra to a few selected Indian travel companies, several of which have won tourism awards.",
        "Our strength is our travel expert team and a wide network of Indian tour operators and travel agents, all committed to Indian tourism.",
      ],
      features: [
        { icon: "map", title: "Based in Agra", text: "Head office in the city of the Taj" },
        { icon: "handshake", title: "Selected Partners", text: "A few Indian travel companies, several award-winning" },
        { icon: "users", title: "Expert Team", text: "Travel experts who know the ground" },
        { icon: "compass", title: "Wide Network", text: "Indian tour operators and travel agents" },
      ],
      optionsEyebrow: "How we can help",
      optionsHeading: "Tell us what your guests need in Agra",
      optionsNote: "Scope is agreed with each partner company in the quotation.",
      optionButton: "Select Service",
      options: [
        { value: "Local arrangements in Agra", title: "Local Arrangements", facts: [{ label: "Where", value: "Agra" }], bestFor: "Companies who need on-the-ground coordination for their guests" },
        { value: "Transport coordination", title: "Transport", facts: [{ label: "Fleet", value: "AC cars, mini buses and coaches" }], bestFor: "Moving guests between hotels, monuments and stations" },
        { value: "Guides and sightseeing", title: "Guides & Sightseeing", facts: [{ label: "Focus", value: "Taj Mahal and Agra heritage" }], bestFor: "Guests who want expert-led visits to Agra's monuments" },
        { value: "Group handling", title: "Group Handling", facts: [{ label: "Party", value: "Groups of travellers" }], bestFor: "Larger parties that need smooth, organised handling" },
      ],
      popularHeading: "Typical requests",
      popular: [
        { icon: "map", title: "Agra Stopovers", text: "Guests passing through Agra on a longer India itinerary." },
        { icon: "users", title: "Group Arrivals", text: "Organised handling for parties arriving together." },
        { icon: "handshake", title: "Ongoing Partnerships", text: "A dependable local partner for companies who send guests to Agra." },
      ],
      includedHeading: "Every Quotation Includes",
      included: [
        { title: "A Dedicated Contact", text: "One team in Agra for your company to work with." },
        { title: "Experienced Experts", text: "Travel experts and a wide network of operators." },
        { title: "Services as Agreed", text: "Scope set out clearly for your guests and dates." },
        { title: "Clear Quotation", text: "A personal reply setting out what is covered." },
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
