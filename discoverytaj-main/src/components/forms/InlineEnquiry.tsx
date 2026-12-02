"use client";

import { CheckCircle2, Info, Loader2, Mail, Send, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { cn } from "@/lib/cn";
import type { ServiceDetail } from "@/data/services";
import { OPTION_EVENT } from "@/components/forms/optionEvent";
import { submitEnquiry, type SubmitResult } from "@/lib/submit";
import { Button } from "@/components/common/Button";
import { DatePicker } from "@/components/common/DatePicker";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
 * With `service`, it is the short form: name, phone and email only. The team gathers the rest by reply.
 */
export function InlineEnquiry({
  subject,
  kind = "tour",
  className,
  service,
}: {
  subject: string;
  kind?: Kind;
  className?: string;
  service?: { form: ServiceDetail["form"] };
}) {
  const uid = useId();
  const [v, setV] = useState({ name: "", email: "", phone: "", adults: "2", date: "" });
  /** Vehicle or category the visitor picked on a card, sent along with the enquiry. */
  const [option, setOption] = useState("");
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const set = (k: keyof typeof v, val: string) => setV((p) => ({ ...p, [k]: val }));

  useEffect(() => {
    const on = (e: Event) => setOption((e as CustomEvent<string>).detail);
    window.addEventListener(OPTION_EVENT, on);
    return () => window.removeEventListener(OPTION_EVENT, on);
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (v.name.trim().length < 2) er.name = "Enter your name.";
    if (!EMAIL_RE.test(v.email.trim())) er.email = "Enter a valid email.";
    if (service) {
      if (v.phone.replace(/\D/g, "").length < 7) er.phone = "Enter a phone or WhatsApp number.";
    } else {
      const a = Number(v.adults);
      if (!Number.isInteger(a) || a < 1 || a > 50) er.adults = "1 to 50.";
      if (v.date && v.date < today()) er.date = "Pick today or later.";
    }
    setErr(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    const key = service?.form.optionKey;
    setResult(
      await submitEnquiry({
        name: v.name.trim(),
        email: v.email.trim(),
        phone: v.phone.trim() || undefined,
        tour: subject,
        travelers: service ? undefined : Number(v.adults),
        date: service ? undefined : v.date || undefined,
        carType: key === "carType" ? option || undefined : undefined,
        hotelCategory: key === "hotelCategory" ? option || undefined : undefined,
        message: key === "option" && option ? `Interested in: ${option}` : undefined,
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

  const bd = (k: string) => (err[k] ? "border-danger" : "border-line-strong");

  return (
    <form onSubmit={onSubmit} noValidate aria-label={`Enquire about ${subject}`} className={cn("space-y-3", className)}>
      {service && option && (
        <p className="flex items-center justify-between gap-3 rounded-md border border-gold/40 bg-gold/10 px-3.5 py-2 text-sm">
          <span>
            <span className="text-muted">Enquiring about:</span> <strong className="font-medium">{option}</strong>
          </span>
          <button type="button" onClick={() => setOption("")} aria-label="Clear selection" className="grid size-7 place-items-center rounded-full hover:bg-gold/20">
            <X aria-hidden className="size-4" />
          </button>
        </p>
      )}
      <F id={`${uid}-name`} label="Full Name *" e={err.name}>
        <input id={`${uid}-name`} autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} className={cn(field, bd("name"))} />
      </F>
      <div className={service ? "grid gap-3 sm:grid-cols-2" : "space-y-3"}>
        <F id={`${uid}-phone`} label={service ? "Phone / WhatsApp *" : "Phone"} e={err.phone}>
          <input id={`${uid}-phone`} type="tel" autoComplete="tel" placeholder={service ? "+91 ..." : undefined} value={v.phone} onChange={(e) => set("phone", e.target.value)} className={cn(field, bd("phone"))} />
        </F>
        <F id={`${uid}-email`} label="Email Address *" e={err.email}>
          <input id={`${uid}-email`} type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} className={cn(field, bd("email"))} />
        </F>
      </div>

      {!service && (
        <>
          <F id={`${uid}-adults`} label="Travellers *" e={err.adults}>
            <input id={`${uid}-adults`} type="number" inputMode="numeric" min={1} max={50} value={v.adults} onChange={(e) => set("adults", e.target.value)} className={cn(field, bd("adults"))} />
          </F>
          <F id={`${uid}-date`} label={kind === "hotel" ? "Check-in date" : kind === "car" ? "Start date" : "Tour start date"} e={err.date}>
            <DatePicker id={`${uid}-date`} value={v.date} onChange={(d) => set("date", d)} min={today()} invalid={!!err.date} />
          </F>
        </>
      )}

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
        {busy ? "Sending…" : service ? "Get Personalised Quote" : "Send enquiry"}
      </Button>
      {service && <p className="text-center text-xs text-muted">{service.form.caption}</p>}
    </form>
  );
}
