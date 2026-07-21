import { featuredDishes } from "@/lib/content/cafe";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Large image cards for the dishes worth ordering. Two-up on desktop so the
 * photography carries real weight rather than shrinking into a grid.
 */
export function FeaturedDishes() {
  return (
    <section className="bg-cream-light py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow={featuredDishes.eyebrow}
          title={featuredDishes.title}
          intro={featuredDishes.intro}
          align="center"
        />

        <ul className="mt-16 grid gap-8 md:grid-cols-2 lg:gap-10">
          {featuredDishes.items.map((dish, i) => (
            <Reveal key={dish.id} delay={0.06 * (i % 2)} className="block h-full">
              <li className="group flex h-full list-none flex-col overflow-hidden rounded-4xl bg-cream shadow-soft transition-shadow duration-500 hover:shadow-lift">
                <div className="overflow-hidden">
                  <Media
                    media={dish.media}
                    rounded="rounded-none"
                    className="aspect-[16/10] w-full transition-transform duration-700 ease-luxe group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8 sm:p-10">
                  <span className="eyebrow">
                    <span className="h-px w-6 bg-forest-soft/50" />
                    {dish.origin}
                  </span>
                  <h3 className="mt-3 font-serif text-3xl text-forest-deep">{dish.name}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-stone">{dish.description}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
