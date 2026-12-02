import type { DestinationId, Tour, TravelStyle } from "./types";

/**
 * One place decides which destination and travel-style filters a tour appears under, so the Tours filters, the
 * homepage search and the destination pages all agree. Everything is read from the tour's own content; nothing is
 * entered by hand per tour. Add a keyword here, not a tag on a tour, when a place or style is missing.
 */

const DESTINATION_WORDS: Record<DestinationId, RegExp> = {
  delhi: /\b(delhi|india gate|red fort|humayun|qutub|chandni chowk|jama masjid|lotus temple|rashtrapati|bangla sahib)/i,
  agra: /\b(agra|taj mahal|itimad|itmad|mehtab|sikandra)/i,
  jaipur: /\b(jaipur|amber fort|hawa mahal|jantar mantar|nahargarh|jaigarh)/i,
  "fatehpur-sikri": /\bfatehpur/i,
  "mathura-vrindavan": /\b(mathura|vrindavan|govardhan|banke bihari)/i,
};

/** Style cues. "head" is the title and summary only; "body" adds the description, tags and highlights. Inclusions are never read: they are the same boilerplate on every tour. */
const STYLE_WORDS = {
  luxuryHead: /\b(luxury|boutique|heritage stay|signature)\b/i,
  luxuryBody: /\b(luxury|5[- ]?star|five[- ]star|boutique|heritage (stay|hotel)|palace (hotel|stay))\b/i,
  // Plainer, shared or public-transport journeys. Never a price: no prices are published.
  budget: /\b(budget|economy|by train|express train|gatimaan|shared|street.?food|walking tour|standard hotel|3[- ]?star)\b/i,
  cultural: /\b(heritage|haveli|havelis|fresco|history|historic|museum|artisan|walking)\b/i,
  adventure: /\b(safari|trek|trekking|jeep|camel|off.?road|rafting|dunes|tuk.?tuk|high.?pass)\b/i,
  family: /\b(family|families|kids|children|child)\b/i,
  romantic: /\b(romantic|honeymoon|couple|couples|sunset|candle|lake pichola|lake palace)\b/i,
  romanticTitle: /\b(romantic|honeymoon|sunrise|sunset|night view)\b/i,
  private: /\b(private|chauffeur|personali[sz]ed|bespoke|exclusive)\b/i,
} as const;

/** Tours the client describes as a premium stay or service, whose copy does not use the word. */
const PREMIUM = new Set(["private-taj-mahal-tour-from-delhi", "udaipur-jawai-jodhpur-6-days"]);

function head(t: Tour) {
  return `${t.title} \n ${t.summary}`;
}
function body(t: Tour) {
  return `${head(t)} \n ${t.description} \n ${t.tags.join(" ")} \n ${t.highlights.join(" ")}`;
}

function visited(t: Tour) {
  return [t.title, t.route, (t.places ?? []).join(" "), t.itinerary.map((s) => `${s.title} ${s.stops.join(" ")}`).join(" ")].join(" \n ");
}
/** Destination filter ids a tour covers, read from the places it visits. */
export function classifyDestinations(t: Tour): DestinationId[] {
  const text = visited(t);
  return (Object.keys(DESTINATION_WORDS) as DestinationId[]).filter((id) => DESTINATION_WORDS[id].test(text));
}

/** Travel styles a tour fits, read from its own content and shape. A style is only given when the tour earns it, so each filter narrows the list. */
export function classifyStyles(t: Tour): TravelStyle[] {
  const h = head(t);
  const b = body(t);
  const wild = t.category === "wildlife" || t.category === "ladakh";
  const classic = ["golden-triangle", "rajasthan", "city", "spiritual", "day-tour"].includes(t.category);
  const out = new Set<TravelStyle>();

  // "Royal" counts only in a title (Royal Rajasthan); in running copy it describes monuments, not the stay.
  const luxury = STYLE_WORDS.luxuryHead.test(h) || STYLE_WORDS.luxuryBody.test(b) || /\broyal\b/i.test(t.title) || PREMIUM.has(t.slug);
  const budget = !luxury && STYLE_WORDS.budget.test(b);
  if (luxury) out.add("luxury");
  if (budget) out.add("budget");
  else out.add("comfort");
  if ((classic && !wild) || STYLE_WORDS.cultural.test(h)) out.add("cultural");
  if (wild || STYLE_WORDS.adventure.test(b)) out.add("adventure");
  if (STYLE_WORDS.family.test(b) || (!wild && classic && t.days <= 5)) out.add("family");
  if (STYLE_WORDS.romantic.test(b) || STYLE_WORDS.romanticTitle.test(t.title) || luxury) out.add("romantic");
  if (STYLE_WORDS.private.test(b) || t.category === "private" || luxury) out.add("private");
  return [...out];
}
export function withTaxonomy(t: Tour): Tour {
  return { ...t, destinations: classifyDestinations(t), styles: classifyStyles(t) };
}
