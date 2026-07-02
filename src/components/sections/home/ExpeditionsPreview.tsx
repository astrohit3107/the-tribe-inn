"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Clock, Sparkle } from "lucide-react";
import { expeditions } from "@/lib/content/expeditions";
import { Media } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function ExpeditionsPreview() {
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-cream-light py-24 sm:py-32">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Curated Journeys"
            title="Expeditions from your doorstep"
            intro="Small groups, local guides and experiences designed to be felt, not ticked off."
          />
          <div className="hidden shrink-0 gap-3 sm:flex">
            <SliderButton dir={-1} onClick={() => scrollBy(-1)} />
            <SliderButton dir={1} onClick={() => scrollBy(1)} />
          </div>
        </div>
      </div>

      {/* Horizontal slider */}
      <div
        ref={scroller}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-4 sm:px-8 lg:px-12"
      >
        {expeditions.map((exp) => (
          <Link
            key={exp.slug}
            href={`/expeditions/${exp.slug}`}
            className="group relative w-[85vw] shrink-0 snap-start overflow-hidden rounded-4xl shadow-soft transition-shadow duration-500 hover:shadow-lift sm:w-[440px]"
          >
            <Media
              media={exp.cardMedia}
              rounded="rounded-4xl"
              className="aspect-[3/4] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
              sizes="(max-width: 640px) 85vw, 440px"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-cream-light">
              <span className="eyebrow text-cream/70">{exp.tagline}</span>
              <h3 className="mt-2 font-serif text-2xl">{exp.name}</h3>
              <p className="mt-2 max-w-xs text-sm text-cream/80">{exp.shortDescription}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cream-light">
                Explore
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
              <div className="mt-4 flex items-center gap-4 text-[0.7rem] uppercase tracking-wide text-cream/60">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {exp.duration}
                </span>
              </div>
            </div>
          </Link>
        ))}

        {/* Future expedition placeholder */}
        <div className="relative flex w-[85vw] shrink-0 snap-start flex-col items-center justify-center rounded-4xl border border-dashed border-forest/25 bg-cream p-10 text-center sm:w-[440px]">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest/8 text-forest">
            <Sparkle className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <h3 className="mt-6 font-serif text-2xl text-forest-deep">More on the way</h3>
          <p className="mt-3 max-w-xs text-sm text-stone">
            New seasonal expeditions are being crafted. Tell us what you&apos;d love to experience in the mountains.
          </p>
          <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest">
            Suggest an experience <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SliderButton({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 1 ? "Next expeditions" : "Previous expeditions"}
      className={cn(
        "inline-flex h-12 w-12 items-center justify-center rounded-full border border-forest/20 text-forest transition-all duration-300 hover:bg-forest hover:text-cream-light",
      )}
    >
      {dir === 1 ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
    </button>
  );
}
