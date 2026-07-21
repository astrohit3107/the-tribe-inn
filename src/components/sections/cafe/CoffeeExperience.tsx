import { coffee } from "@/lib/content/cafe";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * The coffee menu, as cards. Deliberately darker than the surrounding sections
 * so the café page has its own rhythm rather than one long cream scroll.
 */
export function CoffeeExperience() {
  return (
    <section className="bg-forest-deep py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow={coffee.eyebrow}
          title={coffee.title}
          intro={coffee.intro}
          align="center"
          tone="light"
        />

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coffee.items.map((item, i) => (
            <Reveal key={item.id} delay={0.05 * (i % 3)} className="block h-full">
              <li className="group flex h-full list-none flex-col overflow-hidden rounded-3xl bg-cream-light/5 ring-1 ring-inset ring-cream/10 transition-colors duration-500 hover:bg-cream-light/10">
                <div className="overflow-hidden">
                  <Media
                    media={item.media}
                    rounded="rounded-none"
                    className="aspect-[4/3] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-serif text-2xl text-cream-light">{item.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/70">
                    {item.description}
                  </p>
                  {item.note && (
                    <p className="mt-4 text-[0.7rem] uppercase tracking-micro text-cream/45">
                      {item.note}
                    </p>
                  )}
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
