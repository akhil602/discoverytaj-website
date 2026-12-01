"use client";

import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2, Info, Loader2, Mail, Send } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import { tours } from "@/data/tours";
import { getService, services } from "@/data/services";
import { cn } from "@/lib/cn";
import { submitEnquiry, type SubmitResult } from "@/lib/submit";
import { Button } from "@/components/common/Button";
import { DatePicker } from "@/components/common/DatePicker";

interface Values {
  name: string;
  email: string;
  phone: string;
  tour: string;
  travelers: string;
  children: string;
  country: string;
  hotel: string;
  city: string;
  carType: string;
  date: string;
  message: string;
}
type Errors = Partial<Record<keyof Values, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CUSTOM = "Custom / personalised journey";
const HOTEL_CATEGORIES = ["Luxury hotel", "5-star hotel", "4-star hotel", "3-star hotel", "Budget hotel"];
const CAR_TYPES = ["Economy cars", "Luxury cars", "SUV / MUV car", "Tempo Traveller", "Coaches"];

function today() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email, like name@example.com.";
  if (v.phone.trim() && !/^[+\d][\d\s().-]{6,19}$/.test(v.phone.trim())) e.phone = "Use digits, spaces and an optional leading +, for example +44 20 7946 0000.";
  if (!v.tour) e.tour = "Choose a tour, or select the custom option.";
  const n = Number(v.travelers);
  if (!Number.isInteger(n) || n < 1 || n > 50) e.travelers = "Enter a whole number between 1 and 50.";
  if (v.date && v.date < today()) e.date = "Pick a date that is today or later.";
  if (v.message.length > 1500) e.message = "Please keep your message under 1,500 characters.";
  return e;
}

export function EnquiryForm() {
  const params = useSearchParams();
  const reduce = useReducedMotion();
  const uid = useId();
  const summaryRef = useRef<HTMLDivElement>(null);

  const initialTour = (() => {
    const slug = params.get("tour");
    const t = slug ? tours.find((x) => x.slug === slug) : undefined;
    if (t) return t.title;
    const svc = getService(params.get("service") ?? "");
    if (svc) return svc.enquiryLabel;
    return params.get("intent") === "custom" ? CUSTOM : "";
  })();

  const [v, setV] = useState<Values>({
    name: "",
    email: "",
    phone: "",
    tour: initialTour,
    travelers: String(Math.min(50, Math.max(1, Number(params.get("travelers")) || 2))),
    children: "0",
    country: "",
    hotel: "",
    city: "",
    carType: "",
    date: "",
    message: params.get("days") ? `I'd like a ${params.get("days")}-day journey. Details from the AI Trip Planner demo:\n${params.get("summary")?.slice(0, 400) ?? ""}\n` : "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);

  const set = (k: keyof Values, val: string) => {
    setV((p) => ({ ...p, [k]: val }));
    if (touched[k]) setErrors(validate({ ...v, [k]: val }));
  };
  const blur = (k: keyof Values) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(v));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(null);
    const errs = validate(v);
    setErrors(errs);
    setTouched({ name: true, email: true, phone: true, tour: true, travelers: true, date: true, message: true });
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setBusy(true);
    const res = await submitEnquiry({
      name: v.name.trim(),
      email: v.email.trim(),
      phone: v.phone.trim() || undefined,
      tour: v.tour,
      travelers: Number(v.travelers),
      children: Number(v.children) || undefined,
      country: v.country.trim() || undefined,
      hotelCategory: v.hotel || undefined,
      city: v.city.trim() || undefined,
      carType: v.carType || undefined,
      date: v.date || undefined,
      message: v.message.trim() || undefined,
    });
    setResult(res);
    setBusy(false);
  }

  const isService = services.some((s) => s.enquiryLabel === v.tour);
  const isCar = v.tour === getService("car-rental")?.enquiryLabel;
  const isHotelSvc = v.tour === getService("hotel-booking")?.enquiryLabel;
  const showCity = isCar || isHotelSvc;
  const showHotel = !isService || isHotelSvc;
  const errorList = (Object.keys(errors) as (keyof Values)[]).filter((k) => errors[k]);
  const showErr = (k: keyof Values) => (touched[k] ? errors[k] : undefined);

  if (result?.ok) {
    return (
      <div role="status" className="rounded-xl border border-emerald/40 bg-emerald/10 p-10 text-center">
        <CheckCircle2 aria-hidden className="mx-auto size-12 text-emerald" />
        <h2 className="mt-5 font-display text-4xl">Thank you</h2>
        <p className="mx-auto mt-3 max-w-[44ch] text-muted">{result.message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Enquiry form" className="space-y-7">
      <AnimatePresence>
        {errorList.length > 0 && Object.keys(touched).length > 0 && (
          <motion.div
            ref={summaryRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: reduce ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="scroll-mt-32 rounded-lg border border-danger/40 bg-danger/10 p-5 outline-none"
          >
            <p className="flex items-center gap-2 font-medium text-danger">
              <AlertCircle aria-hidden className="size-4" /> Please fix {errorList.length} {errorList.length === 1 ? "field" : "fields"}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6 text-sm">
              {errorList.map((k) => (
                <li key={k}>
                  <a href={`#${uid}-${k}`} className="underline underline-offset-4" onClick={(e) => { e.preventDefault(); document.getElementById(`${uid}-${k}`)?.focus(); }}>
                    {errors[k]}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Full name" required error={showErr("name")}>
          <input id={`${uid}-name`} autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} {...aria(`${uid}-name`, showErr("name"))} className={inputCls(!!showErr("name"))} />
        </Field>
        <Field id={`${uid}-email`} label="Email" required error={showErr("email")}>
          <input id={`${uid}-email`} type="email" inputMode="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} {...aria(`${uid}-email`, showErr("email"))} className={inputCls(!!showErr("email"))} />
        </Field>
        <Field id={`${uid}-phone`} label="Phone (optional)" hint="Include country code, e.g. +44" error={showErr("phone")}>
          <input id={`${uid}-phone`} type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")} {...aria(`${uid}-phone`, showErr("phone"), true)} className={inputCls(!!showErr("phone"))} />
        </Field>
        <Field id={`${uid}-tour`} label="Tour or service" required error={showErr("tour")}>
          <select id={`${uid}-tour`} value={v.tour} onChange={(e) => set("tour", e.target.value)} onBlur={() => blur("tour")} {...aria(`${uid}-tour`, showErr("tour"))} className={inputCls(!!showErr("tour"))}>
            <option value="">Select a tour or service…</option>
            <option value={CUSTOM}>{CUSTOM}</option>
            <optgroup label="Services">
              {services.map((s) => (
                <option key={s.slug} value={s.enquiryLabel}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Tours">
            {tours.map((t) => (
              <option key={t.slug} value={t.title}>
                {t.title}
              </option>
            ))}
            </optgroup>
          </select>
        </Field>
        <Field id={`${uid}-country`} label="Country (optional)">
          <input id={`${uid}-country`} autoComplete="country-name" value={v.country} onChange={(e) => set("country", e.target.value)} className={inputCls(false)} />
        </Field>
        <Field id={`${uid}-travelers`} label="Number of travellers" required error={showErr("travelers")}>
          <input id={`${uid}-travelers`} type="number" inputMode="numeric" min={1} max={50} value={v.travelers} onChange={(e) => set("travelers", e.target.value)} onBlur={() => blur("travelers")} {...aria(`${uid}-travelers`, showErr("travelers"))} className={inputCls(!!showErr("travelers"))} />
        </Field>
        <Field id={`${uid}-children`} label="Children (optional)">
          <input id={`${uid}-children`} type="number" inputMode="numeric" min={0} max={20} value={v.children} onChange={(e) => set("children", e.target.value)} className={inputCls(false)} />
        </Field>
        {showHotel && (
          <Field id={`${uid}-hotel`} label="Hotel category (optional)">
            <select id={`${uid}-hotel`} value={v.hotel} onChange={(e) => set("hotel", e.target.value)} className={inputCls(false)}>
              <option value="">No preference</option>
              {HOTEL_CATEGORIES.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </Field>
        )}
        {isCar && (
          <Field id={`${uid}-car`} label="Car type (optional)">
            <select id={`${uid}-car`} value={v.carType} onChange={(e) => set("carType", e.target.value)} className={inputCls(false)}>
              <option value="">No preference</option>
              {CAR_TYPES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>
        )}
        {showCity && (
          <Field id={`${uid}-city`} label={isCar ? "City you need the car" : "City you need the hotel"}>
            <input id={`${uid}-city`} value={v.city} onChange={(e) => set("city", e.target.value)} className={inputCls(false)} />
          </Field>
        )}
        <Field id={`${uid}-date`} label="Preferred travel date" hint="Flexible? Leave blank." error={showErr("date")}>
          <DatePicker id={`${uid}-date`} value={v.date} onChange={(d) => set("date", d)} min={today()} invalid={!!showErr("date")} />
        </Field>
      </div>

      <Field id={`${uid}-message`} label="Additional requirements" hint={`${v.message.length}/1500`} error={showErr("message")}>
        <textarea id={`${uid}-message`} rows={5} value={v.message} onChange={(e) => set("message", e.target.value)} onBlur={() => blur("message")} {...aria(`${uid}-message`, showErr("message"), true)} className={cn(inputCls(!!showErr("message")), "min-h-36 resize-y py-4")} placeholder="Interests, dietary needs, mobility, celebrations…" />
      </Field>

      <AnimatePresence>
        {result && !result.ok && (
          <motion.div role="status" initial={{ opacity: 0, y: reduce ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-lg border border-gold/40 bg-gold/10 p-5">
            <p className="flex items-start gap-3 text-sm">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>
                <strong className="font-medium">Not sent.</strong> {result.message}
              </span>
            </p>
            {result.fallbackHref && (
              <a href={result.fallbackHref} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-medium text-gold-fg transition-[filter] hover:brightness-110">
                <Mail aria-hidden className="size-4" /> Open in my email app
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={busy}>
          {busy ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <Send aria-hidden className="size-5" />}
          {busy ? "Sending…" : "Send enquiry"}
        </Button>
        <p className="text-sm text-muted">We reply personally, usually within one working day.</p>
      </div>
    </form>
  );
}

function aria(id: string, error?: string, hasHint = false) {
  const described = [error ? `${id}-err` : null, hasHint ? `${id}-hint` : null].filter(Boolean).join(" ");
  return { "aria-invalid": error ? true : undefined, "aria-describedby": described || undefined };
}

const inputCls = (bad: boolean) =>
  cn(
    "min-h-12 w-full rounded-md border bg-surface px-4 text-base outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted/70 focus:border-gold focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--gold)_18%,transparent)] sm:text-[0.95rem]",
    bad ? "border-danger" : "border-line-strong",
  );

function Field({ id, label, required, hint, error, children }: { id: string; label: string; required?: boolean; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
        {required && (
          <span aria-hidden className="ml-1 text-gold">
            *
          </span>
        )}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p id={`${id}-err`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-1.5 flex items-start gap-1.5 overflow-hidden text-sm text-danger">
            <AlertCircle aria-hidden className="mt-0.5 size-3.5 shrink-0" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
