import { Reveal } from "@/components/ui/Reveal";

export type LegalSection = { heading: string; body: string[] };

/** Shared layout for Privacy Policy / Terms style pages. */
export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="relative flex min-h-[40svh] items-end overflow-hidden bg-gradient-to-br from-forest-deep via-forest to-teal-deep">
        <div aria-hidden className="noise absolute inset-0" />
        <div className="container-wide relative z-10 pb-14 pt-36">
          <span className="eyebrow text-cream/70">
            <span className="h-px w-6 bg-cream/50" /> Legal
          </span>
          <h1 className="mt-4 font-serif text-4xl text-cream-light sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-cream/60">Last updated: {updated}</p>
        </div>
      </section>

      <section className="bg-cream-light py-20 sm:py-28">
        <div className="container-narrow">
          <p className="text-lg leading-relaxed text-stone">{intro}</p>

          <div className="mt-14 space-y-12">
            {sections.map((s, i) => (
              <Reveal key={s.heading} delay={0.03 * i}>
                <div>
                  <h2 className="font-serif text-2xl text-forest-deep">
                    <span className="mr-3 text-forest-soft/50">{`${i + 1}.`}</span>
                    {s.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {s.body.map((p, j) => (
                      <p key={j} className="leading-relaxed text-stone">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-forest/10 bg-cream p-8 text-sm text-stone shadow-soft">
            <p>
              This document is provided as a professional placeholder and should be reviewed by qualified
              legal counsel before publication. Replace the contact details and specifics to reflect your
              actual data-handling and business practices.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
