import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { tours } from "@/data/tours";
import { Counter, Marquee } from "@/components/common/primitives";
import { Reveal } from "@/components/common/Reveal";

const places = ["Taj Mahal", "Agra Fort", "Amber Fort", "Hawa Mahal", "City Palace", "Qutub Minar", "Humayun's Tomb", "Red Fort", "Fatehpur Sikri", "Prem Mandir", "Jantar Mantar", "India Gate", "Chand Baori", "Jama Masjid"];

export function StatsStrip() {
  const attractions = destinations.reduce((n, d) => n + d.experiences, 0);
  const stats = [
    { n: tours.length, l: "Curated tours" },
    { n: destinations.length, l: "Destinations" },
    { n: attractions, l: "Experiences to choose from" },
    { n: experiences.length, l: "Experience themes" },
  ];
  return (
    <section aria-label="At a glance" className="border-y border-line bg-surface/40 py-10">
      <div className="container-x">
        <Reveal>
          <dl className="grid grid-cols-2 gap-y-8 text-center md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l}>
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-5xl text-gold">
                  <Counter to={s.n} />
                </dd>
                <p aria-hidden className="mt-1 text-sm text-muted">
                  {s.l}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
      <div className="mt-10" aria-hidden>
        <Marquee>
          {places.map((p) => (
            <span key={p} className="flex items-center gap-12 font-display text-3xl text-muted/80 sm:text-4xl">
              {p}
              <span className="text-gold">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
