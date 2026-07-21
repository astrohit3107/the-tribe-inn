import type { MediaPlaceholder } from "@/lib/images";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/**
 * Reusable CSS-columns masonry gallery.
 *
 * Shared by the home page and the café so the two stay visually identical and
 * there is one place to change gallery behaviour.
 */
export function MasonryGallery({
  items,
  eyebrow,
  title,
  intro,
  background = "cream",
}: {
  items: MediaPlaceholder[];
  eyebrow?: string;
  title: string;
  intro?: string;
  background?: "cream" | "cream-light";
}) {
  // Never render an empty gallery frame.
  if (items.length === 0) return null;

  return (
    <section
      className={cn(
        "py-24 sm:py-32",
        background === "cream" ? "bg-cream" : "bg-cream-light",
      )}
    >
      <div className="container-wide">
        <SectionHeading eyebrow={eyebrow} title={title} intro={intro} align="center" />

        <div className="mt-16 columns-2 gap-4 lg:columns-3 [&>*]:mb-4">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={0.03 * (i % 4)} className="block break-inside-avoid">
              <Media
                media={item}
                rounded="rounded-2xl"
                className={
                  i % 5 === 0 ? "aspect-[3/4]" : i % 3 === 0 ? "aspect-square" : "aspect-[4/5]"
                }
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
