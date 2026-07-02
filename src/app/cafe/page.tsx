import type { Metadata } from "next";
import { Instagram, Leaf } from "lucide-react";
import { cafeHero, cafeIntro, menuSections } from "@/lib/content/cafe";
import { siteConfig } from "@/lib/site";
import { Hero } from "@/components/sections/Hero";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The Café — Osiya Café at The Tribe Inn",
  description:
    "Wood-fired mountain breakfasts, slow-cooked Himachali cuisine, mountain coffee and fireside dinners at Osiya Café, The Tribe Inn, Rakchham.",
  alternates: { canonical: "/cafe" },
};

export default function CafePage() {
  return (
    <>
      <Hero
        media={cafeHero.media}
        eyebrow={cafeHero.eyebrow}
        title={cafeHero.title}
        subtitle={cafeHero.subtitle}
        size="tall"
      />

      {/* Intro */}
      <section className="bg-cream-light py-24 sm:py-32">
        <div className="container-wide grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow={cafeIntro.eyebrow} title={cafeIntro.title} />
            <div className="mt-6 space-y-5">
              {cafeIntro.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.04 * i}>
                  <p className="text-base leading-relaxed text-stone sm:text-[1.05rem]">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal>
            {/* Replace with original property image */}
            <Media media={cafeIntro.media} className="aspect-[4/5] w-full shadow-lift" sizes="(max-width:1024px) 100vw, 50vw" />
          </Reveal>
        </div>
      </section>

      {/* Menu sections */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-wide">
          <SectionHeading
            eyebrow="The Menu"
            title="What&rsquo;s on the table"
            intro="Our menu shifts with the season and the valley&rsquo;s harvest. A taste of what to expect."
            align="center"
          />
        </div>

        <div className="mt-20 space-y-24 sm:space-y-28">
          {menuSections.map((section, idx) => {
            const flip = idx % 2 === 1;
            return (
              <div key={section.id} className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn(flip && "lg:order-2")}>
                  {/* Replace with original property image */}
                  <Media
                    media={section.media}
                    className="aspect-[5/4] w-full shadow-lift"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                </Reveal>

                <div className={cn(flip && "lg:order-1")}>
                  <span className="eyebrow">
                    <span className="h-px w-6 bg-forest-soft/50" />
                    {`0${idx + 1}`}
                  </span>
                  <h3 className="mt-3 font-serif text-3xl text-forest-deep sm:text-4xl">{section.title}</h3>
                  <p className="mt-3 text-stone">{section.blurb}</p>

                  <ul className="mt-8 divide-y divide-forest/10">
                    {section.items.map((item) => (
                      <li key={item.name} className="flex items-start justify-between gap-4 py-4">
                        <div>
                          <p className="font-medium text-forest-deep">{item.name}</p>
                          <p className="mt-1 text-sm text-stone">{item.description}</p>
                        </div>
                        {item.tag && (
                          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-forest/8 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-wide text-forest">
                            {item.tag === "Local" || item.tag === "Vegan" ? <Leaf className="h-3 w-3" /> : null}
                            {item.tag}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Instagram callout */}
      <section className="bg-cream-light py-20">
        <div className="container-narrow text-center">
          <Reveal>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest/10 text-forest">
              <Instagram className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-serif text-3xl text-forest-deep">Follow Osiya Café</h2>
            <p className="mx-auto mt-3 max-w-md text-stone">
              Daily specials, fresh bakes and the view from the terrace — see what&rsquo;s cooking.
            </p>
            <div className="mt-8">
              <Button href={siteConfig.social.instagramCafe} external variant="ghost">
                <Instagram className="h-4 w-4" /> @thetribe_osiyacafe
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <BookingCTA
        title="A Table Is Always Ready"
        subtitle="Staying with us or simply passing through Rakchham — pull up a chair by the fire."
      />
    </>
  );
}
