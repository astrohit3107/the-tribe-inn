import { gallery } from "@/lib/content/home";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Pinterest-style masonry gallery. All frames are blank placeholders — replace
 * each descriptor's `src` with an original property image to publish.
 */
export function Gallery() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Moments"
          title="A window into the valley"
          intro="Snapshots of life at The Tribe Inn — from misted mornings to firelit nights."
          align="center"
        />

        {/* CSS columns masonry */}
        <div className="mt-16 columns-2 gap-4 lg:columns-3 [&>*]:mb-4">
          {gallery.map((item, i) => (
            <Reveal key={item.id} delay={0.03 * (i % 4)} className="block break-inside-avoid">
              <Media
                media={item}
                rounded="rounded-2xl"
                className={i % 5 === 0 ? "aspect-[3/4]" : i % 3 === 0 ? "aspect-square" : "aspect-[4/5]"}
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
