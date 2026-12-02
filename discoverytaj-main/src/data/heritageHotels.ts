import type { HeritageHotel } from "./types";

/**
 * Heritage hotel portfolio. Hotel Vijay Niwas Palace leads.
 * Placeholder slots are never rendered: when the client supplies a hotel, fill one in
 * (name, blurb, image) and delete `placeholder`, or append a new record.
 */
export const heritageHotels: HeritageHotel[] = [
  { id: "vijay-niwas-palace", name: "Hotel Vijay Niwas Palace", image: "city-palace" },
  { id: "heritage-slot-2", name: "To be announced", image: "mandawa", placeholder: true },
  { id: "heritage-slot-3", name: "To be announced", image: "amber", placeholder: true },
  { id: "heritage-slot-4", name: "To be announced", image: "udaipur", placeholder: true },
];

export const liveHeritageHotels = heritageHotels.filter((h) => !h.placeholder);
