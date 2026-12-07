import type { ItineraryStop, Tour } from "./types";

/**
 * Rajasthan circuits supplied by the client (names, nights and routes as given). Quote-only: no price, rating or review.
 * Day plans describe the sights and the shape of each day, never fixed clock times, prices or named hotels, so they stay
 * true when the operator adjusts timings. Drive times are approximate. Each day names its place in the title or stops, so
 * the timeline picks that place's photograph automatically (see DAY_PHOTOS in ItineraryTimeline). Destination and style
 * filters are derived by withTaxonomy, not set here.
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

/** Day plans shared by the circuits, so a city is described once and stays consistent. */
const delhiArrival = (n: number) =>
  day(n, "Arrive in Delhi", "Your representative meets you at the airport and takes you to your hotel. Rest after the journey, and use the evening to settle in or take a short walk nearby. Your guide or driver will confirm the plan for the days ahead.", ["Airport meet-and-greet", "Hotel check-in"], "Delhi");

const delhiSights = (n: number) =>
  day(n, "Old and New Delhi", "Start in Old Delhi at the Red Fort, built by Shah Jahan in the 17th century, then visit the Jama Masjid and ride a cycle-rickshaw through the lanes of Chandni Chowk. After lunch, see Humayun's Tomb, the garden tomb that inspired the Taj Mahal, drive past the grand avenues of Lutyens' Delhi and India Gate, and finish at the 73-metre Qutub Minar.", ["Red Fort", "Jama Masjid", "Chandni Chowk", "Humayun's Tomb", "India Gate", "Qutub Minar"], "Delhi");

const agraArrival = (n: number, from = "Delhi") =>
  day(n, `${from} to Agra`, `Drive to Agra, about four hours, with a break on the way. In the afternoon, visit Agra Fort, the red sandstone fortress of Akbar and Shah Jahan, where you look across the river to the Taj Mahal. As the day cools, see the Taj Mahal at sunset from Mehtab Bagh, the garden on the far bank of the Yamuna.`, ["Agra Fort", "Mehtab Bagh", "Taj Mahal view"], "Agra");

const jaipurDay = (n: number) =>
  day(n, "Jaipur: forts and palaces", "Begin at Amber Fort, the hilltop palace of the Kachwaha rulers, and walk through its courts, mirrored halls and gateways. Return to the Pink City for the City Palace, still home to the royal family, the stone observatory of Jantar Mantar and the honeycombed facade of the Hawa Mahal. End with an hour in the bazaars, known for block-printed textiles, jewellery and leather shoes.", ["Amber Fort", "City Palace", "Jantar Mantar", "Hawa Mahal", "Johari Bazaar"], "Jaipur");

const udaipurDay = (n: number) =>
  day(n, "Udaipur: City Palace and Lake Pichola", "Visit the City Palace, a cluster of courtyards, balconies and mirrored rooms built over four centuries above Lake Pichola. Then see the Jagdish Temple, still in daily use, and the Saheliyon ki Bari gardens. As the sun sets, take a boat on Lake Pichola, with the palaces and ghats lit up around you.", ["City Palace", "Jagdish Temple", "Saheliyon ki Bari", "Lake Pichola boat ride"], "Udaipur");

const jodhpurFort = (n: number, stay?: string) =>
  day(n, "Jodhpur: Mehrangarh Fort", "Spend the morning at Mehrangarh, the fort that rises 125 metres above the city, with its carved palaces, museum and ramparts that look out over the blue-washed houses of the old town. Visit Jaswant Thada, the white marble memorial nearby, then wander the Sardar Market around the clock tower, where spice, textile and handicraft stalls fill the lanes.", ["Mehrangarh Fort", "Jaswant Thada", "Clock Tower and Sardar Market"], stay);

const jaisalmerFort = (n: number, stay?: string) =>
  day(n, "Jaisalmer: the golden fort", "Walk through the gates of Jaisalmer Fort, a living fortress where families still live and work among the lanes and Jain temples. Visit the carved sandstone havelis, including Patwon Ki Haveli, and see Gadisar Lake, the old city's reservoir. In the late afternoon, ride out to the dunes for the sunset and the colours of the Thar Desert.", ["Jaisalmer Fort", "Patwon Ki Haveli", "Gadisar Lake", "Sam sand dunes"], stay);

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
      delhiArrival(1),
      agraArrival(2),
      day(3, "Taj Mahal, Fatehpur Sikri and on to Jaipur", "Visit the Taj Mahal soon after it opens, when the white marble is at its softest, and hear the story of Shah Jahan and Mumtaz Mahal. Then drive to Jaipur, about five hours, stopping at Fatehpur Sikri, Akbar's red sandstone capital, abandoned after fourteen years. The Taj is closed on Fridays, so on that day the visit is moved to the previous day.", ["Taj Mahal", "Fatehpur Sikri", "Buland Darwaza"], "Jaipur"),
      jaipurDay(4),
      day(5, "Jaipur to Jodhpur", "Drive west to Jodhpur, about six hours, across the changing landscape of the Aravalli foothills and the edge of the Thar. Arrive in time to walk the old city at dusk, among the blue houses beneath the lit walls of Mehrangarh. A quiet evening after a long drive.", ["Jodhpur old city", "Brahmpuri blue houses"], "Jodhpur"),
      day(6, "Mehrangarh and the road to Udaipur", "Visit Mehrangarh Fort in the morning, with its carved palaces, museum and views over the blue city. Then drive to Udaipur, about five hours, stopping at Ranakpur to see the 15th-century Jain temple, built of white marble with 1,444 carved pillars, no two alike.", ["Mehrangarh Fort", "Ranakpur Jain temple", "Udaipur"], "Udaipur"),
      udaipurDay(7),
      day(8, "Udaipur to Pushkar", "Drive to Pushkar, about five hours, a small pilgrimage town around a sacred lake. In the evening, walk down to the ghats at dusk, when pilgrims light lamps on the water, and visit the Brahma Temple, one of the very few in India. The lanes around the lake are good for silver jewellery, textiles and a simple dinner.", ["Pushkar Lake and ghats", "Brahma Temple", "Pushkar bazaar"], "Pushkar"),
      day(9, "Pushkar to Delhi", "Spend the morning by the lake, then take the long drive back to Delhi, about eight hours, with stops on the way. Arrive in the evening and rest ahead of your flight. If you have time in the evening, your guide can suggest a last walk or dinner.", ["Pushkar Lake", "Drive to Delhi"], "Delhi"),
      day(10, "Departure", "Your driver takes you to the airport in time for your onward flight, ending the journey where it began.", ["Airport transfer"]),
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
      delhiArrival(1),
      delhiSights(2),
      agraArrival(3),
      day(4, "Taj Mahal, Fatehpur Sikri and on to Jaipur", "See the Taj Mahal soon after it opens, then continue to Jaipur, about five hours, with a stop at Fatehpur Sikri, the sandstone capital Akbar built and left within fourteen years. Arrive in the Pink City in the late afternoon. The Taj is closed on Fridays, so on that day the visit is moved to the previous day.",["Taj Mahal", "Fatehpur Sikri", "Jaipur"], "Jaipur"),
      jaipurDay(5),
      day(6, "Jaipur to Udaipur", "A full day's drive south to Udaipur, about eight hours, through the Aravalli hills, with stops for lunch and to stretch your legs. Arrive in the evening and take a short walk by Lake Pichola, where the City Palace and ghats glow in the dusk.", ["Drive to Udaipur", "Lake Pichola"], "Udaipur"),
      udaipurDay(7),
      day(8, "Departure", "A relaxed morning, with time for a last walk by the lake or a visit to the bazaars, before your driver takes you to Udaipur airport for your onward flight.", ["Airport transfer"]),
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
      day(1, "Arrive in Jaipur", "Your representative meets you at the airport or station and takes you to your hotel. Settle in, then, if you have the energy, take an evening walk toward the old walled city, painted pink in 1876 to welcome a royal visitor.", ["Airport or station meet-and-greet", "Hotel check-in"], "Jaipur"),
      jaipurDay(2),
      day(3, "Jaipur to Jodhpur", "Drive west to Jodhpur, about six hours, with a break on the way. In the late afternoon, visit Mehrangarh Fort or wander the blue-washed lanes of the old city, with the fort lit above you at dusk.", ["Drive to Jodhpur", "Mehrangarh Fort", "Jodhpur old city"], "Jodhpur"),
      day(4, "Jodhpur to Jaisalmer", "Spend the morning at Mehrangarh and Jaswant Thada, then drive west into the Thar Desert to Jaisalmer, about five hours. The land turns from fields to scrub and sand, and the fort appears on its hill, the colour of honey in the afternoon sun.", ["Mehrangarh Fort", "Jaswant Thada", "Jaisalmer Fort"], "Jaisalmer"),
      jaisalmerFort(5, "Jaisalmer"),
      day(6, "Jaisalmer to Udaipur", "A very long day on the road, about ten hours with stops, back across Rajasthan to Udaipur. Break the drive with lunch, and stop at Ranakpur, if time allows, to see the 15th-century Jain temple and its 1,444 carved marble pillars. Arrive in Udaipur in the evening.", ["Ranakpur Jain temple", "Drive to Udaipur"], "Udaipur"),
      day(7, "Udaipur and departure", "Visit the City Palace, with its courtyards, balconies and mirrored rooms above Lake Pichola, then transfer to the airport for your onward flight.", ["City Palace", "Airport transfer"]),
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
      day(1, "Arrive in Jaipur", "Your representative meets you at the airport or station and takes you to your hotel. Settle in and rest, or walk toward the old walled city in the evening to see the pink sandstone glow.", ["Airport or station meet-and-greet", "Hotel check-in"], "Jaipur"),
      jaipurDay(2),
      day(3, "Jaipur to Pushkar", "Drive to Pushkar, about three hours, stopping at Ajmer on the way if you wish. In the afternoon, walk down to the ghats of the sacred lake, and visit the Brahma Temple, one of very few in India. At dusk, pilgrims light lamps on the water.", ["Pushkar Lake and ghats", "Brahma Temple", "Pushkar bazaar"], "Pushkar"),
      day(4, "Pushkar to Jodhpur", "Drive west to Jodhpur, about four hours. In the afternoon, visit Mehrangarh Fort, 125 metres above the city, with its carved palaces and museum, and look across the blue-washed houses of the old town. Walk through the market around the clock tower at the end of the day.", ["Mehrangarh Fort", "Jodhpur old city", "Clock Tower and Sardar Market"], "Jodhpur"),
      day(5, "Jodhpur to Osian", "A short drive to Osian, about an hour and a half, a village on the edge of the Thar Desert with a group of 8th-century Hindu and Jain temples. Visit the temples, then ride a camel across the dunes at sunset and enjoy a quiet evening under the desert sky.", ["Osian temples", "Camel ride on the dunes"], "Osian"),
      day(6, "Osian to Jaisalmer", "Drive deeper into the desert to Jaisalmer, about four hours. In the afternoon, walk through the gates of Jaisalmer Fort, a living fortress where families still live among the lanes, and see the carved sandstone havelis, including Patwon Ki Haveli.", ["Jaisalmer Fort", "Patwon Ki Haveli", "Gadisar Lake"], "Jaisalmer"),
      day(7, "Jaisalmer to Udaipur", "A very long day on the road, about ten hours with stops, back across Rajasthan to Udaipur. Break the drive with lunch, and stop at Ranakpur, if time allows, to see its 15th-century Jain temple with 1,444 carved marble pillars. Arrive in Udaipur in the evening.", ["Ranakpur Jain temple", "Drive to Udaipur"], "Udaipur"),
      udaipurDay(8),
      day(9, "Departure", "A relaxed morning, with time for a last walk by the lake, before your driver takes you to Udaipur airport for your onward flight.", ["Airport transfer"]),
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
      day(1, "Arrive in Jodhpur", "Your representative meets you at the airport or station and takes you to your hotel. In the evening, walk the old city beneath the lit walls of Mehrangarh, among the blue houses and the lanes around the clock tower.", ["Airport or station meet-and-greet", "Jodhpur old city"], "Jodhpur"),
      jodhpurFort(2, "Jodhpur"),
      day(3, "Jodhpur to Jaisalmer", "Drive west across the desert to Jaisalmer, about five hours, with stops for chai and photographs. In the afternoon, walk through the gates of Jaisalmer Fort, a living fortress where families still live among the lanes, and visit Patwon Ki Haveli and the carved sandstone havelis. End the day at Gadisar Lake.", ["Jaisalmer Fort", "Patwon Ki Haveli", "Gadisar Lake"], "Jaisalmer"),
      day(4, "Sam sand dunes and desert camp", "After a morning in Jaisalmer, drive to the Sam sand dunes, about 40 kilometres west, and ride a camel across the dunes at sunset. Spend the night in a desert camp, with folk music and dinner under a sky full of stars.", ["Sam sand dunes", "Camel ride", "Desert camp"], "a desert camp at the Sam dunes"),
      day(5, "Departure", "Watch the sunrise over the dunes, have breakfast at the camp, then travel back to Jaisalmer for your onward journey by air, rail or road.", ["Sam sand dunes", "Transfer to Jaisalmer"]),
    ],
  }),
];
