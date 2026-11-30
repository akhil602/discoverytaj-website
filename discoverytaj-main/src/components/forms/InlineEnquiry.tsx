"use client";

import { CheckCircle2, Info, Loader2, Mail, Send } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { submitEnquiry, type SubmitResult } from "@/lib/submit";
import { Button } from "@/components/common/Button";
import { DatePicker } from "@/components/common/DatePicker";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HOTELS = ["Luxury hotel", "5-star hotel", "4-star hotel", "3-star hotel", "Budget hotel"];
const CARS = ["Economy cars", "Luxury cars", "SUV / MUV car", "Tempo Traveller", "Coaches"];

type Kind = "tour" | "car" | "hotel" | "service";

const field =
  "min-h-11 w-full rounded-md border bg-surface px-3.5 text-[0.95rem] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted/70 focus:border-gold focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)]";

function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function F({ id, label, children, e }: { id: string; label: string; children: React.ReactNode; e?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium">
        {label}
      </label>
      {children}
      {e && <p className="mt-1 text-xs text-danger">{e}</p>}
    </div>
  );
}

/**
 * Compact enquiry form that lives inside a page (tour booking card, service page) so visitors never leave it.
 * Sends through the same `submitEnquiry` pipeline as the main contact form.
 */
export function InlineEnquiry({ subject, kind = "tour", className }: { subject: string; kind?: Kind; className?: string }) {
  const uid = useId();
  const [v, setV] = useState({ name: "", email: "", phone: "", country: "", adults: "2", children: "0", date: "", hotel: "", carType: "", city: "", message: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const set = (k: keyof typeof v, val: string) => setV((p) => ({ ...p, [k]: val }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (v.name.trim().length < 2) er.name = "Enter your name.";
    if (!EMAIL_RE.test(v.email.trim())) er.email = "Enter a valid email.";
    const a = Number(v.adults);
    if (!Number.isInteger(a) || a < 1 || a > 50) er.adults = "1 to 50.";
    if (v.date && v.date < today()) er.date = "Pick today or later.";
    setErr(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    setResult(
      await submitEnquiry({
        name: v.name.trim(),
        email: v.email.trim(),
        phone: v.phone.trim() || undefined,
        tour: subject,
        travelers: a,
        children: Number(v.children) || undefined,
        country: v.country.trim() || undefined,
        hotelCategory: v.hotel || undefined,
        carType: v.carType || undefined,
        city: v.city.trim() || undefined,
        date: v.date || undefined,
        message: v.message.trim() || undefined,
      }),
    );
    setBusy(false);
  }

  if (result?.ok) {
    return (
      <div role="status" className={cn("rounded-lg border border-emerald/40 bg-emerald/10 p-6 text-center", className)}>
        <CheckCircle2 aria-hidden className="mx-auto size-9 text-emerald" />
        <p className="mt-3 font-display text-2xl">Thank you</p>
        <p className="mt-1 text-sm text-muted">{result.message}</p>
      </div>
    );
  }

  const showHotel = kind === "tour" || kind === "hotel";
  return (
    <form onSubmit={onSubmit} noValidate aria-label={`Enquire about ${subject}`} className={cn("space-y-3.5", className)}>
      <F id={`${uid}-name`} label="Name *" e={err.name}>
        <input id={`${uid}-name`} autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} className={cn(field, err.name ? "border-danger" : "border-line-strong")} />
      </F>
      <F id={`${uid}-email`} label="Email *" e={err.email}>
        <input id={`${uid}-email`} type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} className={cn(field, err.email ? "border-danger" : "border-line-strong")} />
      </F>
      <div className="grid grid-cols-2 gap-3">
        <F id={`${uid}-phone`} label="Phone">
          <input id={`${uid}-phone`} type="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} className={cn(field, "border-line-strong")} />
        </F>
        <F id={`${uid}-country`} label="Country">
          <input id={`${uid}-country`} autoComplete="country-name" value={v.country} onChange={(e) => set("country", e.target.value)} className={cn(field, "border-line-strong")} />
        </F>
        <F id={`${uid}-adults`} label="Adults *" e={err.adults}>
          <input id={`${uid}-adults`} type="number" inputMode="numeric" min={1} max={50} value={v.adults} onChange={(e) => set("adults", e.target.value)} className={cn(field, err.adults ? "border-danger" : "border-line-strong")} />
        </F>
        <F id={`${uid}-children`} label="Children">
          <input id={`${uid}-children`} type="number" inputMode="numeric" min={0} max={20} value={v.children} onChange={(e) => set("children", e.target.value)} className={cn(field, "border-line-strong")} />
        </F>
      </div>
      <F id={`${uid}-date`} label={kind === "hotel" ? "Check-in date" : kind === "car" ? "Start date" : "Tour start date"} e={err.date}>
        <DatePicker id={`${uid}-date`} value={v.date} onChange={(d) => set("date", d)} min={today()} invalid={!!err.date} />
      </F>
      {showHotel && (
        <F id={`${uid}-hotel`} label="Hotel category">
          <select id={`${uid}-hotel`} value={v.hotel} onChange={(e) => set("hotel", e.target.value)} className={cn(field, "border-line-strong")}>
            <option value="">No preference</option>
            {HOTELS.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </select>
        </F>
      )}
      {kind === "car" && (
        <F id={`${uid}-car`} label="Car type">
          <select id={`${uid}-car`} value={v.carType} onChange={(e) => set("carType", e.target.value)} className={cn(field, "border-line-strong")}>
            <option value="">No preference</option>
            {CARS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </F>
      )}
      {(kind === "car" || kind === "hotel") && (
        <F id={`${uid}-city`} label={kind === "car" ? "City you need the car" : "City you need the hotel"}>
          <input id={`${uid}-city`} value={v.city} onChange={(e) => set("city", e.target.value)} className={cn(field, "border-line-strong")} />
        </F>
      )}
      <F id={`${uid}-message`} label="More details">
        <textarea id={`${uid}-message`} rows={3} maxLength={1500} value={v.message} onChange={(e) => set("message", e.target.value)} className={cn(field, "resize-y border-line-strong py-3")} />
      </F>

      {result && !result.ok && (
        <div role="status" className="rounded-lg border border-gold/40 bg-gold/10 p-3.5 text-sm">
          <p className="flex items-start gap-2">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
            <span>
              <strong className="font-medium">Not sent.</strong> {result.message}
            </span>
          </p>
          {result.fallbackHref && (
            <a href={result.fallbackHref} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-gold px-4 text-sm font-medium text-gold-fg hover:brightness-110">
              <Mail aria-hidden className="size-4" /> Open in my email app
            </a>
          )}
        </div>
      )}

      <Button type="submit" size="lg" disabled={busy} className="w-full">
        {busy ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <Send aria-hidden className="size-5" />}
        {busy ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
