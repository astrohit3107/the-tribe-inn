import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { properties } from "@/lib/content/properties";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { hero as rakchhamHero } from "@/lib/content/home";

export const metadata: Metadata = {
  title: "Our Properties — Rakchham, Sangla, Tapri & Bari",
  description:
    "Four Tribe Inn stays across Kinnaur — Rakchham in the Baspa valley, Sangla, Tapri on the Sutlej and Bari in Kalpa block.",
  alternates: { canonical: "/properties" },
};

/** Rakchham is the flagship and lives on the home page, so it is listed first. */
const cards = [
  {
    slug: "",
    href: "/",
    name: "Tribe Inn Rakchham",
    shortName: "Rakchham",
    eyebrow: "Rakchham · Baspa Valley",
    blurb:
      "The flagship. A riverside retreat at 3,000 metres between Sangla and Chitkul, with the darkest skies we know.",
    media: rakchhamHero.media,
  },
  ...properties.map((p) => ({
    slug: p.slug,
    href: `/properties/${p.slug}`,
    name: p.name,
    shortName: p.shortName,
    eyebrow: p.eyebrow,
    blurb: p.subtitle,
    media: p.hero,
  })),
];

export default function PropertiesPage() {
  return (
    <>
      <main className="bg-cream-light pb-24 pt-36 sm:pb-32 sm:pt-44">
        <div className="container-wide">
          <SectionHeading
            as="h1"
            eyebrow="The Tribe Inn"
            title="Four stays across Kinnaur"
            intro="One valley, four very different nights in it — from the road in at Tapri to the last light at Rakchham."
            align="center"
          />

          <ul className="mt-16 grid gap-8 md:grid-cols-2">
            {cards.map((c, i) => (
              <Reveal key={c.href} delay={0.06 * (i % 2)} className="block h-full">
                <li className="h-full list-none">
                  <Link
                    href={c.href}
                    className="group flex h-full flex-col overflow-hidden rounded-4xl bg-cream shadow-soft transition-shadow duration-500 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <div className="overflow-hidden">
                      <Media
                        media={c.media}
                        rounded="rounded-none"
                        className="aspect-[16/10] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-8 sm:p-10">
                      <span className="eyebrow">
                        <span className="h-px w-6 bg-forest-soft/50" />
                        {c.eyebrow}
                      </span>
                      <h2 className="mt-3 font-serif text-3xl text-forest-deep">{c.name}</h2>
                      <p className="mt-4 flex-1 leading-relaxed text-stone">{c.blurb}</p>
                      <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors group-hover:text-forest-deep">
                        Explore {c.shortName}
                        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </main>

      <BookingCTA
        title="Not Sure Which One?"
        subtitle="Tell us when you're travelling and what you're after — we'll point you at the right valley."
      />
    </>
  );
}
