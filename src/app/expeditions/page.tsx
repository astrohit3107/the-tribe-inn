import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Signal, CalendarRange } from "lucide-react";
import { expeditionsHub, expeditions } from "@/lib/content/expeditions";
import { Hero } from "@/components/sections/Hero";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingCTA } from "@/components/sections/BookingCTA";

export const metadata: Metadata = {
  title: "Expeditions — Experiences Beyond Stay",
  description:
    "Guided stargazing, yoga retreats and adventure expeditions from The Tribe Inn — a boutique basecamp in the Sangla Valley, Kinnaur.",
  alternates: { canonical: "/expeditions" },
};

export default function ExpeditionsPage() {
  return (
    <>
      <Hero
        media={expeditionsHub.hero}
        eyebrow={expeditionsHub.eyebrow}
        title={expeditionsHub.title}
        size="tall"
      />

      {/* Intro */}
      <section className="bg-cream-light py-24 sm:py-32">
        <div className="container-narrow">
          <SectionHeading eyebrow="A Basecamp for Experiences" title="More than a place to stay" align="center" />
          <div className="mt-8 space-y-5">
            {expeditionsHub.intro.map((p, i) => (
              <Reveal key={i} delay={0.04 * i}>
                <p className="text-center text-base leading-relaxed text-stone sm:text-lg">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Expedition cards */}
      <section className="bg-cream py-16 pb-28 sm:pb-32">
        <div className="container-wide space-y-8">
          {expeditions.map((exp, i) => (
            <Reveal key={exp.slug} delay={0.05 * i}>
              <Link
                href={`/expeditions/${exp.slug}`}
                className="group grid overflow-hidden rounded-4xl border border-forest/10 bg-cream-light shadow-soft transition-all duration-500 ease-luxe hover:shadow-lift lg:grid-cols-2"
              >
                <div className="relative overflow-hidden">
                  <Media
                    media={exp.cardMedia}
                    rounded="rounded-none"
                    className="aspect-[16/11] h-full w-full transition-transform duration-700 ease-luxe group-hover:scale-105 lg:aspect-auto lg:min-h-[26rem]"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                  <span className="absolute left-6 top-6 rounded-full bg-forest-deep/70 px-4 py-1.5 text-xs uppercase tracking-wide text-cream-light backdrop-blur-sm">
                    {`Expedition 0${i + 1}`}
                  </span>
                </div>

                <div className="flex flex-col justify-center p-9 sm:p-12">
                  <span className="eyebrow">
                    <span className="h-px w-6 bg-forest-soft/50" />
                    {exp.tagline}
                  </span>
                  <h2 className="mt-4 font-serif text-3xl text-forest-deep sm:text-4xl">{exp.name}</h2>
                  <p className="mt-4 max-w-md leading-relaxed text-stone">{exp.shortDescription}</p>

                  <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-forest-soft">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="h-4 w-4" /> {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Signal className="h-4 w-4" /> {exp.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CalendarRange className="h-4 w-4" /> {exp.bestSeason.split("(")[0].trim()}
                    </span>
                  </div>

                  <span className="mt-8 inline-flex items-center gap-2 font-medium text-forest">
                    Explore this expedition
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <BookingCTA
        title="Design Your Days in the Mountains"
        subtitle="Combine expeditions with your stay, or ask us to craft something bespoke for your group."
      />
    </>
  );
}
