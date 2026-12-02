import { site } from "@/config/site";

export interface SubmitResult {
  ok: boolean;
  /** "not-configured" means no backend exists yet: nothing was sent anywhere. */
  reason?: "not-configured" | "network" | "rejected";
  message: string;
  fallbackHref?: string;
}

/** Defaults to the bundled SMTP route; set NEXT_PUBLIC_FORM_ENDPOINT at build time to use another server that accepts JSON POSTs. */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/api/enquiry";

async function post(kind: "enquiry" | "newsletter", payload: Record<string, unknown>, fallbackSubject: string, fallbackBody: string): Promise<SubmitResult> {
  const fallbackHref = `mailto:${site.email}?subject=${encodeURIComponent(fallbackSubject)}&body=${encodeURIComponent(fallbackBody)}`;
  if (!ENDPOINT) {
    return {
      ok: false,
      reason: "not-configured",
      message: "Online submission isn't connected yet, so nothing has been sent. You can email us your details instead.",
      fallbackHref,
    };
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, ...payload }),
    });
    if (!res.ok) return { ok: false, reason: "rejected", message: "The server couldn't accept this right now. Please try again or email us.", fallbackHref };
    return { ok: true, message: "Thank you. We have received your message." };
  } catch {
    return { ok: false, reason: "network", message: "We couldn't reach the server. Check your connection or email us instead.", fallbackHref };
  }
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  tour: string;
  travelers?: number;
  children?: number;
  country?: string;
  hotelCategory?: string;
  city?: string;
  carType?: string;
  date?: string;
  message?: string;
}

export function submitEnquiry(p: EnquiryPayload) {
  const body = [
    `Name: ${p.name}`,
    `Email: ${p.email}`,
    p.phone ? `Phone: ${p.phone}` : "",
    `Tour: ${p.tour}`,
    p.travelers ? `Adults/travellers: ${p.travelers}` : "",
    p.children ? `Children: ${p.children}` : "",
    p.country ? `Country: ${p.country}` : "",
    p.hotelCategory ? `Hotel category: ${p.hotelCategory}` : "",
    p.carType ? `Car type: ${p.carType}` : "",
    p.city ? `City: ${p.city}` : "",
    p.date ? `Travel date: ${p.date}` : "",
    "",
    p.message ?? "",
  ]
    .filter((l) => l !== "")
    .join("\n");
  return post("enquiry", { ...p }, `Enquiry: ${p.tour}`, body);
}

export function submitNewsletter(email: string) {
  return post("newsletter", { email }, "Newsletter signup", `Please add me to the newsletter: ${email}`);
}
