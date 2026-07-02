import { about } from "@/lib/content/home";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function About() {
  return (
    <section id="about" className="bg-cream-light py-24 sm:py-32">
      <div className="container-wide grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Image column */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            {/* Replace with original property image */}
            <Media
              media={about.media}
              className="aspect-[4/5] w-full shadow-lift"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Floating stat card */}
            <div className="glass absolute -bottom-8 -right-4 hidden rounded-3xl p-6 shadow-soft sm:block sm:-right-8">
              <div className="flex gap-8">
                {about.stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-serif text-2xl text-forest-deep">{s.value}</div>
                    <div className="mt-1 text-[0.65rem] uppercase tracking-micro text-stone">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Text column */}
        <div className="order-1 lg:order-2">
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-6 space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="text-base leading-relaxed text-stone sm:text-[1.05rem]">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <div className="mt-9">
              <Button href="/expeditions" variant="ghost">
                Discover our experiences
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
