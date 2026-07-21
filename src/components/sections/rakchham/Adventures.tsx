import { adventures } from "@/lib/content/adventures";
import { Media } from "@/components/ui/Media";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Adventure experiences at Rakchham — image, icon and description per activity.
 */
export function Adventures() {
  return (
    <section id="adventures" className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow={adventures.eyebrow}
          title={adventures.title}
          intro={adventures.intro}
          align="center"
        />

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {adventures.items.map((item, i) => (
            <Reveal key={item.id} delay={0.04 * (i % 3)} className="block h-full">
              <li className="group flex h-full list-none flex-col overflow-hidden rounded-3xl bg-cream-light shadow-soft transition-shadow duration-500 hover:shadow-lift">
                <div className="relative overflow-hidden">
                  <Media
                    media={item.media}
                    rounded="rounded-none"
                    className="aspect-[4/3] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-cream-light/90 text-forest shadow-soft backdrop-blur-sm">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-serif text-2xl text-forest-deep">{item.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">
                    {item.description}
                  </p>
                  {item.meta && (
                    <p className="mt-5 text-[0.7rem] uppercase tracking-micro text-forest/55">
                      {item.meta}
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
