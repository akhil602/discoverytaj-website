export const site = {
  name: "Discovery Taj",
  /** Canonical origin: the live site and its old sitemap use the www host. */
  url: "https://www.discoverytaj.com",
  tagline: "Imagine India. We'll Design the Journey.",
  description:
    "Premium Golden Triangle, day and private tours across Agra, Delhi and Jaipur, planned with an AI-powered trip planner.",
  /** Business contact details, as published by Discovery Taj and confirmed by the site owner. */
  email: "info@discoverytaj.com",
  alternateEmail: "indiadiscoverytaj@gmail.com",
  phone: "+91 9997783182",
  /** WhatsApp chat number (country code + number, digits only). Same number as the primary phone (concierge line). */
  whatsapp: "919997783182",
  alternatePhone: "+91 7895615836",
  address: "38D|P5, Saraswati Vihar, Sewla, Gwalior Road, Agra 282001, Uttar Pradesh, India",
  /** Google Maps listing for the Agra office, and its embeddable view of the same pin. */
mapUrl: "https://maps.app.goo.gl/3nMz8FZPmAf7wb2h9",
mapEmbed: "https://maps.google.com/maps?q=27.1554224,78.0605238&z=16&output=embed",
/** Second Agra office, as published on the live contact page. */
  corporateOffice: "Shop No. 7, 2nd Floor, Prerna Plaza, opposite Courtyard by Marriott, near Trident Hotel, Fatehabad Road, Agra, India",
  /** Offices named on the live About page. Only the Australian office has an address. */
  associateOffices: ["172 Railway, Taperoo, South Australia 5027 (Adelaide, Australia)"],
  /** Public TripAdvisor listing named on the reference website. */
  tripadvisor: "https://www.tripadvisor.in/Attraction_Review-g297683-d10202899-Reviews-Discovery_Taj-Agra_Agra_District_Uttar_Pradesh.html",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/DiscoveryTaj/", icon: "facebook" },
    { label: "Instagram", href: "https://www.instagram.com/hariom_talks", icon: "instagram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hariom-sharma-84ab0b19/", icon: "linkedin" },
    { label: "X", href: "https://twitter.com/TajDiscovery", icon: "x" },
  ],
} as const;

export const nav = {
  primary: [
    {
      label: "Tours",
      href: "/tours/",
      children: [
        { label: "All tours", href: "/tours/", desc: "Browse every journey", icon: "compass" },
        { label: "Golden Triangle", href: "/tours/?category=golden-triangle", desc: "Delhi, Agra, Jaipur and extensions", icon: "landmark" },
        { label: "Rajasthan", href: "/tours/?category=rajasthan", desc: "Forts, palaces and desert towns", icon: "castle" },
        { label: "Same-day tours", href: "/tours/?category=day-tour", desc: "Agra, Delhi and Jaipur in a day", icon: "sun" },
        { label: "Wildlife safaris", href: "/tours/?category=wildlife", desc: "Tigers, lions and national parks", icon: "paw" },
      ],
      cta: { label: "Design a custom journey", desc: "Tell us what you love and we'll plan it", href: "/ai-trip-planner/" },
    },
    {
      label: "Services",
      href: "/services/",
      children: [
        { label: "Car rental", href: "/services/car-rental/", desc: "Cars, SUVs, Tempo Travellers, coaches", icon: "car" },
        { label: "Hotel booking", href: "/services/hotel-booking/", desc: "Budget to luxury", icon: "bed" },
        { label: "Tour guide", href: "/services/tour-guide/", desc: "Travel experts across India", icon: "map" },
        { label: "Tour escort", href: "/services/tour-escort/", desc: "Individuals, groups, corporate", icon: "users" },
        { label: "Ground handling", href: "/services/ground-handling/", desc: "Agra ground services", icon: "handshake" },
      ],
      cta: { label: "Not sure what you need?", desc: "Talk to our team", href: "/contact/" },
    },
    {
      label: "Explore",
      href: "/destinations/",
      children: [
        { label: "Golden Triangle", href: "/golden-triangle/", desc: "The classic Delhi, Agra, Jaipur circuit", icon: "landmark" },
        { label: "Day tours", href: "/day-tours/", desc: "Hotel pick-up, back by evening", icon: "sun" },
        { label: "Destinations", href: "/destinations/", desc: "Agra, Delhi, Jaipur and beyond", icon: "pin" },
        { label: "Experiences", href: "/experiences/", desc: "Heritage, food, sunrise and more", icon: "sparkles" },
        { label: "Gallery", href: "/gallery/", desc: "India in pictures", icon: "image" },
        { label: "Journal", href: "/journal/", desc: "Practical guides and ideas", icon: "book" },
      ],
      cta: { label: "Not sure where to start?", desc: "Match a tour in three quick questions", href: "/ai-trip-planner/#travel-match" },
    },
    { label: "About Us", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

export const footerLinks = {
  explore: [
    { label: "Home", href: "/" },
    { label: "Tours", href: "/tours/" },
    { label: "Golden Triangle", href: "/golden-triangle/" },
    { label: "Day Tours", href: "/day-tours/" },
    { label: "Destinations", href: "/destinations/" },
    { label: "Experiences", href: "/experiences/" },
    { label: "Gallery", href: "/gallery/" },
    { label: "Journal", href: "/journal/" },
  ],
  services: [
    { label: "Car rental", href: "/services/car-rental/" },
    { label: "Hotel booking", href: "/services/hotel-booking/" },
    { label: "Tour guide", href: "/services/tour-guide/" },
    { label: "Tour escort", href: "/services/tour-escort/" },
    { label: "Ground handling", href: "/services/ground-handling/" },
  ],
  destinations: [
    { label: "Agra", href: "/destinations/agra/" },
    { label: "Delhi", href: "/destinations/delhi/" },
    { label: "Jaipur", href: "/destinations/jaipur/" },
    { label: "Mathura & Vrindavan", href: "/destinations/mathura-vrindavan/" },
    { label: "Fatehpur Sikri", href: "/destinations/fatehpur-sikri/" },
  ],
  company: [
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
    { label: "FAQs", href: "/faqs/" },
    { label: "Terms", href: "/terms/" },
    { label: "Privacy Policy", href: "/privacy/" },
  ],
} as const;
