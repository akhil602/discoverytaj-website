import { site } from "@/config/site";

/**
 * HTML + plain-text emails for the enquiry flow.
 *  - teamEnquiryEmail: sent to MAIL_TO. Scannable summary, one-tap reply and WhatsApp.
 *  - visitorConfirmationEmail: auto-reply to the visitor.
 * Table layout with inline styles only: Gmail, Outlook and Apple Mail all strip or mangle <style> blocks.
 * Palette follows DESIGN.md (midnight, champagne gold, warm ivory).
 */

export interface Message {
  subject: string;
  html: string;
  text: string;
}

/** Colours sampled from the Discovery Taj logo (public/brand): deep navy, saffron orange and cream. */
const C = {
  midnight: "#070A3B",
  gold: "#EA6A2F",
  goldDeep: "#C4501B",
  ivory: "#FAF6EE",
  card: "#FFFFFF",
  sand: "#F2ECDF",
  line: "#E6DECB",
  ink: "#14161C",
  muted: "#4A4E5A",
};
const SERIF = "'Instrument Serif',Georgia,'Times New Roman',serif";
const SANS = "-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const clean = (v: unknown, max = 4000) => String(v ?? "").trim().slice(0, max);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

/** Known enquiry fields in display order. Anything else the form sends is appended under its own name. */
const FACTS: Array<[key: string, label: string]> = [
  ["tour", "Interested in"],
  ["date", "Travel date"],
  ["travelers", "Travellers"],
  ["country", "Travelling from"],
  ["hotelCategory", "Hotel category"],
  ["city", "City"],
  ["carType", "Vehicle"],
];
const KNOWN = new Set(["name", "email", "phone", "message", "children", ...FACTS.map(([k]) => k)]);

const humanise = (k: string) => k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").replace(/^./, (c) => c.toUpperCase());

function facts(f: Record<string, unknown>): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  for (const [key, label] of FACTS) {
    let v = clean(f[key], 200);
    if (!v) continue;
    if (key === "travelers") {
      const kids = clean(f.children, 10);
      v = `${v} adult${v === "1" ? "" : "s"}${kids && kids !== "0" ? `, ${kids} child${kids === "1" ? "" : "ren"}` : ""}`;
    }
    out.push([label, v]);
  }
  for (const [k, raw] of Object.entries(f).slice(0, 20)) {
    const v = clean(raw, 400);
    if (!KNOWN.has(k) && v) out.push([humanise(k.slice(0, 40)), v]);
  }
  return out;
}

/** WhatsApp needs a country code. Only link when the visitor typed one (leading +), never guess. */
function waNumber(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  return phone.trim().startsWith("+") && digits.length >= 8 && digits.length <= 15 ? digits : null;
}

const button = (href: string, label: string, primary: boolean) =>
  `<a href="${esc(href)}" style="display:inline-block;padding:13px 24px;margin:0 8px 8px 0;border-radius:999px;font:600 14px/1 ${SANS};text-decoration:none;${
    primary ? `background:${C.gold};color:${C.midnight};` :`background:${C.card};color:${C.ink};border:1px solid ${C.line};`
  }">${esc(label)}</a>`;

function shell(opts: { preheader: string; body: string; footer: string }) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(site.name)}</title></head>
<body style="margin:0;padding:0;background:${C.ivory};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(opts.preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.ivory};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
  <tr><td align="center" style="background:${C.midnight};border-radius:16px 16px 0 0;padding:32px 32px 30px;text-align:center;">
    <a href="${esc(site.url)}" style="text-decoration:none;"><span style="font:700 22px/1 ${SANS};letter-spacing:6px;color:${C.ivory};">DISCOVERY</span><span style="font:700 22px/1 ${SANS};letter-spacing:6px;color:${C.gold};">&nbsp;TAJ</span></a>
    <div style="font:500 10px/1 ${SANS};color:#A7AAB4;letter-spacing:3px;text-transform:uppercase;margin-top:12px;">Live &nbsp;|&nbsp; Travel &nbsp;|&nbsp; Experience</div>
  </td></tr>
  <tr><td style="background:${C.gold};height:4px;line-height:4px;font-size:0;">&nbsp;</td></tr>
  <tr><td style="background:${C.card};padding:40px 36px;border-left:1px solid ${C.line};border-right:1px solid ${C.line};font:400 16px/1.6 ${SANS};color:${C.ink};">
    ${opts.body}
  </td></tr>
  <tr><td align="center" style="background:${C.sand};border:1px solid ${C.line};border-top:0;border-radius:0 0 16px 16px;padding:26px 36px;text-align:center;font:400 12px/1.7 ${SANS};color:${C.muted};">
    ${opts.footer}
  </td></tr>
</table>
</td></tr></table>
</body></html>`;
}

/** Every block in the body is a section: a small label, its content, then the same 32px gap. */
const section = (title: string, inner: string, last = false) =>
  `<div style="margin:0 0 ${last ? 0 : 32}px;"><div style="font:600 11px/1 ${SANS};letter-spacing:1.8px;text-transform:uppercase;color:${C.muted};margin:0 0 12px;">${esc(title)}</div>${inner}</div>`;

const eyebrow = (t: string) =>
  `<div style="font:600 11px/1 ${SANS};letter-spacing:1.8px;text-transform:uppercase;color:${C.goldDeep};margin:0 0 12px;">${esc(t)}</div>`;

function factsTable(rows: Array<[string, string]>) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0;">${rows
    .map(
      ([k, v], i) =>
        `<tr><td style="padding:11px 0;${i ? `border-top:1px solid ${C.line};` : ""}width:38%;font:500 12px/1.4 ${SANS};color:${C.muted};letter-spacing:.8px;text-transform:uppercase;vertical-align:top;">${esc(k)}</td><td style="padding:11px 0;${i ? `border-top:1px solid ${C.line};` : ""}font:500 15px/1.5 ${SANS};color:${C.ink};vertical-align:top;">${esc(v)}</td></tr>`,
    )
    .join("")}</table>`;
}

const quote = (text: string) =>
  `<div style="margin:0;padding:16px 20px;background:${C.ivory};border-left:3px solid ${C.gold};border-radius:0 10px 10px 0;font:400 15px/1.65 ${SANS};color:${C.ink};white-space:pre-wrap;">${esc(text)}</div>`;

const istStamp = () =>
  new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";

/** Notification for the Discovery Taj team. */
export function teamEnquiryEmail(f: Record<string, unknown>, kind: "enquiry" | "newsletter"): Message {
  const email = clean(f.email, 254);
  const name = clean(f.name, 120);
  const who = name || email;

  if (kind === "newsletter") {
    return {
      subject: oneLine(`New newsletter signup: ${email}`),
      text: `New newsletter signup\n\n${email}\n\n${istStamp()}`,
      html: shell({
        preheader: `${email} joined the newsletter`,
        body: `<h1 style="margin:0 0 12px;font:400 30px/1.2 ${SERIF};">New newsletter signup</h1><p style="margin:0 0 20px;color:${C.muted};">Someone joined the list from the website.</p>${factsTable([["Email", email]])}`,
        footer: `${esc(istStamp())}`,
      }),
    };
  }

  const phone = clean(f.phone, 40);
  const message = clean(f.message);
  const tour = clean(f.tour, 200);
  const rows = facts(f);
  const wa = waNumber(phone);
  const replySubject = `Re: Your enquiry${tour ? ` about ${tour}` : ""} | ${site.name}`;

  const contact: Array<[string, string]> = [["Name", name || "Not given"], ["Email", email]];
  if (phone) contact.push(["Phone", phone]);

  const body = `
    ${eyebrow("New enquiry")}
    <h1 style="margin:0 0 8px;font:400 34px/1.15 ${SERIF};color:${C.ink};">${esc(who)}</h1>
    ${tour ? `<p style="margin:0 0 28px;font:400 16px/1.5 ${SANS};color:${C.muted};">is asking about <strong style="color:${C.ink};">${esc(tour)}</strong></p>` : `<div style="height:20px;"></div>`}
    <div style="margin:0 0 24px;">
      ${button(`mailto:${email}?subject=${encodeURIComponent(replySubject)}`, "Reply by email", true)}${phone ? button(`tel:${phone.replace(/[^\d+]/g, "")}`, "Call", false) : ""}${wa ? button(`https://wa.me/${wa}`, "WhatsApp", false) : ""}
    </div>
    ${message ? section("Their message", quote(message)) : ""}
    ${rows.length ? section("Trip details", factsTable(rows)) : ""}
    ${section("Contact", factsTable(contact), true)}`;

  const text = [
    `NEW ENQUIRY: ${who}${tour ? ` (${tour})` : ""}`,
    "",
    message ? `Message:\n${message}\n` : false,
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    `Name: ${name || "Not given"}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : false,
    wa ? `WhatsApp: https://wa.me/${wa}` : false,
    "",
    `Received ${istStamp()}. Reply to this email to answer the visitor directly.`,
  ]
    .filter((l) => typeof l === "string")
    .join("\n");

  return {
    subject: oneLine(`New enquiry: ${who}${tour ? ` · ${tour}` : ""}`).slice(0, 180),
    text,
    html: shell({
      preheader: oneLine(message || `${who} sent an enquiry${tour ? ` about ${tour}` : ""}`).slice(0, 120),
      body,
      footer: `Received ${esc(istStamp())} through the website enquiry form.<br>Replying to this email answers the visitor directly.`,
    }),
  };
}

/** Brand promise, condensed from the About page copy in "Discovery Taj.docx". */
const PROMISES: Array<[string, string]> = [
  ["Locally designed", "Planned by people who live in North India and know which hour is quietest at a monument."],
  ["Personally crafted", "Tailored to your pace, interests and budget."],
  ["Fully supported", "One dedicated contact from airport pickup to your last goodbye."],
  ["Transparent", "Clear pricing and honest advice, with no hidden costs and no pressure."],
];

/** Auto-reply to the visitor. Makes no promise about response times or prices. */
export function visitorConfirmationEmail(f: Record<string, unknown>): Message {
  const name = clean(f.name, 120);
  const first = name.split(/\s+/)[0] || "there";
  const tour = clean(f.tour, 200);
  const message = clean(f.message, 1200);
  const rows = facts(f);
  const waLink = `https://wa.me/${site.whatsapp}`;

  const step = (n: number, title: string, text: string, last = false) =>
    `<tr><td style="vertical-align:top;width:44px;padding:0 0 ${last ? 0 : 16}px;"><div style="width:28px;height:28px;border-radius:50%;background:${C.sand};border:1px solid ${C.gold};text-align:center;font:600 13px/26px ${SANS};color:${C.goldDeep};">${n}</div></td><td style="vertical-align:top;padding:0 0 ${last ? 0 : 16}px;font:400 15px/1.55 ${SANS};color:${C.muted};"><strong style="color:${C.ink};">${esc(title)}</strong><br>${esc(text)}</td></tr>`;

  const body = `
    ${eyebrow("Enquiry received")}
    <h1 style="margin:0 0 16px;font:400 36px/1.15 ${SERIF};color:${C.ink};">Namaste, ${esc(first)}.</h1>
    <p style="margin:0 0 12px;">Thank you for thinking of us${tour ? ` for <strong>${esc(tour)}</strong>` : ""}. Your enquiry has reached our team in Agra, and one of us will read it personally.</p>
    <p style="margin:0 0 32px;">We don't send template itineraries. We'll come back with a journey shaped around your pace, your interests and your budget.</p>
    ${rows.length || message ? section("What you sent us", `${rows.length ? factsTable(rows) : ""}${rows.length && message ? `<div style="height:16px;line-height:16px;font-size:0;">&nbsp;</div>` : ""}${message ? quote(message) : ""}`) : ""}
    ${section("What happens next", `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0;">
      ${step(1, "We review your request", "We check availability, routes and the best season for your dates.")}
      ${step(2, "We reply with a plan", "Expect an itinerary suggestion and a clear quote, with no obligation.")}
      ${step(3, "You shape it with us", "Change anything until it feels right. Then we handle the rest.", true)}
    </table>`)}
    ${section("Our promise to you", `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0;">
      ${PROMISES.map(([t, d], i, a) => `<tr><td style="padding:0 0 ${i === a.length - 1 ? 0 : 14}px;"><div style="border-left:3px solid ${C.gold};padding-left:14px;font:400 14px/1.55 ${SANS};color:${C.muted};"><strong style="color:${C.ink};">${esc(t)}.</strong> ${esc(d)}</div></td></tr>`).join("")}
    </table>`)}
    <div style="margin:0 0 32px;padding:24px;background:${C.ivory};border:1px solid ${C.line};border-radius:12px;text-align:center;">
      <div style="font:400 22px/1.3 ${SERIF};margin:0 0 6px;">Travelling soon?</div>
      <div style="font:400 14px/1.6 ${SANS};color:${C.muted};margin:0 0 16px;">Reach us directly and mention your name so we can find your enquiry.</div>
      ${button(waLink, "WhatsApp us", true).replace("margin:0 8px 8px 0", "margin:0 4px")}${button(`tel:${site.phone.replace(/\s/g, "")}`, site.phone, false).replace("margin:0 8px 8px 0", "margin:0 4px")}
    </div>
    <p style="margin:0;font:400 15px/1.6 ${SANS};">Warm regards,</p>
    <p style="margin:2px 0 0;font:400 24px/1.3 ${SERIF};color:${C.ink};">Hariom &amp; the Discovery Taj team</p>
    <p style="margin:2px 0 0;font:400 13px/1.5 ${SANS};color:${C.muted};">Born in Agra. Made for the Taj, and everything beyond it.</p>`;

  const text = [
    `Namaste, ${first}.`,
    "",
    `Thank you for thinking of us${tour ? ` for ${tour}` : ""}. Your enquiry has reached our team in Agra, and one of us will read it personally.`,
    "We don't send template itineraries. We'll come back with a journey shaped around your pace, your interests and your budget.",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    message ? `\nYour message:\n${message}` : false,
    "",
    "What happens next:",
    "1. We review your request.",
    "2. We reply with a plan and a clear quote, with no obligation.",
    "3. You shape it with us.",
    "",
    "Our promise to you:",
    ...PROMISES.map(([t, d]) => `- ${t}. ${d}`),
    "",
    `Travelling soon? WhatsApp ${waLink} or call ${site.phone}.`,
    "",
    "Warm regards,",
    "Hariom & the Discovery Taj team",
    "Born in Agra. Made for the Taj, and everything beyond it.",
    "",
    `${site.name} · ${site.address}`,
  ]
    .filter((l) => typeof l === "string")
    .join("\n");

  return {
    subject: oneLine(`Namaste ${first}, your Discovery Taj enquiry is with our team`).slice(0, 120),
    text,
    html: shell({
      preheader: `Our team in Agra will come back to you personally${tour ? ` about ${tour}` : ""}.`,
      body,
      footer: `<strong style="color:${C.ink};">${esc(site.name)}</strong><br>${esc(site.address)}<br><a href="mailto:${esc(site.email)}" style="color:${C.goldDeep};">${esc(site.email)}</a> · ${esc(site.phone)} · ${esc(site.alternatePhone)}<br><br>You are receiving this because you submitted an enquiry at ${esc(site.url.replace(/^https?:\/\//, ""))}. If that wasn't you, please ignore this email.`,
    }),
  };
}
