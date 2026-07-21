import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  // Nothing to show until real guest reviews are supplied — render nothing
  // rather than an empty grid or invented filler.
  if (testimonials.items.length === 0) return null;

  return (
    <section className="bg-cream-light py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          align="center"
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {testimonials.items.map((t, i) => (
            <Reveal key={t.name} delay={0.05 * (i % 2)}>
              <figure className="flex h-full flex-col rounded-4xl border border-forest/10 bg-cream p-8 shadow-soft sm:p-10">
                <Quote className="h-8 w-8 text-forest/25" />
                <blockquote className="mt-5 flex-1 font-serif text-xl leading-relaxed text-forest-deep sm:text-2xl">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest/10 font-serif text-forest">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-forest-deep">{t.name}</span>
                    <span className="block text-xs uppercase tracking-wide text-stone">{t.detail}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
