/**
 * Old tour URLs that no longer exist, and the live page that replaces each. The site is a static export, so a server
 * redirect is not available: each old URL is built as a small page that sends visitors (and search engines) to the new one.
 */
const ROYAL = "/tours/royal-rajasthan-18-days/";
const TOURS = "/tours/";
const TRIANGLE = "/golden-triangle/";

export const tourRedirects: Record<string, string> = {
  // Ladakh and Kashmir are no longer offered.
  "journey-to-ladakh": TOURS,
  "srinagar-to-ladakh": TOURS,
  "ladakh-to-kashmir": TOURS,
  "manali-to-srinagar-via-ladakh": TOURS,
  "magical-ladakh": TOURS,
  // Royal and Rural Rajasthan merged into one tour.
  "rural-rajasthan-18-days": ROYAL,
  "exotic-rajasthan-14-days": ROYAL,
  "golden-triangle-with-rajasthan": ROYAL,
  // Renamed: it was never a Golden Triangle tour.
  "golden-triangle-with-wildlife-india": "/tours/bandhavgarh-kanha-wildlife-tour/",
  // Golden Triangle extensions that were retired.
  "golden-triangle-with-ajmer-pushkar": TRIANGLE,
  "golden-triangle-with-jodhpur": TRIANGLE,
  "golden-triangle-with-haridwar": TRIANGLE,
  "golden-triangle-with-orchha-khajuraho": TRIANGLE,
  "golden-triangle-with-bharatpur": TRIANGLE,
  "golden-triangle-with-chambal": TRIANGLE,
};
