import { whyChooseUs } from "@/lib/content/home";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        <SectionHeading
          eyebrow={whyChooseUs.eyebrow}
          title={whyChooseUs.title}
          intro={whyChooseUs.intro}
          align="center"
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.features.map((f, i) => (
            <Reveal key={f.title} delay={0.04 * (i % 3)}>
              <article className="group h-full rounded-3xl border border-forest/10 bg-cream-light/70 p-8 shadow-soft transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-forest/20 hover:shadow-lift">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest/8 text-forest transition-colors duration-500 group-hover:bg-forest group-hover:text-cream-light">
                  <Icon name={f.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-serif text-xl text-forest-deep">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{f.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
