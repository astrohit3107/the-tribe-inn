import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Check,
  Users,
  Backpack,
  CalendarRange,
  Clock,
  Signal,
  Star,
} from "lucide-react";
import { expeditions, getExpedition } from "@/lib/content/expeditions";
import { siteConfig, whatsappHref } from "@/lib/site";
import { Hero } from "@/components/sections/Hero";
import { Media } from "@/components/ui/Media";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { cn } from "@/lib/utils";

/** Pre-render all expedition pages at build time. */
export function generateStaticParams() {
  return expeditions.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const exp = getExpedition(params.slug);
  if (!exp) return {};
  return {
    title: `${exp.name} — ${exp.tagline}`,
    description: exp.shortDescription,
    alternates: { canonical: `/expeditions/${exp.slug}` },
    openGraph: {
      title: `${exp.name} · ${siteConfig.name}`,
      description: exp.shortDescription,
    },
  };
}

const accentText: Record<string, string> = {
  teal: "text-teal",
  forest: "text-forest",
  bark: "text-bark",
};
const accentBg: Record<string, string> = {
  teal: "bg-teal/10 text-teal",
  forest: "bg-forest/10 text-forest",
  bark: "bg-bark/10 text-bark",
};

export default function ExpeditionDetailPage({ params }: { params: { slug: string } }) {
  const exp = getExpedition(params.slug);
  if (!exp) notFound();

  const detailBlocks = [
    { title: "What's Included", icon: Check, items: exp.included },
    { title: "Who Can Join", icon: Users, items: exp.whoCanJoin },
    { title: "Things to Carry", icon: Backpack, items: exp.thingsToCarry },
  ];

  return (
    <>
      <Hero
        media={exp.hero}
        eyebrow={exp.tagline}
        title={exp.name}
        subtitle={exp.shortDescription}
        size="tall"
      />

      {/* Intro + at a glance */}
      <section className="bg-cream-light py-24 sm:py-32">
        <div className="container-wide grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="The Experience" title={exp.tagline} />
            <div className="mt-6 space-y-5">
              {exp.intro.map((p, i) => (
                <Reveal key={i} delay={0.04 * i}>
                  <p className="text-base leading-relaxed text-stone sm:text-[1.05rem]">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <aside className="sticky top-28 rounded-4xl border border-forest/10 bg-cream p-8 shadow-soft">
              <h3 className="font-serif text-xl text-forest-deep">At a glance</h3>
              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className={cn("mt-0.5 h-5 w-5", accentText[exp.accent])} />
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-stone">Duration</dt>
                    <dd className="text-forest-deep">{exp.duration}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Signal className={cn("mt-0.5 h-5 w-5", accentText[exp.accent])} />
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-stone">Difficulty</dt>
                    <dd className="text-forest-deep">{exp.difficulty}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarRange className={cn("mt-0.5 h-5 w-5", accentText[exp.accent])} />
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-stone">Best Season</dt>
                    <dd className="text-forest-deep">{exp.bestSeason}</dd>
                  </div>
                </div>
              </dl>
              <div className="mt-8">
                <Button href="/contact" variant="primary" className="w-full">
                  Book This Experience
                </Button>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Highlights" title="What you'll experience" align="center" />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {exp.highlights.map((h, i) => (
              <Reveal key={h.title} delay={0.03 * (i % 3)}>
                <article className="h-full rounded-3xl border border-forest/10 bg-cream-light p-8 shadow-soft transition-transform duration-500 hover:-translate-y-1">
                  <div className={cn("flex h-14 w-14 items-center justify-center rounded-2xl", accentBg[exp.accent])}>
                    <Icon name={h.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-serif text-xl text-forest-deep">{h.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">{h.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="bg-forest-deep py-24 text-cream-light sm:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="The Itinerary" title="How the day unfolds" tone="light" align="center" />
          <div className="mx-auto mt-16 max-w-3xl">
            <ol className="relative border-l border-cream/20 pl-8 sm:pl-10">
              {exp.itinerary.map((step, i) => (
                <Reveal as="li" key={i} delay={0.04 * i} className="relative mb-10 last:mb-0">
                  <span className="absolute -left-[41px] flex h-6 w-6 items-center justify-center rounded-full bg-cream-light text-[0.6rem] font-semibold text-forest-deep sm:-left-[49px]">
                    {i + 1}
                  </span>
                  <span className="text-xs uppercase tracking-micro text-cream/50">{step.time}</span>
                  <h3 className="mt-1 font-serif text-xl text-cream-light">{step.title}</h3>
                  <p className="mt-2 text-cream/70">{step.description}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Details: included / who / carry */}
      <section className="bg-cream-light py-24 sm:py-32">
        <div className="container-wide grid gap-8 lg:grid-cols-3">
          {detailBlocks.map((block, i) => (
            <Reveal key={block.title} delay={0.05 * i}>
              <div className="h-full rounded-4xl border border-forest/10 bg-cream p-8 shadow-soft">
                <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", accentBg[exp.accent])}>
                  <block.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-serif text-2xl text-forest-deep">{block.title}</h3>
                <ul className="mt-6 space-y-3">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-stone">
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", accentText[exp.accent])} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Gallery" title="Glimpses" align="center" />
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {exp.gallery.map((g, i) => (
              <Reveal key={g.id} delay={0.03 * i}>
                {/* Replace with original property image */}
                <Media
                  media={g}
                  rounded="rounded-2xl"
                  className={cn("w-full", i % 2 === 0 ? "aspect-[3/4]" : "aspect-[3/4] lg:mt-8")}
                  sizes="(max-width:1024px) 50vw, 25vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-cream-light py-24 sm:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Packages" title="Choose your journey" align="center" />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {exp.packages.map((pkg, i) => (
              <Reveal key={pkg.name} delay={0.05 * i}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-4xl border p-8 shadow-soft transition-transform duration-500 hover:-translate-y-1",
                    pkg.featured
                      ? "border-forest bg-forest text-cream-light shadow-lift"
                      : "border-forest/10 bg-cream",
                  )}
                >
                  {pkg.featured && (
                    <span className="absolute -top-3 left-8 inline-flex items-center gap-1 rounded-full bg-cream-light px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-forest">
                      <Star className="h-3 w-3 fill-forest" /> Most loved
                    </span>
                  )}
                  <h3 className={cn("font-serif text-2xl", pkg.featured ? "text-cream-light" : "text-forest-deep")}>
                    {pkg.name}
                  </h3>
                  <p className={cn("mt-1 text-sm", pkg.featured ? "text-cream/70" : "text-stone")}>{pkg.duration}</p>
                  <p className={cn("mt-5 font-serif text-3xl", pkg.featured ? "text-cream-light" : "text-forest-deep")}>
                    {pkg.price}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {pkg.highlights.map((h) => (
                      <li
                        key={h}
                        className={cn(
                          "flex items-start gap-3 text-sm",
                          pkg.featured ? "text-cream/85" : "text-stone",
                        )}
                      >
                        <Check className={cn("mt-0.5 h-4 w-4 shrink-0", pkg.featured ? "text-cream-light" : accentText[exp.accent])} />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button
                      href={whatsappHref(`Hi! I'm interested in the "${pkg.name}" (${exp.name}) at The Tribe Inn.`)}
                      external
                      variant={pkg.featured ? "light" : "ghost"}
                      className="w-full"
                    >
                      Enquire
                    </Button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-narrow">
          <SectionHeading eyebrow="Good to Know" title="Frequently asked" align="center" />
          <div className="mt-12">
            <Accordion items={exp.faqs} />
          </div>
        </div>
      </section>

      <BookingCTA
        title="Book This Experience"
        subtitle={`Reserve your place on the ${exp.name} — small groups, led by locals, under Himalayan skies.`}
      />
    </>
  );
}
