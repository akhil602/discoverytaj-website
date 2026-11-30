import Link from "@/components/common/Link";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/data/experiences";
import { SafeImage } from "@/components/common/SafeImage";
import { Stagger, StaggerItem } from "@/components/common/Reveal";
import { cn } from "@/lib/cn";

const spans: Record<string, string> = {
  heritage: "md:col-span-2 md:row-span-2",
  royal: "md:col-span-2",
  food: "",
  spiritual: "",
  photography: "",
  sunrise: "",
  shopping: "md:col-span-2",
  "local-life": "sm:col-span-2 md:col-span-4",
};

export function ExperienceBento() {
  return (
    <Stagger className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 md:grid-flow-dense md:grid-cols-4 md:auto-rows-[200px]">
      {experiences.map((e) => (
        <StaggerItem key={e.id} className={cn("h-full", spans[e.id], e.id === "heritage" && "sm:col-span-2")}>
          <Link
            href={`/tours/?interest=${e.interest}`}
            className="group relative flex h-full overflow-hidden rounded-lg border border-line bg-surface shadow-e1 transition-[transform,box-shadow,border-color] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1 hover:border-gold/50 hover:shadow-e2"
          >
            <SafeImage name={e.image} alt="" sizes="(min-width: 768px) 30vw, 100vw" className="transition-transform duration-[1100ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.08]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent transition-opacity duration-500 group-hover:from-black/90" />
            <div className="relative mt-auto w-full p-5 text-white sm:p-6">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl">{e.title}</h3>
                  <p className="mt-1.5 max-w-[34ch] translate-y-1 text-sm text-white/80 opacity-90 transition-[transform,opacity] duration-500 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">{e.blurb}</p>
                </div>
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur-sm transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-fg">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </div>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
