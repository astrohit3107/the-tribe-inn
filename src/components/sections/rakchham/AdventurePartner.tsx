import { adventurePartner } from "@/lib/content/adventures";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { adventures } from "@/lib/content/adventures";

/**
 * "Adventure Experiences Powered by Himalayan Taskars".
 *
 * See the note at the top of lib/content/adventures.ts — this section names a
 * third-party operator publicly, so the arrangement it describes should be
 * confirmed with them before the site goes live.
 */
export function AdventurePartner() {
  return (
    <>
      <section className="bg-forest-deep py-24 sm:py-32">
        <div className="container-wide">
          <SectionHeading
            eyebrow={adventurePartner.eyebrow}
            title={adventurePartner.title}
            intro={adventurePartner.intro}
            align="center"
            tone="light"
          />

          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {adventurePartner.points.map((point, i) => (
              <Reveal key={point.title} delay={0.05 * i} className="block h-full">
                <li className="flex h-full list-none flex-col rounded-3xl bg-cream-light/5 p-7 ring-1 ring-inset ring-cream/10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream-light/10 text-cream-light">
                    <Icon name={point.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-cream-light">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">
                    {point.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <InstagramSection
        handle={adventurePartner.handle}
        profileUrl={adventurePartner.profileUrl}
        eyebrow="On Instagram"
        title="Follow Himalayan Taskars"
        intro="Routes, conditions and what they've been climbing this season."
        fallbackMedia={adventures.items.slice(0, 6).map((a) => a.media)}
        background="cream-light"
      />
    </>
  );
}
