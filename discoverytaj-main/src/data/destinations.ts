import type { Destination } from "./types";

export const destinations: Destination[] = [
  {
    id: "delhi",
    name: "Delhi",
    blurb: "Where India's history meets its vibrant present.",
    image: "hero-red-fort",
    experiences: 14,
    attractions: ["Red Fort", "Humayun's Tomb", "Qutub Minar", "India Gate", "Chandni Chowk"],
  },
  {
    id: "agra",
    name: "Agra",
    blurb: "Home of the timeless Taj Mahal.",
    image: "taj-front",
    experiences: 11,
    attractions: ["Taj Mahal", "Agra Fort", "Itimad-ud-Daulah", "Mehtab Bagh"],
  },
  {
    id: "jaipur",
    name: "Jaipur",
    blurb: "The Pink City of royal heritage.",
    image: "hawa-mahal-hd",
    experiences: 13,
    attractions: ["Amber Fort", "City Palace", "Hawa Mahal", "Jantar Mantar"],
  },
  {
    id: "fatehpur-sikri",
    name: "Fatehpur Sikri",
    blurb: "A Mughal capital frozen in red sandstone.",
    image: "fatehpur",
    experiences: 4,
    attractions: ["Buland Darwaza", "Jama Masjid", "Panch Mahal"],
  },
  {
    id: "mathura-vrindavan",
    name: "Mathura & Vrindavan",
    blurb: "Temples, ghats and the living culture of Braj.",
    image: "prem-mandir",
    experiences: 6,
    attractions: ["Prem Mandir", "Banke Bihari Temple", "Vishram Ghat"],
  },
];

export const destinationById = Object.fromEntries(destinations.map((d) => [d.id, d])) as Record<
  Destination["id"],
  Destination
>;
