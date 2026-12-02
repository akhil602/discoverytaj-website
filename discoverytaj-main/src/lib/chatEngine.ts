import { site } from "@/config/site";
import { tours } from "@/data/tours";
import { services } from "@/data/services";
import { destinations } from "@/data/destinations";
import { generalFaqs } from "@/data/faqs";
import type { Interest, Tour, TourCategory } from "@/data/types";

/**
 * The website chat assistant. It runs entirely in the browser: no server and no AI service.
 * It understands a visitor's message with keyword rules, then answers from the same tour, service,
 * destination and FAQ data that the pages use, so replies match what the site says.
 * Discovery Taj publishes no prices, so the assistant never states one.
 */

export interface ChatLink {
  label: string;
  href: string;
}

export interface BotReply {
  text: string;
  tourSlugs: string[];
  followUps: string[];
  links: ChatLink[];
}

/** What the visitor has already told the assistant, so short follow-ups such as "what about 7 days?" make sense. */
export interface ChatMemory {
  days?: number;
  places?: string[];
  category?: TourCategory;
  interests?: Interest[];
}

export const CHAT_STARTERS = ["Suggest a 5-day trip from Delhi", "Best time to visit the Taj Mahal", "Rajasthan tour ideas", "Do you offer a car with driver?"];

export const GREETING = "Namaste! I can help with our tours, destinations, itineraries, car rental and how booking works. What are you planning?";

/* ───────────────────────── Vocabulary ───────────────────────── */

const CATEGORY_RULES: { cat: TourCategory; re: RegExp; label: string }[] = [
  { cat: "golden-triangle", re: /golden triangle|delhi.{0,14}agra.{0,14}jaipur/, label: "Golden Triangle" },
  { cat: "rajasthan", re: /rajasthan|desert|maharaja|royal rajasthan/, label: "Rajasthan" },
  { cat: "ladakh", re: /ladakh|\bleh\b|kashmir|himalaya|srinagar|pangong|nubra|manali|khardung/, label: "Ladakh and Kashmir" },
  { cat: "wildlife", re: /wildlife|safari|tiger|lion|leopard|national park|bird|kanha|tadoba|pench|bandhavgarh|ranthambore|\bgir\b|kerala wildlife/, label: "wildlife" },
  { cat: "day-tour", re: /same.?day|day tour|day trip|one.?day|\b1.?day\b|half.?day/, label: "same-day" },
  { cat: "spiritual", re: /spiritual|temple|pilgrim|mathura|vrindavan|haridwar|rishikesh|varanasi/, label: "spiritual" },
  { cat: "city", re: /city tour|city sightseeing/, label: "city" },
];

const INTEREST_RULES: { v: Interest; re: RegExp }[] = [
  { v: "photography", re: /photo|camera/ },
  { v: "history", re: /histor|heritage|fort|mughal|royal/ },
  { v: "food", re: /\bfood|cuisine|street food|eat|thali|cook/ },
  { v: "spirituality", re: /spiritual|temple|pilgrim|aarti/ },
  { v: "shopping", re: /shop|market|bazaar|craft/ },
  { v: "adventure", re: /adventure|trek|safari|offbeat/ },
  { v: "architecture", re: /architect/ },
  { v: "culture", re: /cultur|local life|festival/ },
];

const STOP = new Set("a an the and or of to in on for with from by at is are was be i we you me my our us it this that do does can could would should want need like plan trip tour tours days day suggest show tell about what which how any some please looking looking-for best good great nice more than less around into over under near".split(" "));

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s$.-]/g, " ").replace(/\s+/g, " ").trim();
const has = (q: string, re: RegExp) => re.test(q);
const words = (s: string) => norm(s).split(" ").filter((w) => w.length > 2 && !STOP.has(w));

/** Every place name any tour visits, longest first so "Pangong Lake" wins over "Lake". */
const PLACE_NAMES = [...new Set([...tours.flatMap((t) => t.places ?? []), ...destinations.map((d) => d.name)])]
  .map((p) => p.trim())
  .filter((p) => p.length > 3)
  .sort((a, b) => b.length - a.length);

function extractPlaces(q: string): string[] {
  const found: string[] = [];
  let rest = ` ${q} `;
  for (const p of PLACE_NAMES) {
    const k = norm(p);
    if (k && rest.includes(` ${k} `)) {
      found.push(p);
      rest = rest.replace(` ${k} `, " ");
    }
  }
  return found;
}

function extractDays(q: string): number | undefined {
  const m = q.match(/(\d{1,2})\s*(?:-|\s)?\s*(?:days?|nights?|d\b)/);
  if (m) {
    const n = Number(m[1]);
    return /night/.test(m[0]) ? n + 1 : n;
  }
  if (/\bweekend\b/.test(q)) return 2;
  if (/\b(a|one) week\b|\bweek\b/.test(q)) return 7;
  if (/two weeks|fortnight/.test(q)) return 14;
  if (/same.?day|one day|\ba day\b|single day|day trip/.test(q)) return 1;
  return undefined;
}

function extractCriteria(q: string): ChatMemory {
  const c: ChatMemory = {};
  const days = extractDays(q);
  if (days) c.days = days;
  const places = extractPlaces(q);
  if (places.length) c.places = places;
  // Look for the kind of trip without the length phrase, so "5-day trip" is not read as a "day trip".
  const kind = q.replace(/\d{1,2}\s*-?\s*(days?|nights?)/g, " ");
  const cat = CATEGORY_RULES.find((r) => has(kind, r.re));
  if (cat) c.category = cat.cat;
  else if (days === 1) c.category = "day-tour";
  const interests = INTEREST_RULES.filter((r) => has(q, r.re)).map((r) => r.v);
  if (interests.length) c.interests = interests;
  return c;
}

const isEmpty = (c: ChatMemory) => !c.days && !c.places?.length && !c.category && !c.interests?.length;

/* ───────────────────────── Tour matching ───────────────────────── */

function scoreTour(t: Tour, c: ChatMemory, kw: string[]): number {
  let s = 0;
  const haystack = norm([t.title, t.route, t.summary, ...(t.places ?? []), ...t.tags].join(" "));
  // Delhi is the start point of most tours, so naming it says little about what the visitor wants.
  for (const p of c.places ?? []) if (haystack.includes(norm(p))) s += /^delhi$/i.test(p) ? 1 : 4;
  if (c.category && t.category === c.category) s += 4;
  if (c.days) {
    const d = Math.abs(t.days - c.days);
    s += d === 0 ? 4 : d === 1 ? 2 : d === 2 ? 1 : d > 4 ? -2 : 0;
  }
  for (const i of c.interests ?? []) if (t.interests.includes(i)) s += 1.5;
  s += Math.min(3, kw.filter((w) => haystack.includes(w)).length * 0.5);
  return s;
}

function findTours(c: ChatMemory, kw: string[], limit = 3): { tour: Tour; score: number }[] {
  const ranked = tours
    .map((tour) => ({ tour, score: scoreTour(tour, c, kw) + (tour.featured ? 0.3 : 0) }))
    .filter((x) => x.score >= 3)
    .sort((a, b) => b.score - a.score);
  // When a length was asked for, a one-day tour is no answer to "7 days": keep it only if nothing closer exists.
  const near = c.days ? ranked.filter((x) => Math.abs(x.tour.days - c.days!) <= 3) : ranked;
  return (near.length ? near : ranked).slice(0, limit);
}

/** True when the tour satisfies every part of the request: the length, each named place and the kind of trip. */
function covers(t: Tour, c: ChatMemory): boolean {
  const hay = norm([t.title, t.route, ...(t.places ?? [])].join(" "));
  const named = (c.places ?? []).filter((p) => !/^delhi$/i.test(p));
  return (!c.days || t.days === c.days) && named.every((p) => hay.includes(norm(p))) && (!c.category || t.category === c.category);
}

function describe(c: ChatMemory): string {
  const cat = CATEGORY_RULES.find((r) => r.cat === c.category);
  const length = c.days ? (c.days === 1 ? "one-day" : `${c.days}-day`) : "";
  const kind = [length, cat && cat.cat !== "day-tour" ? cat.label : ""].filter(Boolean).join(" ");
  const named = (c.places ?? []).filter((p) => !/^delhi$/i.test(p));
  const where = named.length ? ` including ${named.slice(0, 3).join(", ")}` : "";
  const likes = c.interests?.length ? ` with a focus on ${c.interests.join(" and ")}` : "";
  const noun = `${kind ? `${kind} ` : ""}trip`;
  return `${/^[aeiou]/i.test(noun) && !/^one/i.test(noun) ? "an" : "a"} ${noun}${where}${likes}`;
}

/* ───────────────────────── Reply helpers ───────────────────────── */

const TEAM: ChatLink = { label: "Send an enquiry", href: "/contact/?intent=custom" };
const PLANNER: ChatLink = { label: "Try the AI Trip Planner demo", href: "/ai-trip-planner/" };

const reply = (text: string, o: Partial<Omit<BotReply, "text">> = {}): BotReply => ({ text, tourSlugs: o.tourSlugs ?? [], followUps: o.followUps ?? [], links: o.links ?? [] });
const faq = (re: RegExp) => generalFaqs.find((f) => re.test(f.q.toLowerCase()))?.a;

function tourDetail(t: Tour): BotReply {
  const days = t.itinerary
    .slice(0, 8)
    .map((d) => `${d.label}: ${d.title}`)
    .join("\n");
  const more = t.itinerary.length > 8 ? `\n…and ${t.itinerary.length - 8} more` : "";
  const inc = t.included.length ? `\n\nIncluded: ${t.included.slice(0, 4).join("; ")}.` : "";
  return reply(`${t.title} (${t.durationLabel}, ${t.route}).\n\n${days}${more}${inc}\n\nIt is a private journey, quoted personally after an enquiry.`, {
    tourSlugs: [t.slug],
    links: [{ label: "Full itinerary", href: `/tours/${t.slug}/` }, TEAM],
    followUps: ["What is included?", "Can it be customised?", "How do I book?"],
  });
}

/* ───────────────────────── Main entry ───────────────────────── */

export function answer(message: string, memory: ChatMemory = {}): { reply: BotReply; memory: ChatMemory } {
  const q = norm(message);
  const out = (r: BotReply, m: ChatMemory = memory) => ({ reply: r, memory: m });

  if (!q) return out(reply("Tell me where you'd like to go, for how long, or what you enjoy, and I'll suggest tours.", { followUps: CHAT_STARTERS }));

  /* Small talk */
  if (/^(hi|hello|hey|namaste|hola|good (morning|afternoon|evening))\b/.test(q) && q.split(" ").length <= 4) return out(reply(GREETING, { followUps: CHAT_STARTERS }));
  if (/^(thanks|thank you|thx|great|perfect|ok|okay|cool)\b/.test(q) && q.split(" ").length <= 5) {
    return out(reply("You're welcome! If you'd like a personal quote, our team replies quickly.", { links: [TEAM], followUps: ["Suggest a 5-day trip from Delhi", "How do I book?"] }));
  }
  if (/^(bye|goodbye|see you)/.test(q)) return out(reply("Safe travels! We're here whenever you're ready to plan."));

  /* Contact and people */
  if (has(q, /\b(contact|phone|call us|call you|phone number|contact number|mobile|email|whatsapp|address|office|where are you|located|talk to|speak to|human|someone|your team|the team)\b/)) {
    return out(
      reply(`You can reach us here:\nPhone / WhatsApp: ${site.phone}\nAlternate: ${site.alternatePhone}\nEmail: ${site.email}\nOffice: ${site.address}`, {
        links: [{ label: "Chat on WhatsApp", href: `https://wa.me/${site.whatsapp}` }, TEAM],
      }),
    );
  }

  /* Booking, payment, cancellation */
  if (has(q, /\b(book|booking|reserve|reservation|enquire|enquiry|inquire|inquiry)\b|how (do|to) (i )?(order|buy)/)) {
    return out(
      reply("Booking is simple and there is no payment to enquire. Tell us the tour (or your idea), your dates, group size and hotel category through the enquiry form. A trip designer replies personally with an itemised quote and confirms availability before anything is booked.", {
        links: [TEAM, { label: "WhatsApp us", href: `https://wa.me/${site.whatsapp}` }],
        followUps: ["Do you publish prices?", "Can I customise a tour?"],
      }),
    );
  }
  if (has(q, /refund|cancel|payment|pay\b|deposit|advance|insurance|visa|flight|airport pickup|vaccin/)) {
    return out(
      reply("I don't have confirmed details on that, and I'd rather not guess. Payment terms, cancellations, visas, flights and similar specifics depend on your trip, so our team will confirm them in your quote.", { links: [TEAM], followUps: ["How do I book?", "Do you publish prices?"] }),
    );
  }

  /* Price */
  if (has(q, /\b(price|prices|pricing|cost|costs|how much|rates?|fees?|budget|cheap|afford|expensive|quote)\b|\$|\busd\b|\binr\b|rupee/) && !has(q, /\b(rent|hire|car|cab|taxi)\b/)) {
    return out(
      reply(`${faq(/pricing/) ?? "We don't publish fixed prices: every journey is private and quoted personally."} Tell us your dates and group size on the contact page and our team will send a personal quote.`, {
        links: [TEAM, PLANNER],
        followUps: ["How do I book?", "Suggest a 5-day trip from Delhi"],
      }),
    );
  }

  /* Services */
  const svc = services.find((s) => {
    const k = s.slug;
    return (k === "car-rental" && has(q, /\bcar|cab|taxi|driver|vehicle|coach|tempo|suv|transport|rent/)) || (k === "hotel-booking" && has(q, /hotel|stay|accommodation|resort|room/)) || (k === "tour-guide" && has(q, /\bguide|interpreter/)) || (k === "tour-escort" && has(q, /escort|tour manager/)) || (k === "ground-handling" && has(q, /ground handling|dmc|agent|b2b|travel agent/));
  });
  if (svc) {
    const asks = svc.enquiryAsks.length ? ` To quote it we usually ask for: ${svc.enquiryAsks.slice(0, 5).join(", ")}.` : "";
    return out(reply(`${svc.title}: ${svc.summary}${asks}`, { links: [{ label: `About ${svc.title.toLowerCase()}`, href: `/services/${svc.slug}/` }, { label: "Enquire", href: `/contact/?service=${svc.slug}` }], followUps: ["How do I book?", "Suggest a 5-day trip from Delhi"] }));
  }

  /* Timing and common questions from the FAQ */
  if (has(q, /best time|when (to|should)|\b(season|weather|monsoon|winter|summer|hot|cold|temperature)\b/)) {
    return out(
      reply(`${faq(/best time/) ?? "October to March is the most comfortable season."} The Taj Mahal is closed on Fridays, so we plan Agra days around that. For sunrise, aim to arrive at opening.`, {
        tourSlugs: ["taj-mahal-sunrise-tour"].filter((s) => tours.some((t) => t.slug === s)),
        followUps: ["Can I explore Agra in one day?", "How many days for the Golden Triangle?"],
      }),
    );
  }
  if (has(q, /friday|taj.{0,20}(open|close|closed|timing|hours)/)) return out(reply(faq(/taj mahal open/) ?? "The Taj Mahal is closed on Fridays for general visitors.", { followUps: ["Best time to visit the Taj Mahal", "Can I explore Agra in one day?"] }));
  if (has(q, /private|group|shared|solo|alone|family|kids|children/) && has(q, /tour|trip|travel|journey|is it|are they/)) {
    return out(reply(faq(/private/) ?? "Every journey is operated privately for your group.", { followUps: ["How do I book?", "Can I customise a tour?"] }));
  }
  if (has(q, /customi[sz]e|custom|tailor|change the|modify|personali[sz]e|own itinerary/)) {
    return out(reply(faq(/customi/) ?? "Yes, every tour can be adjusted.", { links: [PLANNER, TEAM], followUps: ["How do I book?"] }));
  }
  if (has(q, /how (far|long) (in advance|ahead)|advance booking|how early/)) return out(reply(faq(/in advance/) ?? "A few weeks ahead is ideal in peak season.", { links: [TEAM] }));
  if (has(q, /how many days|how long (should|do|for)|ideal (length|duration)|minimum days/) && has(q, /golden|triangle|delhi|agra|jaipur|india/)) {
    return out(
      reply("Four days is the minimum that avoids a blur, five is comfortable, and seven lets you add slower experiences or a stop such as Ranthambore or Udaipur.", {
        tourSlugs: ["golden-triangle-4-days", "golden-triangle-5-days", "golden-triangle-7-days"].filter((s) => tours.some((t) => t.slug === s)),
        followUps: ["Suggest a 5-day trip from Delhi", "Best time to visit the Taj Mahal"],
      }),
    );
  }
  if (has(q, /ai (trip )?planner|trip planner|planner|plan my trip|build an itinerary|design my/)) {
    return out(reply("The AI Trip Planner sketches a day-by-day plan from your destination, days, interests and budget. It's a quick starting point built on our own tour data, and our team refines it into a real quote.", { links: [PLANNER], followUps: ["How do I book?", "Do you publish prices?"] }));
  }

  /* Destination guides: "what to see in Jaipur" */
  const dest = destinations.find((d) => has(q, new RegExp(`\\b${d.name.toLowerCase().split(" ")[0]}\\b`)));
  if (dest && has(q, /see|visit|do|attraction|sight|places|worth|highlights|near|explore|what is|tell me about/) && !extractDays(q) && !has(q, /itinerar/)) {
    const here = tours.filter((t) => t.destinations.includes(dest.id)).slice(0, 3);
    return out(
      reply(`${dest.name}: ${dest.blurb} Don't miss ${dest.attractions.slice(0, 5).join(", ")}.`, {
        tourSlugs: here.map((t) => t.slug),
        links: [{ label: `More about ${dest.name}`, href: `/destinations/${dest.id}/` }],
        followUps: [`Suggest a 3-day trip including ${dest.name.split(" ")[0]}`, "Best time to visit the Taj Mahal"],
      }),
    );
  }

  /* Tour search */
  const fresh = extractCriteria(q);
  const kw = words(q);
  const wordCount = q.split(" ").length;
  const short = wordCount <= 8;
  // Only a clear follow-up inherits earlier details: a cue such as "what about", or a very short message.
  const followUp = wordCount <= 3 || /^(what about|how about|and|or|also|instead|make it|what if|then|but|with|for)\b/.test(q);
  const wantsDetail = has(q, /itinerar|day.?by.?day|include|exclude|what.s in|what do we|schedule|plan for|details/);
  let criteria = fresh;
  // A refinement such as "what about 7 days?" keeps the earlier place; naming a new place or kind of trip starts a new topic.
  const newTopic = !!fresh.places?.length || !!fresh.category;
  if (!isEmpty(fresh) && followUp && !newTopic && !isEmpty(memory)) criteria = { ...memory, ...fresh };
  if (isEmpty(fresh) && short && wantsDetail && !isEmpty(memory)) criteria = memory;

  if (!isEmpty(criteria) || has(q, /recommend|suggest|popular|best tour|which tour|ideas|options|packages?|tours?\b/)) {
    const nextMemory = isEmpty(criteria) ? memory : criteria;
    const matches = findTours(criteria, kw, 3);
    if (matches.length) {
      const top = matches[0];
      const exact = !isEmpty(criteria) && covers(top.tour, criteria);
      if (wantsDetail && (exact || isEmpty(fresh))) return out(tourDetail(top.tour), nextMemory);
      const lead = isEmpty(criteria)
        ? "These are our most loved private journeys."
        : exact
          ? `Here's my best match for ${describe(criteria)}.`
          : `I couldn't find an exact match for ${describe(criteria)}, but these are the closest.`;
      return out(
        reply(`${lead} Every tour is private and quoted personally, and our team can adjust the days, hotels and pace.`, {
          tourSlugs: matches.map((m) => m.tour.slug),
          links: [{ label: "Browse all tours", href: "/tours/" }, TEAM],
          followUps: [`Day-by-day plan for ${top.tour.title}`, "Can I customise a tour?", "How do I book?"],
        }),
        nextMemory,
      );
    }
    return out(
      reply(`I don't have a published tour that matches ${describe(criteria)}. Our team designs journeys around your wishes, so send us the idea and we'll build it.`, {
        links: [TEAM, PLANNER],
        followUps: ["Suggest a 5-day trip from Delhi", "Rajasthan tour ideas", "Wildlife safari options"],
      }),
      nextMemory,
    );
  }

  /* Last resort: closest FAQ, then a gentle hand-off */
  const asked = new Set(words(q));
  const best = generalFaqs
    .map((f) => ({ f, n: words(f.q).filter((w) => asked.has(w)).length }))
    .sort((a, b) => b.n - a.n)[0];
  if (best && best.n >= 2) return out(reply(best.f.a, { links: [TEAM] }));

  return out(
    reply("I'm not sure about that one. I can suggest tours, explain how booking works, or tell you about our services and destinations. For anything else, our team will reply personally.", {
      links: [TEAM, { label: "WhatsApp us", href: `https://wa.me/${site.whatsapp}` }],
      followUps: CHAT_STARTERS,
    }),
  );
}
