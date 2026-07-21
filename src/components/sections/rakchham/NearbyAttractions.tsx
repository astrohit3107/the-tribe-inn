import { MapPin } from "lucide-react";
import { nearbyAttractions } from "@/lib/content/adventures";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Places worth reaching from Rakchham, with a rough travel time on each card.
 */
export function NearbyAttractions() {
  return (
    <section className="bg-cream-light py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow={nearbyAttractions.eyebrow}
          title={nearbyAttractions.title}
          intro={nearbyAttractions.intro}
          align="center"
        />

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nearbyAttractions.items.map((item, i) => (
            <Reveal key={item.id} delay={0.04 * (i % 3)} className="block h-full">
              <li className="group flex h-full list-none flex-col overflow-hidden rounded-3xl bg-cream shadow-soft transition-shadow duration-500 hover:shadow-lift">
                <div className="overflow-hidden">
                  <Media
                    media={item.media}
                    rounded="rounded-none"
                    className="aspect-[3/2] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <span className="inline-flex items-center gap-1.5 text-[0.7rem] uppercase tracking-micro text-forest/55">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.distance}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-forest-deep">{item.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">
                    {item.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
