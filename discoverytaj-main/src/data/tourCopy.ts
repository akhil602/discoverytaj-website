import type { Tour } from "./types";

/**
 * Editorial copy for the catalogue: the hook (`summary`) and the story (`description`) for each tour.
 * Only facts already in the tour record are used here (places, durations, highlights). No prices or ratings are claimed.
 * Applied over the base records in tours.ts. Slugs with a hand-written override in tours.ts are left out on purpose.
 */
export const tourCopy: Record<string, Pick<Tour, "summary" | "description">> = {
  // ---- Night & experience tours ----
  "delhi-night-view-tour": {
    summary: "Delhi after dark: floodlit monuments, empty boulevards and the stories the day crowds never hear.",
    description:
      "When the heat lifts and the traffic thins, Delhi shows its grander side. Glide past a glowing India Gate and Rashtrapati Bhavan on wide Lutyens boulevards, then step into the hush of Gurudwara Bangla Sahib, where lamplight shimmers across the sarovar. Four unhurried hours, a private vehicle and a guide who tells the city's stories at night, when you can finally hear them.",
  },
  "jaipur-night-view-tour": {
    summary: "The Pink City in lantern light, when the Hawa Mahal glows and the bazaars come alive.",
    description:
      "Jaipur is beautiful by day and unforgettable by night. See the honeycomb windows of Hawa Mahal lit against the dark, walk past the Albert Hall Museum as it glows, and climb to a panoramic overlook where the whole city sparkles below. Finish with a slow stroll through the evening bazaars. Four relaxed hours with your own driver and guide.",
  },
  "agra-heritage-walking-tour": {
    summary: "Agra on foot: hidden lanes, old mosques and spice markets, far from the tour-bus route.",
    description:
      "Most visitors see Agra through a car window. Walk it instead. Follow your guide through centuries-old lanes, step inside quiet historic mosques and breathe in the spice markets where daily life carries on much as it always has. You will meet the neighbourhood behind the monuments, and find the architectural treasures most itineraries miss.",
  },
  "agra-street-food-tuk-tuk-safari": {
    summary: "An evening tuk-tuk ride through Agra's best bites, from crispy bedai and chaat to old-school petha.",
    description:
      "Agra's best food lives on its streets, and the best way to find it is by tuk-tuk. Ride into the evening lanes for crispy bedai and tangy chaat, smoky tandoori specialities and petha from sweet shops that have been frying and sugaring for generations. Your guide knows every stall worth the stop. Come hungry and leave happy.",
  },
  "village-tours-in-rajasthan": {
    summary: "Mud-walled courtyards, village artisans and a meal under open skies: Rajasthan beyond the palaces.",
    description:
      "Behind the forts and palaces lies the Rajasthan that keeps the state alive: its villages. Meet farming families and local artisans, step into traditional homesteads and watch desert folk traditions at work. Sit down to a rustic meal under open skies, cooked and shared with real warmth. A day that sends you home with stories, not just photographs.",
  },

  // ---- Taj Mahal day tours ----
  "sunrise-taj-mahal-tour-from-delhi": {
    summary: "Leave Delhi under the stars and stand before the Taj Mahal as the first light touches the marble.",
    description:
      "There is one moment worth waking up for: the Taj Mahal at first light, soft, rosy and almost empty. Your private pre-dawn drive carries you down the Yamuna Expressway while the city sleeps, so you arrive just as the gates open. After the Taj, enjoy a leisurely breakfast and the red sandstone ramparts of Agra Fort, then return to Delhi, content and unhurried.",
  },
  "same-day-taj-mahal-sunrise-tour-ex-agra": {
    summary: "Already in Agra? Slip in at dawn with a skip-the-line entry and have the Taj to yourself for a while.",
    description:
      "For travellers who are already in Agra, this is the Taj Mahal at its best. Skip the line, step through the gate in the first quiet minutes and take your time over the light moving across the marble. A local historian walks you through the story and leaves you free to photograph without being rushed. Be back at your hotel for breakfast.",
  },
  "taj-mahal-full-day-tour-by-express-train": {
    summary: "Whisk from Delhi to Agra by express train, see the Taj and Agra Fort, and be back for dinner.",
    description:
      "Comfort is the whole idea. Board a high-speed express in Delhi with a reserved seat and breakfast on board, and a chauffeur and guide are waiting when you step off at Agra. Visit the Taj Mahal, explore Agra Fort and stop at a marble-inlay studio before the train carries you home. A full day of India's greatest monument, with none of the road.",
  },
  "private-taj-mahal-tour-from-delhi": {
    summary: "Your own car, your own historian and your own pace: the Taj Mahal the unhurried way.",
    description:
      "Some days are best planned around you. A private vehicle collects you at your door, and a dedicated guide shapes the day around your interests: the Taj Mahal, Agra Fort and the quiet sunset viewpoints most visitors never find. Linger where you like, skip what you do not, and ask every question you have. The Taj, on your terms.",
  },
  "taj-mahal-day-tour-by-car-from-delhi": {
    summary: "A scenic, stress-free road trip to Agra with a chauffeur, the Taj, the Fort and the Baby Taj.",
    description:
      "Sit back while a chauffeur drives the Yamuna Expressway, then spend your day at the Taj Mahal, Agra Fort and the jewel-box tomb of Itmad-ud-Daulah, known as the Baby Taj. The departure time is flexible and the stops are curated, so the day flows without clock-watching. A comfortable, well-paced way to meet Agra.",
  },
  "delhi-full-day-city-tour": {
    summary: "Two Delhis in one day: the Mughal maze of the old city and the imperial avenues of the new.",
    description:
      "Start in Old Delhi with a cycle-rickshaw ride through the thick of Chandni Chowk and the great courtyard of Jama Masjid. Then move through time to Humayun's Tomb, the soaring Qutub Minar and the ceremonial sweep of India Gate. One day, one guide and the whole story of the capital, from sultans and emperors to the British and beyond.",
  },
  "udaipur-jawai-jodhpur-6-days": {
    summary: "Lake palaces, leopards on granite hills and the blue city's towering fort, in six unforgettable days.",
    description:
      "Two nights in Udaipur among lakes and palaces, two nights at Jawai tracking leopards by open jeep and meeting Rabari shepherds on the granite hills, and a final night in Jodhpur beneath the great Meherangarh citadel. Royal Rajasthan and wild Rajasthan in a single, beautifully paced week.",
  },

  // ---- Golden Triangle circuits ----
  "golden-triangle-3-days": {
    summary: "Delhi, Agra and Jaipur in three days: the classic circuit, distilled to its very best.",
    description:
      "If time is short, this is the way to see India's most famous trio. Day one is Old and New Delhi, with a rickshaw ride through Chandni Chowk. Day two begins with the Taj Mahal at sunrise, then Agra Fort, Itmad-ud-Daulah and the ghost city of Fatehpur Sikri. Day three belongs to Jaipur's Amer Fort, City Palace and Hawa Mahal, before an evening drop at the Delhi airport.",
  },
  "golden-triangle-4-days": {
    summary: "Four days, three cities, one easy rhythm: arrive, explore, see the Taj at sunrise and finish in Jaipur.",
    description:
      "An arrival day gives you time to settle in, and the next three days make the most of it: Delhi's great monuments and the Chandni Chowk rickshaw ride, the Taj Mahal at sunrise with Agra Fort, Itmad-ud-Daulah and Fatehpur Sikri, and the royal landmarks of Jaipur. The classic circuit, with a gentle start.",
  },
  "golden-triangle-5-days": {
    summary: "Give each city its own day: Delhi, the Taj and Agra, and Jaipur, with room to breathe.",
    description:
      "Five days let the Golden Triangle unfold properly. Spend a full day among Delhi's landmarks, from India Gate and Jama Masjid to Qutub Minar and the bazaars of Chandni Chowk. Spend another on the Taj Mahal, Agra Fort and Fatehpur Sikri, and a third in the palaces and forts of Jaipur. Time enough to enjoy each city, not just tick it off.",
  },
  "golden-triangle-6-days": {
    summary: "Six days with a sunrise Taj, Mehtab Bagh at dusk and a full day among Jaipur's forts and palaces.",
    description:
      "A relaxed take on India's classic route. See Humayun's Tomb and Qutub Minar in Delhi, then greet the Taj Mahal at sunrise and linger over Agra Fort, Itmad-ud-Daulah and the riverside gardens of Mehtab Bagh. A day at Fatehpur Sikri leads to Jaipur, where Amer Fort, Hawa Mahal and the City Palace await.",
  },
  "golden-triangle-7-days": {
    summary: "Seven days to do the triangle in depth: two days in Agra, a full day in Delhi and Jaipur.",
    description:
      "The most thorough version of the circuit. Delhi gets a full day, from Qutub Minar and Humayun's Tomb to India Gate. Agra gets two: the Taj Mahal early in the morning, then Agra Fort, Itmad-ud-Daulah, Mehtab Bagh and Akbar's Tomb at Sikandra, with Fatehpur Sikri on the road to Jaipur. A final day takes in Amer Fort, the City Palace, Jal Mahal, Hawa Mahal and Jantar Mantar.",
  },

  // ---- Golden Triangle extensions ----
  "golden-triangle-with-amritsar": {
    summary: "The Golden Triangle, then north by train to Amritsar for the Golden Temple and the Wagah Border.",
    description:
      "Nine days that begin with the classic trio of Delhi, Agra and Jaipur and end in the heart of Punjab. After the Taj Mahal at sunrise, Agra Fort, Fatehpur Sikri and Jaipur's Amer Fort, travel by train to Amritsar for the sacred Golden Temple and the daily showpiece of the Wagah Border ceremony.",
  },
  "golden-triangle-with-bharatpur": {
    summary: "Add the birds of Keoladeo National Park to Delhi, Agra and Jaipur for a richer eight days.",
    description:
      "Eight days that pair imperial monuments with a morning of nature. See Delhi's Jama Masjid, Red Fort and Humayun's Tomb, the Taj Mahal and Agra Fort, and Fatehpur Sikri's Buland Darwaza, then pause at Bharatpur's Keoladeo Ghana National Park, one of Asia's great bird sanctuaries, before the forts of Jaipur.",
  },
  "golden-triangle-with-chambal": {
    summary: "An overnight on the Chambal River, with a boat safari, between the Taj and the pink city.",
    description:
      "Take the Golden Triangle with a quiet detour. After Delhi and the Taj Mahal at sunrise, stay overnight on the Chambal, one of India's wildest rivers, and glide through its ravines on a boat safari. Then continue to Jaipur for Amer Fort, the City Palace and Hawa Mahal. Seven days, with one memorably untamed night.",
  },
  "golden-triangle-with-mumbai": {
    summary: "Delhi, Agra and Jaipur, then a short flight to Mumbai and the Gateway of India.",
    description:
      "From the Mughal grandeur of the Taj Mahal and Fatehpur Sikri to Jaipur's Amer Fort and the festive dinner at Chokhi Dhani, this week ends with a flight to Mumbai and two days in India's coastal metropolis, including the Gateway of India. Old India and new India, in seven days.",
  },
  "golden-triangle-with-orchha-khajuraho": {
    summary: "Add Orchha's riverside palaces and the temples of Khajuraho to the classic circuit, with trains between.",
    description:
      "Ten days that go beyond the usual route. After Delhi, Jaipur and Agra, take the Shatabdi Express to Jhansi and on to Orchha, with its palaces beside the Betwa River, and Khajuraho, famed for its exquisite temple carvings. Heritage that most visitors never reach, with the comfort of a planned journey.",
  },
  "golden-triangle-with-ranthambore": {
    summary: "Trade the monuments for the jungle: a two-night safari stop in tiger country between Agra and Jaipur.",
    description:
      "Seven days that blend palaces with the wild. After the Taj Mahal, Agra Fort and Fatehpur Sikri, spend two nights at Ranthambore, with a three-hour canter safari and afternoon game viewing in one of India's best tiger reserves. Then finish in Jaipur at Amer Fort and the City Palace.",
  },
  "golden-triangle-with-udaipur": {
    summary: "The classic triangle, then the lake city of Udaipur and its shimmering City Palace.",
    description:
      "Seven days that end where India turns romantic. See Delhi, the Taj Mahal and Fatehpur Sikri, ride up to Amer Fort in Jaipur and eat at Chokhi Dhani, then head to Udaipur to tour the City Palace Museum above the water. A little more poetry than the standard circuit.",
  },
  "golden-triangle-with-varanasi": {
    summary: "Delhi, Jaipur and Agra, then an overnight train to the ghats and evening aarti of Varanasi.",
    description:
      "Nine days that move from royal India to spiritual India. Enjoy a horse-carriage ride at the Taj Mahal, an elephant ride up to Amer Fort and the feast at Chokhi Dhani, then take an overnight train to Varanasi, where the Ganga ghats glow with the evening aarti. A journey of contrasts and lasting memories.",
  },

  // ---- Rajasthan ----
  // golden-triangle-with-mandawa and royal-rajasthan-18-days carry their own overrides in tours.ts.

  // ---- Same-day tours ----
  "same-day-agra-tour-by-car": {
    summary: "Delhi to Agra and back by private car in one day: the Taj Mahal, Agra Fort and a market stop.",
    description:
      "Your driver collects you in Delhi and brings you home at the end of the day, and in between the Taj Mahal and Agra Fort are yours. There is a tea break on the way and time at a local handicraft market. The easiest way to see Agra if you only have one day.",
  },
  "same-day-agra-tour-by-train": {
    summary: "Take the train to Agra, with hotel pick-up and breakfast on board, and see the Taj, the Fort and Fatehpur Sikri.",
    description:
      "No long drive, no stress. Your transfers are arranged, breakfast is served on the train, and a guide meets you in Agra for the Taj Mahal, Agra Fort and Fatehpur Sikri. End the day with some souvenir shopping in Agra's markets and a restful train ride back.",
  },
  "same-day-agra-tour-by-gatimaan-express": {
    summary: "India's fastest train to Agra in about 1 hour 40 minutes, then the Taj, Agra Fort and the Baby Taj.",
    description:
      "Board the Gatimaan Express at Hazrat Nizamuddin station and reach Agra in around 1 hour 40 minutes, leaving the whole day for the Taj Mahal, Agra Fort and Itmad-ud-Daulah. Add a visit to Agra's marble handicraft bazaar before the return train. Speed and comfort, with no wasted hours.",
  },
  "same-day-delhi-tour": {
    summary: "Old and New Delhi in one well-paced day, from the Red Fort to Qutub Minar.",
    description:
      "Qutub Minar, Humayun's Tomb, the Red Fort, Jama Masjid, Raj Ghat and the serene Lotus Temple and Birla Mandir: a full day covering the capital's best-known sights with a guide beside you. Ideal for a long layover or a first look at Delhi.",
  },
  "same-day-jaipur-tour": {
    summary: "Delhi to Jaipur and back by air-conditioned train: forts, palaces and the Wind Palace in a day.",
    description:
      "Take the Ajmer Shatabdi from Delhi with breakfast on board and arrive ready to explore: Amber Fort with its elephant ride, the City Palace, the floating Jal Mahal and the pink-sandstone Hawa Mahal. A royal day in the Pink City, and home by train in the evening.",
  },

  // ---- Wildlife ----
  "wildlife-photography-special": {
    summary: "Eleven days in Bandhavgarh and Kanha with special permits, early entry and a photographer leading every safari.",
    description:
      "Built for the lens. Full-day safaris under special permits with no zone restrictions, park entry 15 minutes ahead of other vehicles and an experienced tour leader and photographer on every drive. Look for tigers, leopards and sloth bears in Bandhavgarh and wild dogs and barasingha in Kanha. The best light, the best positions, the best chance of the shot you came for.",
  },
  "golden-triangle-with-wildlife-india": {
    summary: "Twelve days of private gypsy safaris in Bandhavgarh and Kanha, with full-day access under special permits.",
    description:
      "A wildlife journey for people who would rather spend the whole day in the forest. Full-day private gypsy safaris under special permits, with no zone limits and early park entry, take you through Bandhavgarh's tiger country and Kanha's sal forests and meadows. Quiet, unhurried and made for patient watchers.",
  },
  "wild-india-tadoba-kanha": {
    summary: "Nine days between Tadoba's tigers and Kanha's meadows, with 250 species of birds along the way.",
    description:
      "Begin in Tadoba Andhari, Maharashtra's oldest and largest tiger reserve, then continue to Kanha, the evergreen sal forest and meadows that inspired Kipling. Look for the Bengal tiger, the Indian leopard and wild dogs, along with barasingha and over 250 species of birds. A classic wild India itinerary.",
  },
  "north-india-wildlife-tour": {
    summary: "Fifteen days that pair Jaipur, Agra and Delhi with tiger country in four national parks.",
    description:
      "Culture and wilderness in one journey. Explore Amber Fort, the City Palace and Hawa Mahal in Jaipur and the Taj Mahal in Agra, then go on safari at Ranthambore, Bandhavgarh (once the hunting ground of the Rewa kings), Kanha, the forest of Kipling's Jungle Book, and Pench. A rich, rewarding fortnight.",
  },
  "kerala-wildlife-tour": {
    summary: "Fourteen days through the hills and forests of South India: Periyar, Munnar, Mysore and Bandipur.",
    description:
      "Start in Cochin and wander through the green south: a boat or elephant ride at Periyar, tea gardens and the Eravikulam National Park near Munnar, jeep safaris and nature walks in Nagarhole, and the grand Mysore Palace. Elephants, tea hills and spice-scented air in a gentle, scenic fortnight.",
  },
  "asiatic-lions-black-buck-safari": {
    summary: "Gujarat's wild side: the last Asiatic lions at Gir and the wild ass and blackbuck of the Little Rann.",
    description:
      "Nine days in Gujarat that cover Gir National Park, the only place in India to see Asiatic lions, the grasslands and palaces of Gondal, and jeep safaris in the Little Rann of Kutch for the Asiatic wild ass and blackbuck. End in Ahmedabad among its fine Indo-Saracenic buildings. Rare wildlife, few crowds.",
  },
};
