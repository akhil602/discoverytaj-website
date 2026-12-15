import Image from "next/image";
import Link from "@/components/common/Link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, site } from "@/config/site";
import { TripAdvisorLogo } from "@/components/common/TripAdvisorLogo";
import { Logo } from "@/components/common/Logo";
import { SocialIcon } from "@/components/common/primitives";
import { Newsletter } from "@/components/forms/Newsletter";

const certificates = [
  {
    src: "/certificates/ata-citizen-of-alliance.webp",
    title: "Agra Tourism Alliance · ATA-1002",
    alt: "Agra Tourism Alliance Citizen of Alliance certificate issued to Discovery Taj (India), Tour Operator, membership ATA-1002",
    width: 1536,
    height: 1024,
  },
  {
    src: "/certificates/iatte-membership.webp",
    title: "IATTE Membership · IATTE/20-21/108",
    alt: "Indian Association of Travel & Tourism Experts certificate of membership issued to Discovery Taj",
    width: 1600,
    height: 1132,
  },
] as const;

function Col({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted">{title}</h2>
      <ul className="space-y-0">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="inline-flex min-h-8 items-center text-[0.95rem] transition-colors hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-line bg-surface/40 noise">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_2fr]">
          <div className="space-y-8">
            <Logo className="h-16 sm:h-20" />
            <p className="max-w-sm text-muted">{site.description}</p>
            <div className="max-w-md">
              <Newsletter />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Col title="Explore" links={footerLinks.explore} />
            <Col title="Services" links={footerLinks.services} />
            <Col title="Destinations" links={footerLinks.destinations} />
            <Col title="Company" links={footerLinks.company} />
          </div>
        </div>

        <section aria-label="Accreditations and memberships" className="mt-14 border-t border-line pt-8">
          <ul className="grid gap-5 sm:grid-cols-2 lg:max-w-3xl">
            {certificates.map((c) => (
              <li key={c.src}>
                <a
                  href={c.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View certificate: ${c.title}`}
                  className="group block"
                >
                  <Image src={c.src} alt={c.alt} width={c.width} height={c.height} sizes="(min-width: 1024px) 384px, (min-width: 640px) 45vw, 100vw" loading="lazy" unoptimized className="h-auto w-full" />
                  <span className="mt-3 block text-sm text-muted transition-colors group-hover:text-gold">
                    {c.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 grid gap-x-4 gap-y-0 border-t border-line pt-8 text-sm text-muted sm:grid-cols-2 lg:grid-cols-3">
          <a href={`mailto:${site.email}`} className="inline-flex min-h-8 items-center gap-3 transition-colors hover:text-fg">
            <Mail aria-hidden className="size-4 text-gold" /> {site.email}
          </a>
          <a href={`mailto:${site.alternateEmail}`} className="inline-flex min-h-8 items-center gap-3 transition-colors hover:text-fg">
            <Mail aria-hidden className="size-4 text-gold" /> {site.alternateEmail}
          </a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex min-h-8 items-center gap-3 transition-colors hover:text-fg">
            <Phone aria-hidden className="size-4 text-gold" /> {site.phone}
          </a>
          <a href={`tel:${site.alternatePhone.replace(/\s/g, "")}`} className="inline-flex min-h-8 items-center gap-3 transition-colors hover:text-fg">
            <Phone aria-hidden className="size-4 text-gold" /> {site.alternatePhone}
          </a>
          <p className="inline-flex items-center gap-3">
            <MapPin aria-hidden className="size-4 text-gold" /> {site.address}
          </p>
          <a href={site.tripadvisor} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center gap-3 transition-colors hover:text-fg sm:col-span-2 lg:col-span-3">
            Review us on <TripAdvisorLogo className="text-fg" markClassName="size-6" />
          </a>
          <Link href="/credits/" className="inline-flex min-h-8 items-center underline underline-offset-4 transition-colors hover:text-fg sm:col-span-2 lg:col-span-3">
            Photo credits
          </Link>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {site.name}. All rights reserved. Designed and developed by Techentiz LLP.
          </p>
          <ul className="flex gap-2">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-gold hover:text-gold"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
