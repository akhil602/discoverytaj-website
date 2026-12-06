import type { ItineraryStop, Tour } from "./types";

/**
 * Rajasthan circuits supplied by the client (names, nights and routes as given). Quote-only: no price, rating or review.
 * Each itinerary day names its place in the title or stops, so the timeline picks that place's photograph automatically
 * (see DAY_PHOTOS in ItineraryTimeline). Destination and style filters are derived by withTaxonomy, not set here.
 */
const day = (n: number, title: string, summary: string, stops: string[], stay?: string): ItineraryStop => ({
  label: `Day ${n}`,
  title,
  summary,
  stops,
  ...(stay ? { stay } : {}),
});

const QUOTE_NOTE = "No price is published for this tour. Send an enquiry with your dates, group size and hotel level to receive a quotation.";
const TAJ_CLOSED = "The Taj Mahal is closed on Fridays; days are re-ordered around this.";

function circuit(
  t: Pick<Tour, "slug" | "title" | "route" | "days" | "durationLabel" | "summary" | "description" | "highlights" | "image" | "gallery" | "itinerary"> & {
    places: string[];
    nights: number;
    taj?: boolean;
  },
): Tour {
  const { nights, taj, ...rest } = t;
  return {
    destinations: [],
    category: "rajasthan",
    styles: [],
    interests: ["history", "architecture", "culture", "photography"],
    tags: ["Rajasthan", "Forts & palaces"],
    included: [
      "Private air-conditioned vehicle with driver",
      "Licensed, English-speaking local guide",
      `${nights} nights' accommodation as listed in the itinerary`,
      "Bottled water on board",
      "All parking, tolls and fuel",
    ],
    excluded: ["Monument entry tickets (itemised in your quote)", "International and domestic flights", "Personal expenses and tips", "Travel insurance"],
    important: [QUOTE_NOTE, ...(taj ? [TAJ_CLOSED] : []), "Carry a photo ID for monument entry. Dress modestly for temples and mosques."],
    ...rest,
  };
}

export const rajasthanTours: Tour[] = [
  circuit({
    slug: "colorful-rajasthan-10-days",
    title: "Colorful Rajasthan Tour",
    route: "Delhi · Agra · Jaipur · Jodhpur · Udaipur · Pushkar · Delhi",
    places: ["Delhi", "Agra", "Jaipur", "Jodhpur", "Udaipur", "Pushkar"],
    days: 10,
    nights: 9,
    taj: true,
    durationLabel: "10 days / 9 nights",
    summary: "Ten days through Delhi, Agra, Jaipur, Jodhpur, Udaipur and Pushkar, and back to Delhi.",
    description:
      "Rajasthan at its most colourful. Begin in Delhi, see the Taj Mahal in Agra, then travel west through the pink bazaars and forts of Jaipur, the blue-washed old city beneath Jodhpur's Mehrangarh, the lake palaces of Udaipur and the sacred lake at Pushkar before returning to Delhi.",
    highlights: ["Taj Mahal and Agra Fort", "Amber Fort and Jaipur's City Palace", "Mehrangarh Fort in Jodhpur", "Boat ride on Lake Pichola in Udaipur", "Pushkar Lake and its ghats"],
    image: "jaipur-bazaar",
    gallery: ["jaipur-bazaar", "taj-hd", "amber-hd", "jodhpur", "udaipur", "pushkar", "hawa-mahal-hd", "ranakpur"],
    itinerary: [
      day(1, "Arrive in Delhi", "Meet at the airport and transfer to your hotel. An easy evening to rest.", ["Airport meet-and-greet", "Delhi hotel"], "Delhi"),
      day(2, "Delhi to Agra", "Drive to Agra. Visit Agra Fort in the afternoon and watch the Taj Mahal at sunset from Mehtab Bagh.", ["Agra Fort", "Mehtab Bagh", "Taj Mahal"], "Agra"),
      day(3, "Agra to Jaipur", "See the Taj Mahal at opening, then drive to Jaipur by way of the abandoned Mughal city of Fatehpur Sikri.", ["Taj Mahal", "Fatehpur Sikri", "Jaipur"], "Jaipur"),
      day(4, "Jaipur", "Amber Fort in the morning, then the City Palace, Jantar Mantar and Hawa Mahal, and an evening in the bazaars.", ["Amber Fort", "City Palace", "Jantar Mantar", "Hawa Mahal"], "Jaipur"),
      day(5, "Jaipur to Jodhpur", "A long day's drive west to Jodhpur, the blue city. Evening at leisure in the old town.", ["Jodhpur old city"], "Jodhpur"),
      day(6, "Jodhpur to Udaipur", "Visit Mehrangarh Fort, then drive to Udaipur, stopping at the marble Jain temples of Ranakpur on the way.", ["Mehrangarh Fort", "Ranakpur Jain temples", "Udaipur"], "Udaipur"),
      day(7, "Udaipur", "The City Palace, the Jagdish Temple and a sunset boat ride on Lake Pichola.", ["City Palace", "Jagdish Temple", "Lake Pichola boat ride"], "Udaipur"),
      day(8, "Udaipur to Pushkar", "Drive to Pushkar. Walk the ghats of the sacred lake and the Brahma Temple.", ["Pushkar Lake", "Brahma Temple", "Pushkar bazaar"], "Pushkar"),
      day(9, "Pushkar to Delhi", "A morning at the lake, then the long drive back to Delhi.", ["Pushkar Lake", "Delhi"], "Delhi"),
      day(10, "Departure", "Transfer to the airport for your onward flight.", ["Airport transfer"]),
    ],
  }),
  circuit({
    slug: "classical-forts-and-palaces-8-days",
    title: "Classical Forts and Palaces Tour",
    route: "Delhi · Agra · Jaipur · Udaipur",
    places: ["Delhi", "Agra", "Jaipur", "Udaipur"],
    days: 8,
    nights: 7,
    taj: true,
    durationLabel: "8 days / 7 nights",
    summary: "Eight days of imperial Delhi, the Taj Mahal, Jaipur's hill forts and the lake palaces of Udaipur.",
    description:
      "The classic route, taken slowly. Two nights in Delhi, one in Agra, two in Jaipur and two in Udaipur, with the great forts and palaces of each: the Red Fort, Agra Fort, Amber Fort and the City Palace above Lake Pichola.",
    highlights: ["Red Fort and Humayun's Tomb in Delhi", "Taj Mahal and Agra Fort", "Amber Fort in Jaipur", "City Palace on Lake Pichola, Udaipur"],
    image: "amber-hd",
    gallery: ["amber-hd", "red-fort-arcade", "taj-hd", "agra-fort-gate", "city-palace-gate", "udaipur", "hawa-mahal-hd", "chittorgarh"],
    itinerary: [
      day(1, "Arrive in Delhi", "Airport meet-and-greet and transfer to your hotel.", ["Airport meet-and-greet", "Delhi hotel"], "Delhi"),
      day(2, "Delhi", "Old and New Delhi: the Red Fort, Jama Masjid, Humayun's Tomb, Qutub Minar and India Gate.", ["Red Fort", "Humayun's Tomb", "Qutub Minar", "India Gate"], "Delhi"),
      day(3, "Delhi to Agra", "Drive to Agra. Agra Fort in the afternoon and the Taj Mahal at sunset from Mehtab Bagh.", ["Agra Fort", "Mehtab Bagh", "Taj Mahal"], "Agra"),
      day(4, "Agra to Jaipur", "The Taj Mahal at opening, then on to Jaipur via Fatehpur Sikri.", ["Taj Mahal", "Fatehpur Sikri", "Jaipur"], "Jaipur"),
      day(5, "Jaipur", "Amber Fort, the City Palace, Jantar Mantar and the Hawa Mahal.", ["Amber Fort", "City Palace", "Jantar Mantar", "Hawa Mahal"], "Jaipur"),
      day(6, "Jaipur to Udaipur", "The long drive south to Udaipur. A quiet evening by the lake.", ["Udaipur", "Lake Pichola"], "Udaipur"),
      day(7, "Udaipur", "The City Palace, Jagdish Temple and a sunset boat ride on Lake Pichola.", ["City Palace", "Jagdish Temple", "Lake Pichola boat ride"], "Udaipur"),
      day(8, "Departure", "Transfer to Udaipur airport for your onward flight.", ["Airport transfer"]),
    ],
  }),
  circuit({
    slug: "royal-rajasthan-7-days",
    title: "Royal Rajasthan Tour",
    route: "Jaipur · Jodhpur · Jaisalmer · Udaipur",
    places: ["Jaipur", "Jodhpur", "Jaisalmer", "Udaipur"],
    days: 7,
    nights: 6,
    durationLabel: "7 days / 6 nights",
    summary: "Seven days through Jaipur, Jodhpur, Jaisalmer and Udaipur: the great royal cities of Rajasthan.",
    description:
      "Four royal cities in a week. The pink city of Jaipur, the blue city of Jodhpur beneath its fort, golden Jaisalmer in the Thar Desert and the lake palaces of Udaipur. Starts and ends in Rajasthan, so it suits travellers who have already seen Delhi and Agra.",
    highlights: ["Amber Fort and City Palace, Jaipur", "Mehrangarh Fort, Jodhpur", "Jaisalmer Fort and the Thar Desert", "Lake Pichola, Udaipur"],
    image: "jaisalmer",
    gallery: ["jaisalmer", "jodhpur", "amber-hd", "udaipur", "city-palace-gate", "hawa-mahal-hd", "ranakpur"],
    itinerary: [
      day(1, "Arrive in Jaipur", "Meet at the airport or station and transfer to your hotel. Evening in the Pink City.", ["Jaipur hotel"], "Jaipur"),
      day(2, "Jaipur", "Amber Fort, the City Palace, Jantar Mantar and the Hawa Mahal.", ["Amber Fort", "City Palace", "Jantar Mantar", "Hawa Mahal"], "Jaipur"),
      day(3, "Jaipur to Jodhpur", "Drive to Jodhpur. Visit Mehrangarh Fort and wander the blue old city.", ["Mehrangarh Fort", "Jodhpur old city"], "Jodhpur"),
      day(4, "Jodhpur to Jaisalmer", "Drive west into the Thar Desert to Jaisalmer. Sunset over the golden fort.", ["Jaisalmer Fort"], "Jaisalmer"),
      day(5, "Jaisalmer", "The living fort, the painted havelis and the Gadisar Lake, then dunes at sunset.", ["Jaisalmer Fort", "Patwon Ki Haveli", "Gadisar Lake", "Sam sand dunes"], "Jaisalmer"),
      day(6, "Jaisalmer to Udaipur", "A long day's drive east to Udaipur, stopping at Ranakpur's Jain temples on the way.", ["Ranakpur Jain temples", "Udaipur"], "Udaipur"),
      day(7, "Udaipur and departure", "A morning at the City Palace, then transfer to the airport for your onward flight.", ["City Palace", "Airport transfer"]),
    ],
  }),
  circuit({
    slug: "grand-rajasthan-9-days",
    title: "Grand Rajasthan Tour",
    route: "Jaipur · Pushkar · Jodhpur · Osian · Jaisalmer · Udaipur",
    places: ["Jaipur", "Pushkar", "Jodhpur", "Osian", "Jaisalmer", "Udaipur"],
    days: 9,
    nights: 8,
    durationLabel: "9 days / 8 nights",
    summary: "Nine days from Jaipur to Udaipur through Pushkar, Jodhpur, the desert village of Osian and Jaisalmer.",
    description:
      "Rajasthan from east to west and back. Jaipur's palaces, the sacred lake at Pushkar, Jodhpur's blue city, a night at Osian on the edge of the dunes, golden Jaisalmer and the lake city of Udaipur.",
    highlights: ["Amber Fort, Jaipur", "Pushkar Lake", "Mehrangarh Fort, Jodhpur", "Osian's temples and dunes", "Jaisalmer Fort", "Lake Pichola, Udaipur"],
    image: "jodhpur",
    gallery: ["jodhpur", "jaisalmer", "pushkar", "udaipur", "amber-hd", "city-palace-gate", "ranakpur", "hawa-mahal-hd"],
    itinerary: [
      day(1, "Arrive in Jaipur", "Meet at the airport or station and transfer to your hotel.", ["Jaipur hotel"], "Jaipur"),
      day(2, "Jaipur", "Amber Fort, the City Palace, Jantar Mantar and the Hawa Mahal.", ["Amber Fort", "City Palace", "Jantar Mantar", "Hawa Mahal"], "Jaipur"),
      day(3, "Jaipur to Pushkar", "Drive to Pushkar. Walk the ghats of the sacred lake and visit the Brahma Temple.", ["Pushkar Lake", "Brahma Temple"], "Pushkar"),
      day(4, "Pushkar to Jodhpur", "Drive to Jodhpur. Visit Mehrangarh Fort and the old blue city.", ["Mehrangarh Fort", "Jodhpur old city"], "Jodhpur"),
      day(5, "Jodhpur to Osian", "A short drive to Osian, a desert village of 8th-century temples. Camel ride across the dunes at sunset.", ["Osian temples", "Camel ride on the dunes"], "Osian"),
      day(6, "Osian to Jaisalmer", "Drive on to Jaisalmer. Visit the fort and the painted havelis.", ["Jaisalmer Fort", "Patwon Ki Haveli"], "Jaisalmer"),
      day(7, "Jaisalmer to Udaipur", "A long day's drive to Udaipur, with a stop at the Jain temples of Ranakpur.", ["Ranakpur Jain temples", "Udaipur"], "Udaipur"),
      day(8, "Udaipur", "The City Palace, Jagdish Temple and a sunset boat ride on Lake Pichola.", ["City Palace", "Jagdish Temple", "Lake Pichola boat ride"], "Udaipur"),
      day(9, "Departure", "Transfer to Udaipur airport for your onward flight.", ["Airport transfer"]),
    ],
  }),
  circuit({
    slug: "jodhpur-jaisalmer-5-days",
    title: "Jodhpur to Jaisalmer Desert Tour",
    route: "Jodhpur · Jaisalmer · Sam Dunes",
    places: ["Jodhpur", "Jaisalmer", "Sam Sand Dunes"],
    days: 5,
    nights: 4,
    durationLabel: "5 days / 4 nights",
    summary: "Five days: two nights in Jodhpur, one in Jaisalmer and one in a desert camp at the Sam dunes.",
    description:
      "A short journey into the Thar Desert. Two nights in Jodhpur under Mehrangarh Fort, a night in golden Jaisalmer and a night in a camp among the Sam sand dunes, with a camel ride and folk music after dark.",
    highlights: ["Mehrangarh Fort, Jodhpur", "Jaisalmer Fort and havelis", "Camel ride at the Sam dunes", "A night in a desert camp"],
    image: "jaisalmer",
    gallery: ["jaisalmer", "jodhpur", "bikaner", "mandawa"],
    itinerary: [
      day(1, "Arrive in Jodhpur", "Meet at the airport or station and transfer to your hotel. Evening in the old city.", ["Jodhpur old city"], "Jodhpur"),
      day(2, "Jodhpur", "Mehrangarh Fort, Jaswant Thada and the spice and clock-tower markets.", ["Mehrangarh Fort", "Jaswant Thada", "Sardar Market"], "Jodhpur"),
      day(3, "Jodhpur to Jaisalmer", "Drive across the desert to Jaisalmer. Visit the fort and the painted havelis.", ["Jaisalmer Fort", "Patwon Ki Haveli", "Gadisar Lake"], "Jaisalmer"),
      day(4, "Jaisalmer to the Sam dunes", "Drive to the Sam sand dunes. Camel ride at sunset, then folk music and dinner at the camp.", ["Sam sand dunes", "Camel ride", "Desert camp"], "a desert camp at the Sam dunes"),
      day(5, "Departure", "Sunrise over the dunes, then transfer to Jaisalmer for your onward journey.", ["Sam sand dunes", "Transfer"]),
    ],
  }),
];
