import type { Article } from "./types";

type Raw = Omit<Article, "readMinutes">;

/**
 * Journal articles. Every statement here is a general fact about the place or a piece of practical advice; no prices,
 * opening hours that change, or promises about a specific booking. Photographs come from the central image registry,
 * so each one is credited on the credits page.
 */
const raw: Raw[] = [
  {
    slug: "best-time-to-visit-the-taj-mahal",
    title: "Best Time to Visit the Taj Mahal",
    excerpt: "Season, hour and day of the week: how to choose the moment that suits you.",
    category: "Planning",
    image: "hero-taj-sunrise",
    sections: [
      {
        heading: "Choose the season",
        paragraphs: [
          "October to March is the most comfortable season: clear skies, cool mornings and temperatures that make walking the grounds a pleasure. December and January can bring morning fog, which softens photographs but sometimes hides the monument for the first hour.",
          "April to June is very hot, but visitor numbers drop. If you travel then, go at opening time and plan to leave by late morning. The monsoon, from July to September, brings green gardens, humid air and dramatic skies.",
        ],
        image: "taj-front",
        alt: "The Taj Mahal seen along its central pool on a clear day",
      },
      {
        heading: "Choose the hour",
        paragraphs: [
          "Sunrise remains the favourite hour for good reason: soft light, cooler air and fewer people. The marble moves from pearl-grey to pale gold in the first half hour, and the main platform is at its quietest.",
          "Late afternoon is the second-best choice. The crowds thin, the light turns warm and the sandstone mosque beside the tomb glows red.",
        ],
        image: "taj-reflection",
        alt: "The Taj Mahal reflected in the long pool at first light",
      },
      {
        heading: "Plan around Friday",
        paragraphs: [
          "The Taj Mahal is closed to general visitors on Fridays. If your trip falls across a Friday, spend that day at Agra Fort, Itimad-ud-Daulah and Mehtab Bagh, and see the Taj on the days either side.",
          "For a view without any queue at all, Mehtab Bagh, the garden across the Yamuna, looks straight at the tomb and is open on Fridays too.",
        ],
        image: "taj-mehtab",
        alt: "The Taj Mahal seen across the Yamuna river from Mehtab Bagh",
      },
    ],
  },
  {
    slug: "how-many-days-golden-triangle",
    title: "How Many Days Do You Need for the Golden Triangle?",
    excerpt: "Four days works. Five is better. Seven lets you stop rushing. Here is the logic.",
    category: "Planning",
    image: "amber",
    sections: [
      {
        heading: "Four days: the minimum that works",
        paragraphs: [
          "Four days is the shortest plan that avoids feeling like a blur: one day for Delhi, one for Agra, a travel day to Jaipur and a half day in the Pink City. You see the headline monuments and little else.",
        ],
        image: "india-gate-hd",
        alt: "India Gate in Delhi",
      },
      {
        heading: "Five days: room to breathe",
        paragraphs: [
          "Five days usually adds a full day in Jaipur, the city that most rewards extra time. Amber Fort, the City Palace and the old bazaars can then be seen without checking your watch.",
        ],
        image: "amber-hd",
        alt: "Amber Fort above Maota Lake near Jaipur",
      },
      {
        heading: "Seven days: slow it down",
        paragraphs: [
          "Seven days lets you add a food experience, a village stop or an unhurried morning in each city. If it is your first visit to India, a little slack is worth more than another monument.",
          "Distances are shorter than they look on a map, but roads are busy. Delhi to Agra is roughly three to four hours by car, and Agra to Jaipur about five, including a stop at Fatehpur Sikri on the way.",
        ],
        image: "fatehpur",
        alt: "The red sandstone courtyards of Fatehpur Sikri",
      },
    ],
  },
  {
    slug: "best-things-to-do-in-agra",
    title: "Best Things to Do in Agra",
    excerpt: "Beyond the Taj: a fort, a jewel-box tomb, river gardens and sweets worth the detour.",
    category: "Destinations",
    image: "agra-fort",
    sections: [
      {
        heading: "Agra Fort, properly",
        paragraphs: [
          "Agra Fort deserves a proper visit, not a rushed stop. It was the seat of Mughal power before Shah Jahan moved the capital to Delhi, and its red sandstone walls hold palaces, courts and a mosque of white marble.",
        ],
        image: "agra-fort-gate",
        alt: "A gateway of Agra Fort in red sandstone",
      },
      {
        heading: "The Baby Taj and the river gardens",
        paragraphs: [
          "Itimad-ud-Daulah, sometimes called the Baby Taj, is smaller and quieter, with remarkable marble inlay that came before the Taj Mahal's own. Mehtab Bagh offers the Taj across the river, and it is at its best in the last hour of daylight.",
        ],
        image: "itimad-hd",
        alt: "The marble tomb of Itimad-ud-Daulah",
      },
      {
        heading: "Sweets and bazaars",
        paragraphs: [
          "Try petha, Agra's translucent sweet, and wander the old bazaars for a view of daily city life. Ask your guide to take you to a family workshop where marble inlay is still cut and set by hand.",
        ],
        image: "taj-side",
        alt: "The Taj Mahal and its mosque seen from the side",
      },
    ],
  },
  {
    slug: "delhi-to-agra-travel-guide",
    title: "Delhi to Agra Travel Guide",
    excerpt: "Car, train or tour: the realistic options, times and trade-offs.",
    category: "Getting around",
    image: "india-gate",
    sections: [
      {
        heading: "By private car",
        paragraphs: [
          "On the Yamuna Expressway the drive of about 200 kilometres usually takes three to four hours. A private car is the most flexible option: you leave when you like, stop where you like, and add Mathura, Vrindavan or a roadside breakfast on the way.",
        ],
        image: "vishram-ghat",
        alt: "Vishram Ghat on the Yamuna at Mathura",
      },
      {
        heading: "By train",
        paragraphs: [
          "The fastest trains cover the distance in under two hours and cost less than a car, but they tie you to a timetable and to transfers at both stations. They suit a day trip for a solo traveller or a couple more than a family with luggage.",
        ],
        image: "red-fort-arcade",
        alt: "The arcade of the Red Fort in Delhi",
      },
      {
        heading: "Day trip or overnight",
        paragraphs: [
          "For a day trip, an early departure is essential, and you will see the Taj Mahal, Agra Fort and little more. For a more relaxed visit, stay overnight, see the Taj at sunrise and leave after breakfast.",
        ],
        image: "taj-hd",
        alt: "The Taj Mahal in morning light",
      },
    ],
  },
  {
    slug: "jaipur-in-2-days",
    title: "Jaipur in 2 Days",
    excerpt: "A balanced weekend: one day of forts and palaces, one day of bazaars and views.",
    category: "Itineraries",
    image: "hawa-mahal",
    sections: [
      {
        heading: "Day one: forts and palaces",
        paragraphs: [
          "Start at Amber Fort in the morning, before the heat and the crowds. Return to the city for lunch, then spend the afternoon at the City Palace, part of which is still the residence of Jaipur's royal family.",
          "Finish at the Hawa Mahal at golden hour, when the sandstone facade turns from rose to amber.",
        ],
        image: "amber-2",
        alt: "Amber Fort on its hill near Jaipur",
      },
      {
        heading: "Day two: bazaars and views",
        paragraphs: [
          "Begin at Jantar Mantar, the 18th-century open-air observatory whose giant instruments still read the time. Then spend a late morning in a block-printing workshop and the afternoon in the bazaars.",
        ],
        image: "jantar-mantar",
        alt: "The stone instruments of Jantar Mantar in Jaipur",
      },
      {
        heading: "Eat well",
        paragraphs: [
          "Take lunch breaks seriously. A Rajasthani thali, with dal baati churma, gatte ki sabzi and fresh breads, is a highlight, not an afterthought. End the second day with sunset above the city from one of the hill viewpoints.",
        ],
        image: "thali",
        alt: "A Rajasthani thali with several small dishes",
      },
    ],
  },
  {
    slug: "hidden-experiences-around-agra",
    title: "Hidden Experiences Around Agra",
    excerpt: "Fatehpur Sikri, riverside gardens and workshops most visitors miss.",
    category: "Hidden gems",
    image: "fatehpur-2",
    sections: [
      {
        heading: "Fatehpur Sikri",
        paragraphs: [
          "Fatehpur Sikri, about 40 kilometres from Agra, was a capital for only about fifteen years yet remains astonishingly complete. Walk the courtyards and pavilions as you would in a palace that has only just been left.",
        ],
        image: "fatehpur",
        alt: "Courtyards and pavilions at Fatehpur Sikri",
      },
      {
        heading: "An hour with an inlay artist",
        paragraphs: [
          "Spend an hour with a marble-inlay artist and you will understand how the flowers of the Taj Mahal were made: tiny pieces of semi-precious stone, cut to shape and set into marble one at a time.",
        ],
        image: "itimad",
        alt: "Marble inlay work at the tomb of Itimad-ud-Daulah",
      },
      {
        heading: "Mehtab Bagh at sunset",
        paragraphs: [
          "Mehtab Bagh at sunset is quiet, free of crowds and one of the most beautiful viewpoints in the region. Go in the last hour of daylight and stay while the light fades.",
        ],
        image: "taj-mehtab",
        alt: "The Taj Mahal across the river from Mehtab Bagh",
      },
    ],
  },
  {
    slug: "agra-fort-guide",
    title: "Agra Fort: A Visitor's Guide",
    excerpt: "Red sandstone ramparts, marble palaces and the room with a view of the Taj.",
    category: "Destinations",
    image: "agra-fort-moat",
    sections: [
      {
        heading: "A fortress that became a palace",
        paragraphs: [
          "Agra Fort was rebuilt in red sandstone by the emperor Akbar from 1565 and grew over the next two reigns from a military stronghold into a palace city. It is a UNESCO World Heritage Site, and its walls stretch for about two and a half kilometres along the Yamuna.",
        ],
        image: "agra-fort-moat",
        alt: "The walls and moat of Agra Fort",
      },
      {
        heading: "Marble and a view",
        paragraphs: [
          "Shah Jahan, Akbar's grandson, added the white marble pavilions, including the Moti Masjid and the Musamman Burj. From the Musamman Burj the Taj Mahal is visible down the river, and it is said that Shah Jahan spent his last years here looking at it.",
        ],
        image: "agra-fort-gate",
        alt: "A red sandstone gate at Agra Fort",
      },
      {
        heading: "How to see it",
        paragraphs: [
          "Allow at least two hours. Go in the morning, when the sandstone is cool and the light is good for photographs, and ask your guide to follow the route through the Diwan-i-Am, the Diwan-i-Khas and the private apartments so the story follows the walls.",
        ],
        image: "taj-hd",
        alt: "The Taj Mahal, visible from Agra Fort along the river",
      },
    ],
  },
  {
    slug: "fatehpur-sikri-guide",
    title: "Fatehpur Sikri: The City That Was Left Behind",
    excerpt: "Akbar's red sandstone capital, and why you should see it on the way to Jaipur.",
    category: "Destinations",
    image: "fatehpur-2",
    sections: [
      {
        heading: "A capital built in a decade",
        paragraphs: [
          "Akbar built Fatehpur Sikri from 1571, to honour the Sufi saint Salim Chishti who had foretold the birth of his heir. It served as the Mughal capital for only about fifteen years. Water supply is the reason most often given for why the court moved on.",
        ],
        image: "fatehpur",
        alt: "The red sandstone courtyards of Fatehpur Sikri",
      },
      {
        heading: "What to see",
        paragraphs: [
          "The royal complex holds Akbar's palaces, the open Diwan-i-Khas and a courtyard laid out as a giant board for the game of pachisi. The Jama Masjid beside it is one of the largest mosques in India, and within its courtyard sits the white marble tomb of Salim Chishti.",
          "The Buland Darwaza, the main gate to the mosque, rises about 54 metres and is among the tallest gateways in the world.",
        ],
        image: "fatehpur-2",
        alt: "Pavilions inside the royal complex at Fatehpur Sikri",
      },
      {
        heading: "Fitting it into your route",
        paragraphs: [
          "Fatehpur Sikri lies about 40 kilometres from Agra, on the road toward Jaipur, so it is easily added to a Golden Triangle drive. Allow two to three hours. Your guide is worth having: without one the complex is a maze of similar-looking courts.",
        ],
        image: "amber-hd",
        alt: "Amber Fort near Jaipur, the next stop on the road west",
      },
    ],
  },
  {
    slug: "jaipur-bazaars-and-block-printing",
    title: "Jaipur's Bazaars and the Art of Block Printing",
    excerpt: "Where to shop, what to look for and how a hand-printed cloth is made.",
    category: "Experiences",
    image: "jaipur-bazaar",
    sections: [
      {
        heading: "The Pink City",
        paragraphs: [
          "The old city of Jaipur was painted pink in 1876 to welcome the Prince of Wales, and the colour has been kept ever since. Its bazaars follow the straight, gridded streets laid out when the city was founded in 1727.",
        ],
        image: "jaipur-street",
        alt: "A street in the old city of Jaipur",
      },
      {
        heading: "Where to shop",
        paragraphs: [
          "Johari Bazaar is known for jewellery and gemstones, and Bapu Bazaar for textiles, shoes and souvenirs. Go in the late afternoon, when the heat eases, and let your guide introduce you to shops where the family has been working for generations.",
        ],
        image: "jaipur-bazaar",
        alt: "Shops and stalls in a Jaipur bazaar",
      },
      {
        heading: "How block printing works",
        paragraphs: [
          "Block printing is a Rajasthani craft centred on the villages of Sanganer and Bagru. A craftsman carves a pattern into a wooden block, dips it in dye and presses it onto cloth, repeating the print by hand. A workshop visit lets you try a block yourself and see why no two cloths are exactly alike.",
        ],
        image: "hawa-mahal-hd",
        alt: "The Hawa Mahal, a landmark of the old city",
      },
    ],
  },
  {
    slug: "delhi-in-one-day",
    title: "Delhi in One Day",
    excerpt: "Old Delhi in the morning, tombs and towers at midday, grand avenues at dusk.",
    category: "Itineraries",
    image: "humayun-hd",
    sections: [
      {
        heading: "Morning: Old Delhi",
        paragraphs: [
          "Begin at the Jama Masjid, built by Shah Jahan and completed in 1656, and climb a minaret for the view over the old city. Then take a cycle rickshaw into the lanes of Chandni Chowk, where food stalls, spice sellers and sweet shops have traded for centuries.",
        ],
        image: "jama-masjid",
        alt: "The Jama Masjid in Old Delhi",
      },
      {
        heading: "Midday: tombs and towers",
        paragraphs: [
          "Humayun's Tomb, the garden tomb from the 1560s and 1570s, is a calm place and a forerunner of the Taj Mahal. Afterward drive to the Qutub Minar, a brick tower of about 73 metres begun at the end of the 12th century.",
        ],
        image: "humayun-hd",
        alt: "Humayun's Tomb in its garden",
      },
      {
        heading: "Late afternoon: New Delhi",
        paragraphs: [
          "Finish with the broad avenues of Lutyens' Delhi, past the Parliament and the Rashtrapati Bhavan, to India Gate, the 42-metre war memorial that glows in the evening. If your day runs late, the same circuit by night is a gentler way to see the capital.",
        ],
        image: "india-gate-night",
        alt: "India Gate floodlit at night",
      },
    ],
  },
  {
    slug: "temple-and-mosque-etiquette",
    title: "Temple and Mosque Etiquette in India",
    excerpt: "What to wear, when to take your shoes off and how to photograph respectfully.",
    category: "Planning",
    image: "banke-bihari",
    sections: [
      {
        heading: "What to wear",
        paragraphs: [
          "Cover your shoulders and knees at temples, mosques and gurdwaras. A light scarf or shawl is useful for both men and women, and lets you cover your head where it is required, as at Gurudwara Bangla Sahib in Delhi.",
        ],
        image: "prem-mandir",
        alt: "The white marble Prem Mandir in Vrindavan",
      },
      {
        heading: "Shoes and entry",
        paragraphs: [
          "Remove your shoes before entering. Most sites have a shoe-keeping counter, and socks are fine on marble floors that get hot in the sun. Some inner sanctums are open only to worshippers, so follow your guide's lead.",
        ],
        image: "jama-masjid",
        alt: "Worshippers and visitors at the Jama Masjid",
      },
      {
        heading: "Photographs",
        paragraphs: [
          "Rules on photography differ from place to place. Look for signs, ask before photographing people at prayer, and keep your camera away in inner shrines. A guide will tell you where pictures are welcome.",
        ],
        image: "vishram-ghat",
        alt: "Pilgrims at Vishram Ghat on the Yamuna",
      },
    ],
  },
  {
    slug: "mandawa-painted-havelis",
    title: "Mandawa and the Painted Havelis of Shekhawati",
    excerpt: "An open-air gallery of frescoes in Rajasthan's merchant towns.",
    category: "Hidden gems",
    image: "mandawa",
    sections: [
      {
        heading: "Merchant towns, painted walls",
        paragraphs: [
          "The Shekhawati region of northern Rajasthan grew rich in the 18th and 19th centuries from trade, and its merchant families spent that wealth on havelis, mansions whose courtyards and facades are covered in hand-painted frescoes.",
        ],
        image: "mandawa",
        alt: "A painted haveli in Mandawa",
      },
      {
        heading: "What the paintings show",
        paragraphs: [
          "The frescoes show gods and epics, hunting scenes and royal processions, and, in later years, trains, cars and even early aeroplanes, as the merchants recorded the changing world. Walking Mandawa's lanes is like moving through an open-air gallery.",
        ],
        image: "amber-hd",
        alt: "Amber Fort near Jaipur, the usual starting point for a Rajasthan journey",
      },
      {
        heading: "Adding Mandawa to a trip",
        paragraphs: [
          "Mandawa sits about four hours by road from Jaipur. It fits well as an extension to the Golden Triangle, giving a taste of village Rajasthan and a very different pace from the big cities.",
        ],
        image: "jaisalmer",
        alt: "Jaisalmer Fort in the Thar desert, further west",
      },
    ],
  },
];

const words = (a: Raw) => [a.excerpt, ...a.sections.flatMap((s) => [s.heading, ...s.paragraphs])].join(" ").split(/\s+/).length;

export const articles: Article[] = raw.map((a) => ({ ...a, readMinutes: Math.max(2, Math.ceil(words(a) / 200)) }));
