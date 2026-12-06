import type { Tour } from "./types";
import { sourceTours as rawSourceTours } from "./sourceTours";
import { coreTours } from "./coreTours";
import { rajasthanTours } from "./rajasthanTours";
import { withTaxonomy } from "./tourTaxonomy";
import { itineraryFills } from "./itineraryFills";
import { tourCopy } from "./tourCopy";

const STD_INCLUDED = [
  "Private air-conditioned vehicle with driver",
  "Licensed, English-speaking local guide",
  "Bottled water on board",
  "All parking, tolls and fuel",
];
const STD_EXCLUDED = [
  "Monument entry tickets (itemised in your quote)",
  "International and domestic flights",
  "Personal expenses and tips",
  "Travel insurance",
];
const STD_IMPORTANT = [
  "No price is published for this tour. Send an enquiry with your dates, group size and hotel level to receive a quotation.",
  "The Taj Mahal is closed on Fridays; days are re-ordered around this.",
  "Carry a photo ID for monument entry. Dress modestly for temples and mosques.",
];

/** Pre-existing sample tours that are not on discoverytaj.com. They carry no price, rating or review data. */
const sampleTours: Tour[] = [
  {
    slug: "agra-day-tour",
    title: "Agra Day Tour",
    route: "Taj Mahal · Agra Fort",
    destinations: ["agra"],
    category: "day-tour",
    days: 1,
    durationLabel: "Full day",
    styles: ["budget", "comfort", "family", "cultural"],
    interests: ["history", "architecture", "photography"],
    summary: "The Taj Mahal and Agra Fort in a single well-paced day.",
    description:
      "Everything essential about Agra in one day: the Taj Mahal's marble and symmetry, the red ramparts of Agra Fort from which the Mughals ruled, and time for lunch in a local favourite.",
    tags: ["Day tour", "Taj Mahal", "Agra Fort"],
    highlights: ["Taj Mahal guided tour", "Agra Fort storytelling walk", "Marble inlay workshop"],
    image: "agra-fort",
    gallery: ["agra-fort", "taj-front", "taj-mehtab", "itimad"],
    itinerary: [
      { label: "08:00", title: "Taj Mahal", summary: "Enter with your guide and learn the story behind the monument.", stops: ["Great Gate", "Main mausoleum", "Mosque and guest house"] },
      { label: "12:00", title: "Lunch & marble craft", summary: "A local lunch and a visit to a family inlay workshop.", stops: ["Pietra dura demonstration"] },
      { label: "14:30", title: "Agra Fort", summary: "Explore the audience halls and palaces of a Mughal fortress city.", stops: ["Diwan-i-Am", "Diwan-i-Khas", "Musamman Burj"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "jaipur-day-tour",
    title: "Jaipur Day Tour",
    route: "Amber Fort · City Palace · Hawa Mahal",
    destinations: ["jaipur"],
    category: "day-tour",
    days: 1,
    durationLabel: "Full day",
    styles: ["comfort", "cultural", "romantic", "family"],
    interests: ["history", "architecture", "photography", "shopping"],
    summary: "A royal day across the fort on the hill, the city palace and the wind palace.",
    description:
      "From the hilltop ramparts of Amber to the courtyards of the City Palace, spend a day tracing the Kachwaha dynasty's story. Finish at the Hawa Mahal's honeycomb facade as the light turns rose.",
    tags: ["Day tour", "Royal"],
    highlights: ["Amber Fort", "City Palace", "Hawa Mahal"],
    image: "amber-2",
    gallery: ["amber-2", "hawa-mahal", "city-palace", "jaipur-street"],
    itinerary: [
      { label: "09:00", title: "Amber Fort", summary: "Climb the ramparts and walk the mirrored Sheesh Mahal.", stops: ["Sun Gate", "Sheesh Mahal", "Ganesh Pol"] },
      { label: "13:00", title: "City Palace", summary: "Royal courtyards and textile galleries, lunch nearby.", stops: ["Mubarak Mahal", "Chandra Mahal exterior"] },
      { label: "16:30", title: "Hawa Mahal", summary: "Photograph the facade from the cafe across the street.", stops: ["Hawa Mahal viewpoint"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "delhi-city-tour",
    title: "Delhi City Tour",
    route: "Old Delhi · India Gate · Qutub Minar",
    destinations: ["delhi"],
    category: "city",
    days: 1,
    durationLabel: "Full day",
    styles: ["budget", "comfort", "cultural", "family"],
    interests: ["history", "food", "culture", "architecture"],
    summary: "Seven centuries of Delhi in a day, from Old Delhi's lanes to the Qutub complex.",
    description:
      "Start in the narrow lanes of Chandni Chowk, tasting as you go, then move through the broad avenues of New Delhi to the 13th-century Qutub Minar.",
    tags: ["City tour", "Food", "History"],
    highlights: ["Chandni Chowk food stops", "India Gate", "Qutub Minar"],
    image: "qutub",
    gallery: ["qutub", "india-gate", "chandni-chowk", "jama-masjid"],
    itinerary: [
      { label: "09:00", title: "Old Delhi", summary: "A rickshaw ride and tasting walk through Chandni Chowk.", stops: ["Jama Masjid", "Chandni Chowk", "Paranthe Wali Gali"] },
      { label: "13:00", title: "New Delhi", summary: "Lutyens' Delhi, from the war memorial to the government quarter.", stops: ["India Gate", "Rashtrapati Bhavan (exterior)"] },
      { label: "15:30", title: "Qutub Minar", summary: "India's tallest brick minaret and its surrounding ruins.", stops: ["Qutub Minar", "Iron Pillar", "Quwwat-ul-Islam"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "mathura-vrindavan-tour",
    title: "Mathura & Vrindavan",
    route: "Temples · Culture · Spiritual Experience",
    destinations: ["mathura-vrindavan"],
    category: "spiritual",
    days: 1,
    durationLabel: "Full day",
    styles: ["budget", "cultural", "family"],
    interests: ["spirituality", "culture", "photography"],
    summary: "A respectful day among the ghats and temples of the Braj region.",
    description:
      "Mathura and Vrindavan are among India's most devotional towns. Your guide explains the rituals and stories so you can visit with understanding, at a pace that suits the day.",
    tags: ["Spiritual", "Culture"],
    highlights: ["Vishram Ghat", "Banke Bihari Temple", "Prem Mandir"],
    image: "prem-mandir",
    gallery: ["prem-mandir", "banke-bihari", "vishram-ghat"],
    itinerary: [
      { label: "08:00", title: "Mathura", summary: "Begin at the ghats on the Yamuna.", stops: ["Vishram Ghat", "Krishna Janmabhoomi (subject to access)"] },
      { label: "12:30", title: "Vrindavan", summary: "Temples, lanes and a local lunch.", stops: ["Banke Bihari Temple", "Prem Mandir"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: [...STD_IMPORTANT, "Photography and phones are restricted inside some temples."],
  },
  {
    slug: "taj-mahal-sunrise-tour",
    title: "Taj Mahal Sunrise Tour",
    route: "Taj Mahal · Mehtab Bagh",
    destinations: ["agra"],
    category: "day-tour",
    days: 1,
    durationLabel: "Half day (morning)",
    styles: ["comfort", "romantic", "cultural", "private"],
    interests: ["photography", "history", "architecture"],
    summary: "Be inside the gates at first light, when the marble blushes.",
    description:
      "A pre-dawn start puts you at the Taj Mahal before the day's crowds. Your guide paces the visit around the light, so you leave with both a story and a set of frames you will keep.",
    tags: ["Sunrise", "Photography"],
    highlights: ["Dawn entry", "Photography tips from your guide", "Breakfast with a view"],
    image: "hero-taj-sunrise",
    gallery: ["hero-taj-sunrise", "taj-reflection", "taj-mehtab"],
    itinerary: [
      { label: "05:15", title: "Hotel pickup", summary: "Early transfer so you are first in line.", stops: ["Pickup"] },
      { label: "05:45", title: "Taj Mahal at first light", summary: "Walk the gardens as the sky changes.", stops: ["Great Gate", "Reflecting pool", "Main mausoleum"] },
      { label: "09:00", title: "Breakfast & Mehtab Bagh", summary: "Return via the gardens opposite the Taj.", stops: ["Mehtab Bagh viewpoint"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "agra-city-tour",
    title: "Agra City Tour",
    route: "Itimad-ud-Daulah · Mehtab Bagh · Old Markets",
    destinations: ["agra"],
    category: "city",
    days: 1,
    durationLabel: "Full day",
    styles: ["budget", "comfort", "cultural"],
    interests: ["architecture", "culture", "food", "shopping"],
    summary: "Agra beyond the Taj: the 'Baby Taj', river gardens and local bazaars.",
    description:
      "For visitors who have seen the Taj Mahal or want more of Agra, this day explores the delicate marble inlay of Itimad-ud-Daulah, the riverside gardens, and the market lanes where Agra's crafts and sweets are made.",
    tags: ["City tour", "Hidden gems"],
    highlights: ["Itimad-ud-Daulah", "Mehtab Bagh sunset", "Kinari Bazaar"],
    image: "itimad",
    gallery: ["itimad", "taj-mehtab", "agra-fort-moat"],
    itinerary: [
      { label: "09:30", title: "Itimad-ud-Daulah", summary: "The jewel-box tomb that inspired the Taj.", stops: ["Main tomb", "Riverside terrace"] },
      { label: "13:00", title: "Old city markets", summary: "Sweets, spices and leather in Kinari Bazaar.", stops: ["Kinari Bazaar", "Petha tasting"] },
      { label: "16:30", title: "Mehtab Bagh", summary: "Sunset across the Yamuna from the gardens.", stops: ["Mehtab Bagh"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "agra-fort-local-heritage",
    title: "Agra Fort & Local Heritage",
    route: "Agra Fort · Artisan Quarter",
    destinations: ["agra"],
    category: "day-tour",
    days: 1,
    durationLabel: "Half day",
    styles: ["budget", "cultural", "family"],
    interests: ["history", "culture", "shopping"],
    summary: "A slower look at the fortress and the craftspeople of the old city.",
    description:
      "Walk Agra Fort with a historian-guide, then visit the artisans whose families have worked marble, brass and embroidery for generations.",
    tags: ["Heritage", "Crafts"],
    highlights: ["Agra Fort walls and halls", "Marble inlay masters", "Chai in the old city"],
    image: "agra-fort-moat",
    gallery: ["agra-fort-moat", "agra-fort", "itimad"],
    itinerary: [
      { label: "09:00", title: "Agra Fort", summary: "Explore the fort at an unhurried pace.", stops: ["Amar Singh Gate", "Jahangiri Mahal", "Musamman Burj"] },
      { label: "12:00", title: "Artisan quarter", summary: "Meet makers and learn their techniques.", stops: ["Inlay workshop", "Embroidery studio"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "fatehpur-sikri-tour",
    title: "Fatehpur Sikri Tour",
    route: "Fatehpur Sikri · Agra",
    destinations: ["fatehpur-sikri", "agra"],
    category: "day-tour",
    days: 1,
    durationLabel: "Half day",
    styles: ["budget", "cultural", "adventure"],
    interests: ["history", "architecture", "photography"],
    summary: "Akbar's abandoned capital, complete with one of the world's largest gateways.",
    description:
      "Built in the 1570s and abandoned within fifteen years, Fatehpur Sikri remains one of the best-preserved Mughal cities. Climb to Buland Darwaza and walk the royal courtyards.",
    tags: ["Heritage", "UNESCO"],
    highlights: ["Buland Darwaza", "Panch Mahal", "Jama Masjid courtyard"],
    image: "fatehpur",
    gallery: ["fatehpur", "fatehpur-2"],
    itinerary: [
      { label: "08:30", title: "Royal complex", summary: "Courtyards, pavilions and the Panch Mahal.", stops: ["Diwan-i-Khas", "Panch Mahal", "Anup Talao"] },
      { label: "10:30", title: "Jama Masjid & Buland Darwaza", summary: "The mosque and the 54-metre gateway.", stops: ["Jama Masjid", "Buland Darwaza"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "jaipur-highlights",
    title: "Jaipur Highlights",
    route: "Jantar Mantar · Bazaars · Sunset Ridge",
    destinations: ["jaipur"],
    category: "city",
    days: 1,
    durationLabel: "Full day",
    styles: ["comfort", "cultural", "romantic"],
    interests: ["architecture", "shopping", "photography", "culture"],
    summary: "A different side of Jaipur: astronomy, bazaars and a ridge-top sunset.",
    description:
      "Complement the big forts with the 18th-century observatory of Jantar Mantar, a guided stroll through block-print and gem bazaars, and sunset above the city.",
    tags: ["City tour", "Shopping"],
    highlights: ["Jantar Mantar", "Johari & Bapu Bazaar", "Sunset viewpoint"],
    image: "jantar-mantar",
    gallery: ["jantar-mantar", "jaipur-bazaar", "city-palace-2", "jaipur-street"],
    itinerary: [
      { label: "10:00", title: "Jantar Mantar", summary: "The giant sundials and instruments of Maharaja Jai Singh II.", stops: ["Samrat Yantra", "Rashivalaya"] },
      { label: "13:00", title: "Bazaars", summary: "Textiles, jewellery and a Rajasthani lunch.", stops: ["Johari Bazaar", "Bapu Bazaar"] },
      { label: "17:00", title: "Sunset ridge", summary: "A high vantage over the city as it lights up.", stops: ["Nahargarh viewpoint"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "delhi-highlights",
    title: "Delhi Highlights",
    route: "Red Fort · Humayun's Tomb · Jama Masjid",
    destinations: ["delhi"],
    category: "day-tour",
    days: 1,
    durationLabel: "Full day",
    styles: ["comfort", "cultural", "family"],
    interests: ["history", "architecture", "photography"],
    summary: "The great Mughal monuments of Delhi, in a single sweep.",
    description:
      "Humayun's Tomb, the garden-tomb that preceded the Taj Mahal, the sandstone Red Fort and the vast courtyard of Jama Masjid.",
    tags: ["Day tour", "Mughal"],
    highlights: ["Humayun's Tomb", "Red Fort", "Jama Masjid"],
    image: "humayun",
    gallery: ["humayun", "red-fort", "jama-masjid"],
    itinerary: [
      { label: "09:00", title: "Humayun's Tomb", summary: "A garden tomb and architectural forerunner of the Taj.", stops: ["Humayun's Tomb", "Isa Khan's tomb"] },
      { label: "12:30", title: "Red Fort", summary: "The sandstone fortress of Shah Jahan.", stops: ["Lahori Gate", "Diwan-i-Am"] },
      { label: "15:30", title: "Jama Masjid", summary: "One of India's largest mosques.", stops: ["Main courtyard", "East gate"] },
    ],
    included: STD_INCLUDED,
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "golden-triangle-luxury-7-days",
    title: "Golden Triangle — Luxury 7 Days",
    route: "Delhi · Agra · Jaipur",
    destinations: ["delhi", "agra", "jaipur"],
    category: "private",
    days: 7,
    durationLabel: "7 days / 6 nights",
    styles: ["luxury", "romantic", "private", "cultural"],
    interests: ["history", "architecture", "food", "photography", "culture", "shopping"],
    summary: "A slower, more indulgent circuit with heritage stays and private experiences.",
    description:
      "Seven days with two nights per city, heritage-hotel stays, a chauffeur and private moments such as a sunrise Taj entry, a cooking class in a family home and a private City Palace tour.",
    tags: ["Luxury", "Private", "Romantic"],
    highlights: ["Heritage hotel stays", "Private cooking class", "Sunrise Taj entry", "Private City Palace tour"],
    image: "city-palace",
    gallery: ["city-palace", "taj-reflection", "red-fort", "amber", "thali-2", "hawa-mahal"],
    itinerary: [
      { label: "Day 1", title: "Arrive in Delhi", summary: "Private airport meet-and-greet and a quiet evening.", stops: ["Welcome dinner"], stay: "Delhi" },
      { label: "Day 2", title: "Delhi at leisure", summary: "Mughal and imperial Delhi with a private guide.", stops: ["Humayun's Tomb", "Qutub Minar", "Old Delhi food walk"], stay: "Delhi" },
      { label: "Day 3", title: "To Agra", summary: "Drive to Agra and a sunset visit to Mehtab Bagh.", stops: ["Mehtab Bagh"], stay: "Agra" },
      { label: "Day 4", title: "Agra", summary: "Sunrise at the Taj Mahal, then Agra Fort and a cooking class.", stops: ["Taj Mahal", "Agra Fort", "Home cooking class"], stay: "Agra" },
      { label: "Day 5", title: "To Jaipur", summary: "Via Fatehpur Sikri and Chand Baori.", stops: ["Fatehpur Sikri", "Chand Baori"], stay: "Jaipur" },
      { label: "Day 6", title: "Jaipur", summary: "Amber Fort, a private palace tour and a bazaar shopping guide.", stops: ["Amber Fort", "City Palace private tour", "Hawa Mahal"], stay: "Jaipur" },
      { label: "Day 7", title: "Departure", summary: "Leisurely morning and private transfer.", stops: ["Transfer"] },
    ],
    included: [...STD_INCLUDED, "6 nights in 5-star / heritage hotels", "Daily breakfast and 3 dinners", "Private experiences as listed"],
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
  {
    slug: "delhi-agra-overnight",
    title: "Delhi to Agra Overnight",
    route: "Delhi · Agra",
    destinations: ["delhi", "agra"],
    category: "private",
    days: 2,
    durationLabel: "2 days / 1 night",
    styles: ["budget", "comfort", "romantic", "private"],
    interests: ["history", "architecture", "photography"],
    summary: "A short escape for the Taj at sunrise without the full circuit.",
    description:
      "A compact two-day journey. Visit Agra Fort in the afternoon, stay overnight and be at the Taj Mahal when it opens, then return to Delhi by midday.",
    tags: ["Short break", "Taj Mahal"],
    highlights: ["Agra Fort", "Taj Mahal at sunrise", "Comfortable overnight stay"],
    image: "taj-reflection",
    gallery: ["taj-reflection", "agra-fort", "taj-mehtab"],
    itinerary: [
      { label: "Day 1", title: "Delhi to Agra", summary: "Morning drive, Agra Fort in the afternoon and a sunset at Mehtab Bagh.", stops: ["Agra Fort", "Mehtab Bagh"], stay: "Agra" },
      { label: "Day 2", title: "Taj Mahal & return", summary: "Sunrise at the Taj Mahal, breakfast, then return to Delhi.", stops: ["Taj Mahal", "Return to Delhi"], meals: "Breakfast" },
    ],
    included: [...STD_INCLUDED, "1 night in a 4-star hotel", "Breakfast"],
    excluded: STD_EXCLUDED,
    important: STD_IMPORTANT,
  },
];

/** Prices are never published: priceFrom is dropped here so no listing, card, filter or search can show one. Visitors are sent to the contact page for a quote. */
/** Golden Triangle extensions the client withdrew. Hidden from every listing, menu and search. Remove a slug to restore it. */
const retiredSlugs = new Set([
  "golden-triangle-with-ajmer-pushkar",
  "golden-triangle-with-jodhpur",
  "golden-triangle-with-haridwar",
  "golden-triangle-with-orchha-khajuraho",
  "golden-triangle-with-rajasthan",
  "golden-triangle-with-bharatpur",
  "golden-triangle-with-chambal",
  // Royal Rajasthan (14 days) and Rural Rajasthan (18 days) are merged into the single 18-day tour below.
  "exotic-rajasthan-14-days",
]);

/** Client copy overrides for tours that stay in the catalogue. */
const copyOverrides: Record<string, Partial<Tour>> = {
  // The 3 to 7 day circuits shared one collage; give each its own set of photographs.
  "golden-triangle-3-days": { collage: ["india-gate-hd", "taj-hd", "hawa-mahal-hd"] },
  "golden-triangle-4-days": { collage: ["red-fort-arcade", "taj-front", "amber-hd"] },
  "golden-triangle-6-days": { collage: ["humayun-hd", "itimad-hd", "city-palace-gate"] },
  "golden-triangle-7-days": { collage: ["qutub", "taj-side", "jantar-mantar"] },
  "rural-rajasthan-18-days": {
    slug: "royal-rajasthan-18-days",
    title: "Royal Rajasthan: Forts, Palaces & Village Trails",
    summary: "Eighteen days through painted havelis, desert ramparts, lake palaces and tiger country, with rural Rajasthan along the way.",
    description:
      "One definitive journey through Rajasthan, royal and rural. Begin in Delhi, then loop west through the frescoed havelis of Mandawa, the camel-country fort of Bikaner, the golden ramparts of Jaisalmer and the blue-washed old city of Jodhpur. Continue to the marble temples of Ranakpur and the lake palaces of Udaipur, the hill forts of Chittorgarh and Bundi, the sacred ghats of Pushkar and pink Jaipur, with a tiger safari at Ranthambore before the Taj Mahal in Agra.",
    tags: ["Rajasthan", "Forts & palaces", "Village life"],
  },
  // Not a Golden Triangle tour: Delhi, Bandhavgarh, Kanha, Delhi only. Client asked for the correct name.
  "golden-triangle-with-wildlife-india": {
    slug: "bandhavgarh-kanha-wildlife-tour",
    title: "Bandhavgarh with Kanha Wildlife Tour",
    // The itinerary runs Day 1 to Day 11 with ten nights; the source listing said 12 days.
    days: 11,
    durationLabel: "11 days / 10 nights",
  },
  "golden-triangle-with-mandawa": {
    title: "The Royal Golden Triangle & Mandawa Fresco Trail",
    summary: "Imperial Delhi, the marble poetry of Agra, Jaipur's royal pink sandstone, and the open-air painted havelis of Shekhawati.",
    description:
      "Trace India's most iconic cultural circuit—elevated beyond the ordinary. Journey from the layered Mughal and colonial avenues of Delhi to sunrise over Agra's Taj Mahal and the hilltop citadels of Jaipur, before venturing off the classic trail into Mandawa, where 18th-century merchant havelis glow with intricate hand-painted frescoes and timeless desert charm.",
  },
};

const sourceTours: Tour[] = rawSourceTours
  .filter((t) => !retiredSlugs.has(t.slug))
  .map((t) => ({ ...t, priceFrom: undefined, ...copyOverrides[t.slug] }));

/** Canonical catalogue: the client's core tours first, then tours published on discoverytaj.com, then the sample tours. One record per tour. */
export const tours: Tour[] = [...coreTours, ...rajasthanTours, ...sourceTours, ...sampleTours].map((t) => (tourCopy[t.slug] ? { ...t, ...tourCopy[t.slug] } : t)).map((t) => (itineraryFills[t.slug] ? { ...t, itinerary: itineraryFills[t.slug] } : t)).map(withTaxonomy);

export const featuredTours = tours.filter((t) => t.featured);

export const dayTourSlugs = [
  "taj-mahal-sunrise-tour",
  "delhi-night-view-tour",
  "jaipur-night-view-tour",
  "agra-city-tour",
  "agra-fort-local-heritage",
  "fatehpur-sikri-tour",
  "mathura-vrindavan-tour",
  "jaipur-highlights",
  "delhi-highlights",
] as const;

export const dayTours = dayTourSlugs.map((s) => tours.find((t) => t.slug === s)!);

export function getTour(slug: string) {
  return tours.find((t) => t.slug === slug);
}

export function relatedTours(tour: Tour, n = 3) {
  return tours
    .filter((t) => t.slug !== tour.slug)
    .map((t) => ({
      t,
      score:
        t.destinations.filter((d) => tour.destinations.includes(d)).length * 2 +
        (t.category === tour.category ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || (b.t.rating ?? 0) - (a.t.rating ?? 0))
    .slice(0, n)
    .map((x) => x.t);
}
