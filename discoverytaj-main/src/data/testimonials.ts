import type { ImageKey } from "@/config/images";

/**
 * Guest reviews from the Discovery Taj Tripadvisor listing, shown under the homepage hero.
 * Text is a short excerpt of what the guest wrote; "Read review" opens the full review on Tripadvisor.
 * The photo is Discovery Taj's own picture of the tour reviewed, not the guest's upload.
 */
export interface TripadvisorReview {
  name: string;
  /** Where the guest is from, when Tripadvisor shows it. */
  from?: string;
  /** Month and year the review was written. */
  written: string;
  rating: 5;
  title: string;
  excerpt: string;
  /** True when the excerpt is the guest's own words; false when it is our one-line summary of the review. */
  quoted: boolean;
  tour: string;
  image: ImageKey;
  href: string;
}

export const tripadvisorReviews: TripadvisorReview[] = [
  {
    name: "LeeDSimo",
    from: "Wigan, United Kingdom",
    written: "May 2026",
    rating: 5,
    title: "Well organised luxury sunrise tour of the Taj Mahal",
    excerpt: "Everything was extremely well organised right from our initial pick up.",
    quoted: true,
    tour: "Private Agra Tour with Taj Mahal",
    image: "hero-taj-sunrise",
    href: "https://www.tripadvisor.in/ShowUserReviews-g304551-d15846057-r1059229270-Private_Agra_Tour_with_Taj_Mahal_Ex_Delhi-New_Delhi_National_Capital_Territory.html",
  },
  {
    name: "Nigel M",
    from: "United Kingdom",
    written: "April 2026",
    rating: 5,
    title: "Life time experience visiting the Taj at sunrise",
    excerpt: "Superb care and good service from the host and guide would certainly recommend them.",
    quoted: true,
    tour: "Private Agra Tour with Taj Mahal",
    image: "taj-front",
    href: "https://www.tripadvisor.in/ShowUserReviews-g304551-d15846057-r1056738933-Private_Agra_Tour_with_Taj_Mahal_Ex_Delhi-New_Delhi_National_Capital_Territory.html",
  },
  {
    name: "Jean G",
    written: "November 2025",
    rating: 5,
    title: "Great driver and guide",
    excerpt: "A two-day Agra trip, praised for its driver and guide.",
    quoted: false,
    tour: "Discovery Taj, Agra",
    image: "agra-fort",
    href: "https://www.tripadvisor.in/ShowUserReviews-g297683-d10202899-r1037553352-Discovery_Taj-Agra_Agra_District_Uttar_Pradesh.html",
  },
];