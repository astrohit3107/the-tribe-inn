import type { Metadata } from "next";
import { Leaf } from "lucide-react";
import { cafeGallery, cafeHero, cafeIntro, menuSections } from "@/lib/content/cafe";
import { siteConfig } from "@/lib/site";
import { Hero } from "@/components/sections/Hero";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { MasonryGallery } from "@/components/sections/MasonryGallery";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { CoffeeExperience } from "@/components/sections/cafe/CoffeeExperience";
import { FeaturedDishes } from "@/components/sections/cafe/FeaturedDishes";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tribe Osiya Café — Eat Local. Feel Tribal. | Rakchham, Kinnaur",
  description:
    "Wood-fired mountain breakfasts, traditional Kinnauri cooking, hand-pulled coffee and fireside dinners at Tribe Osiya Café in Rakchham, Sangla Valley.",
  alternates: { canonical: "/cafe" },
  openGraph: {
    title: "Tribe Osiya Café — Eat Local. Feel Tribal.",
    description:
      "Mountain food, made slow. Orchard-fresh, wood-fired and served where the valley meets the sky.",
    url: "/cafe",
    type: "website",
    images: [{ url: "/images/cafe-hero.jpg", width: 2000, height: 1333, alt: "Tribe Osiya Café, Rakchham" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tribe Osiya Café — Eat Local. Feel Tribal.",
    description: "Mountain food, made slow, in Rakchham, Sangla Valley.",
    images: ["/images/cafe-hero.jpg"],
  },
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

      <CoffeeExperience />

      <FeaturedDishes />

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

      <MasonryGallery
        items={cafeGallery}
        eyebrow="The Café"
        title="Wood, warmth and a long table"
        intro="Inside Tribe Osiya Café — the room, the counter, and the people who fill it."
        background="cream-light"
      />

      <InstagramSection
        handle="thetribe_osiyacafe"
        profileUrl={siteConfig.social.instagramCafe}
        eyebrow="On Instagram"
        title="Follow Tribe Osiya Café"
        intro="Daily specials, fresh bakes and the view from the terrace — see what's cooking."
        fallbackMedia={cafeGallery}
        background="cream"
      />

      <BookingCTA
        title="A Table Is Always Ready"
        subtitle="Staying with us or simply passing through Rakchham — pull up a chair by the fire."
      />
    </>
  );
}
