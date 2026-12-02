import type { Metadata } from "next";
import Link from "@/components/common/Link";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import { img } from "@/config/images";
import { PageHeader } from "@/components/common/PageHeader";
import { SafeImage } from "@/components/common/SafeImage";
import { ButtonLink } from "@/components/common/Button";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt, openGraph: { images: [img(a.image).src] } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <PageHeader eyebrow={`${a.category} · ${a.readMinutes} min read`} title={a.title} lead={a.excerpt} crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }, { label: a.title }]} />
      <article className="container-x max-w-3xl py-14 sm:py-20">
        <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-xl border border-line">
          <SafeImage name={a.image} priority sizes="(min-width: 768px) 768px, 100vw" />
        </div>
        <div className="space-y-14">
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-3xl sm:text-4xl">{s.heading}</h2>
              <div className="mt-5 space-y-5 text-lg leading-relaxed text-muted">
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              {s.image && (
                <figure className="mt-8">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-line">
                    <SafeImage name={s.image} alt={s.alt ?? s.heading} sizes="(min-width: 768px) 768px, 100vw" />
                  </div>
                  {s.alt && <figcaption className="mt-2 text-sm text-muted">{s.alt}</figcaption>}
                </figure>
              )}
            </section>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          <ButtonLink href="/ai-trip-planner/">Plan around this</ButtonLink>
          <ButtonLink href="/tours/" variant="secondary">
            Browse tours
          </ButtonLink>
        </div>
        <aside aria-label="More from the journal" className="mt-20 border-t border-line pt-10">
          <h2 className="font-display text-3xl">More to read</h2>
          <ul className="mt-6 space-y-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/journal/${m.slug}/`} className="inline-flex min-h-11 items-center text-lg transition-colors hover:text-gold">
                  {m.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </article>
    </>
  );
}
