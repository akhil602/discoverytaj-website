export const site = {
  name: "Discovery Taj",
  tagline: "Imagine India. We'll Design the Journey.",
  description:
    "Premium Golden Triangle, day and private tours across Agra, Delhi and Jaipur, planned with an AI-powered trip planner.",
  /** Business contact details, as published by Discovery Taj and confirmed by the site owner. */
  email: "info@discoverytaj.com",
  alternateEmail: "indiadiscoverytaj@gmail.com",
  phone: "+91 78956 15836",
  /** WhatsApp chat number (country code + number, digits only). Uses the primary mobile number; change if a different WhatsApp number is preferred. */
  whatsapp: "917895615836",
  alternatePhone: "+91 98377 09602",
  address: "Shop No. 24, Neha Complex, Sewla Sarai, Gwalior Road, Agra 282001, Uttar Pradesh, India",
  /** Public TripAdvisor listing named on the reference website. */
  tripadvisor: "https://www.tripadvisor.in/Attraction_Review-g297683-d10202899-Reviews-Discovery_Taj_India-Agra_Agra_District_Uttar_Pradesh.html",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/DiscoveryTaj/", icon: "facebook" },
    { label: "X", href: "https://twitter.com/TajDiscovery", icon: "x" },
  ],
} as const;

export const nav = {
  primary: [
    { label: "Home", href: "/" },
    {
      label: "Tours",
      href: "/tours/",
      children: [
        { label: "All tours", href: "/tours/", desc: "Browse every journey" },
        { label: "Golden Triangle tours", href: "/tours/?category=golden-triangle", desc: "Delhi, Agra, Jaipur and extensions" },
        { label: "Rajasthan tours", href: "/tours/?category=rajasthan", desc: "Forts, palaces and desert towns" },
        { label: "Same-day tours", href: "/tours/?category=day-tour", desc: "Agra, Delhi and Jaipur in a day" },
        { label: "Leh Ladakh & Kashmir", href: "/tours/?category=ladakh", desc: "High passes, lakes and monasteries" },
        { label: "Wildlife safaris", href: "/tours/?category=wildlife", desc: "Tigers, lions and national parks" },
        { label: "Custom journeys", href: "/ai-trip-planner/", desc: "Designed around you" },
      ],
    },
    {
      label: "Services",
      href: "/services/",
      children: [
        { label: "Car rental", href: "/services/car-rental/", desc: "Cars, SUVs, Tempo Travellers, coaches" },
        { label: "Hotel booking", href: "/services/hotel-booking/", desc: "Budget to luxury" },
        { label: "Tour guide", href: "/services/tour-guide/", desc: "Travel experts across India" },
        { label: "Tour escort", href: "/services/tour-escort/", desc: "Individuals, groups, corporate" },
        { label: "Ground handling", href: "/services/ground-handling/", desc: "Agra ground services" },
      ],
    },
    { label: "Golden Triangle", href: "/golden-triangle/" },
    { label: "Day Tours", href: "/day-tours/" },
    { label: "About Us", href: "/about/" },
  ],
} as const;

export const footerLinks = {
  explore: [
    { label: "Home", href: "/" },
    { label: "Tours", href: "/tours/" },
    { label: "Golden Triangle", href: "/golden-triangle/" },
    { label: "Day Tours", href: "/day-tours/" },
    { label: "Experiences", href: "/experiences/" },
  ],
  services: [
    { label: "Car rental", href: "/services/car-rental/" },
    { label: "Hotel booking", href: "/services/hotel-booking/" },
    { label: "Tour guide", href: "/services/tour-guide/" },
    { label: "Tour escort", href: "/services/tour-escort/" },
    { label: "Ground handling", href: "/services/ground-handling/" },
  ],
  destinations: [
    { label: "Agra", href: "/tours/?destination=agra" },
    { label: "Delhi", href: "/tours/?destination=delhi" },
    { label: "Jaipur", href: "/tours/?destination=jaipur" },
    { label: "Mathura", href: "/tours/?destination=mathura-vrindavan" },
    { label: "Vrindavan", href: "/tours/?destination=mathura-vrindavan" },
    { label: "Fatehpur Sikri", href: "/tours/?destination=fatehpur-sikri" },
  ],
  company: [
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
    { label: "FAQs", href: "/faqs/" },
    { label: "Terms", href: "/terms/" },
    { label: "Privacy Policy", href: "/privacy/" },
  ],
} as const;
