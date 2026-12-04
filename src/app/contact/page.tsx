import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { TripAdvisorLogo } from "@/components/common/TripAdvisorLogo";
import { site } from "@/config/site";
import { PageHeader } from "@/components/common/PageHeader";
import { Skeleton } from "@/components/common/primitives";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: "Enquire about a tour or ask us to design a custom journey across India.",
};

export default function ContactPage() {
  const rows = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Mail, label: "Second email", value: site.alternateEmail, href: `mailto:${site.alternateEmail}` },
    { icon: Phone, label: "Phone / WhatsApp", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: Phone, label: "Second phone", value: site.alternatePhone, href: `tel:${site.alternatePhone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Registered office", value: site.address, href: site.mapUrl, external: true },
    { icon: MapPin, label: "Corporate office", value: site.corporateOffice },
    { icon: MapPin, label: "Associate offices", value: site.associateOffices.join(", ") },
  ];
  return (
    <>
      <PageHeader
        eyebrow="Contact & booking"
        title={<>Tell us about your <span className="italic text-gold">journey</span></>}
        lead="Pick a tour or describe something new. A real person will reply with an itemised, no-surprise quote."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <div className="container-x grid gap-14 py-14 sm:py-20 lg:grid-cols-[1fr_380px] lg:gap-20">
        <div>
          <Suspense fallback={<Skeleton className="h-[420px] rounded-lg" />}>
            <EnquiryForm />
          </Suspense>
        </div>
        <aside aria-label="Contact details" className="space-y-8 lg:pt-2">
          <ul className="space-y-6">
            {rows.map((r) => (
              <li key={r.label} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                  <r.icon aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">{r.label}</p>
                  {r.href ? (
                    <a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-lg transition-colors hover:text-gold">
                      {r.value}
                    </a>
                  ) : (
                    <p className="text-lg">{r.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="overflow-hidden rounded-xl border border-line">
            <iframe
              title="Discovery Taj office in Agra on Google Maps"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-64 w-full border-0"
            />
          </div>
          <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="-mt-4 inline-flex min-h-11 items-center text-sm text-gold underline underline-offset-4">
            Open in Google Maps
          </a>
          <p className="text-sm text-muted">
            Prefer to read what guests say first? See our{" "}
            <a href={site.tripadvisor} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4">
              <TripAdvisorLogo className="align-middle" markClassName="size-5" /> reviews
            </a>
            .
          </p>
        </aside>
      </div>
    </>
  );
}
