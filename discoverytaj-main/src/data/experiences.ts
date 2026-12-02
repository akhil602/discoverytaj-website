import type { Experience } from "./types";

/** The six homepage pillars. Append a record to add a seventh. */
export const experiences: Experience[] = [
  {
    id: "sunrise",
    title: "Sunrise",
    headline: "Agra at First Light: Before the World Wakes",
    blurb: "Watch the Taj Mahal blush from pearl-grey to molten gold as the Yamuna mist lifts. Timed for the quietest, most luminous hour of the day, our sunrise experience lets you stand in near-silence before history's greatest monument to love.",
    image: "hero-taj-sunrise",
    interest: "photography",
  },
  {
    id: "photography",
    title: "Photography",
    headline: "Frames of Royalty: Photography Expeditions Across Rajasthan & Agra",
    blurb: "Chasing golden hour across symmetrical Mughal gardens, bustling spice bazaars, stepwells, and sandstone ramparts. Guided by local insiders who know every hidden vantage point, secret rooftop, and beam of light across Agra and Rajasthan.",
    image: "abhaneri",
    interest: "photography",
  },
  {
    id: "shopping",
    title: "Shopping",
    headline: "Living Craft: Private Atelier & Bazaar Trails in Agra & Jaipur",
    blurb: "Bypass tourist traps for authentic encounters with master artisans. Watch sixth-generation inlay craftsmen set semi-precious stones into Agra marble, and explore Jaipur's storied workshops for hand-cut gemstones, block-printed textiles, and royal heritage crafts.",
    image: "jaipur-bazaar",
    interest: "shopping",
  },
  {
    id: "local-life",
    title: "Local Life",
    headline: "Beyond the Palaces: Authentic Village Life",
    blurb: "Slow down to the rhythm of rural India. Share masala chai in sun-drenched courtyards, watch village potters shape terracotta by hand, walk mustard-lined fields, and experience warm, unscripted hospitality far from the highway.",
    image: "chandni-chowk",
    interest: "culture",
  },
  {
    id: "royal",
    title: "Royal",
    headline: "Sleep in History: Handpicked Heritage Hotels",
    blurb: "Trade standard hotel corridors for candlelit courtyards, carved jharokha balconies, and aristocratic warmth. Featuring stays at Hotel Vijay Niwas Palace alongside a curated portfolio of royal residences.",
    image: "city-palace",
    interest: "architecture",
  },
  {
    id: "spiritual",
    title: "Spiritual",
    headline: "Sacred Echoes: Spiritual Journeys in Mathura & Vrindavan",
    blurb: "Step into the living devotion of Krishna's homeland. Wander ancient temple lanes alive with chant and temple bells, witness flower-strewn rituals, and watch thousands of flickering oil lamps drift across the Yamuna at dusk.",
    image: "banke-bihari",
    interest: "spirituality",
  },
];
