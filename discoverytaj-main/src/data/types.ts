import type { ImageKey } from "@/config/images";

export type DestinationId =
  | "delhi"
  | "agra"
  | "jaipur"
  | "fatehpur-sikri"
  | "mathura-vrindavan";

export type TravelStyle =
  | "budget"
  | "comfort"
  | "luxury"
  | "cultural"
  | "adventure"
  | "family"
  | "romantic"
  | "private";

export type Interest =
  | "history"
  | "architecture"
  | "food"
  | "culture"
  | "photography"
  | "spirituality"
  | "shopping"
  | "adventure";

export type TourCategory = "golden-triangle" | "rajasthan" | "day-tour" | "ladakh" | "wildlife" | "city" | "spiritual" | "private";

export interface ItineraryStop {
  label: string; // "Day 1" or "05:30"
  title: string;
  summary: string;
  stops: string[];
  /** Drive/transfer distance or time for the day, only where published. */
  distance?: string;
  meals?: string;
  stay?: string;
}

export interface Tour {
  slug: string;
  title: string;
  route: string; // "Delhi · Agra · Jaipur"
  destinations: DestinationId[];
  category: TourCategory;
  days: number; // 1 for day tours
  durationLabel: string;
  styles: TravelStyle[];
  interests: Interest[];
  /** USD per person. Omitted when no price is published: the tour is then quote-only. Never invent a value. */
  priceFrom?: number;
  /** Aggregate rating, only where a verifiable review source exists. */
  rating?: number;
  reviews?: number;
  /** Ordered place names visited (free text, may include places outside the DestinationId filter list). */
  places?: string[];
  /** Short factual notes about the source (e.g. an inconsistency between listing and itinerary). Not shown to visitors. */
  sourceNotes?: string[];
  summary: string;
  description: string;
  tags: string[];
  highlights: string[];
  image: ImageKey;
  /** Optional three-photo diagonal collage shown on the tour card instead of `image` (left → right). */
  collage?: [ImageKey, ImageKey, ImageKey];
  gallery: ImageKey[];
  itinerary: ItineraryStop[];
  included: string[];
  excluded: string[];
  important: string[];
  featured?: boolean;
}

export interface HeritageHotel {
  id: string;
  name: string;
  /** Short client-approved description. Omit until supplied. */
  blurb?: string;
  image: ImageKey;
  /** Reserved slot: never rendered. Fill in the details and delete this flag once the client supplies the hotel. */
  placeholder?: boolean;
}

export interface Destination {
  id: DestinationId;
  name: string;
  blurb: string;
  image: ImageKey;
  experiences: number;
  attractions: string[];
}

export interface Experience {
  id: string;
  /** Short pillar label, e.g. "Sunrise". */
  title: string;
  headline: string;
  /** Experiential copy shown on the card. */
  blurb: string;
  image: ImageKey;
  interest: Interest;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  image: ImageKey;
  body: string[];
}

export interface Testimonial {
  name: string;
  country: string;
  rating: number;
  quote: string;
  tour: string;
}

export interface Faq {
  q: string;
  a: string;
}
