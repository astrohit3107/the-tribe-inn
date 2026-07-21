import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { properties, getProperty } from "@/lib/content/properties";
import { siteConfig } from "@/lib/site";
import { Hero } from "@/components/sections/Hero";
import { Media } from "@/components/ui/Media";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MasonryGallery } from "@/components/sections/MasonryGallery";
import { BookingCTA } from "@/components/sections/BookingCTA";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const property = getProperty(params.slug);
  if (!property) return {};

  const url = `/properties/${property.slug}`;
  const image = property.hero.src ?? "/images/hero.jpg";

  return {
    title: property.metaTitle,
    description: property.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: property.metaTitle,
      description: property.metaDescription,
      url,
      type: "website",
      images: [{ url: image, width: 2000, height: 1333, alt: property.hero.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: property.metaTitle,
      description: property.metaDescription,
      images: [image],
    },
  };
}

export default function PropertyPage({ params }: { params: { slug: string } }) {
  const property = getProperty(params.slug);
  if (!property) notFound();

  // LodgingBusiness schema. Deliberately omits address, price and room count:
  // those are unverified for these properties, and publishing guessed values
  // as structured data would feed wrong facts straight into search engines.
  const schema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: property.name,
    description: property.metaDescription,
    url: `${siteConfig.url}/properties/${property.slug}`,
    image: `${siteConfig.url}${property.hero.src ?? ""}`,
    telephone: siteConfig.contact.primaryPhone,
    email: siteConfig.contact.email,
    parentOrganization: { "@type": "Organization", name: siteConfig.name },
    address: {
      "@type": "PostalAddress",
      addressLocality: property.shortName,
      addressRegion: "Himachal Pradesh",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Hero
        media={property.hero}
        eyebrow={property.eyebrow}
        title={property.title}
        subtitle={property.subtitle}
        primaryCta={{ label: "Enquire About Staying", href: "/contact" }}
        secondaryCta={{ label: "See the Valley", href: "#gallery" }}
        size="tall"
      />

      {/* About */}
      <section className="bg-cream-light py-24 sm:py-32">
        <div className="container-wide grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow={property.about.eyebrow} title={property.about.title} />
            <div className="mt-6 space-y-5">
              {property.about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.04 * i}>
                  <p className="text-base leading-relaxed text-stone sm:text-[1.05rem]">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal>
            <Media
              media={property.about.media}
              className="aspect-[4/5] w-full shadow-lift"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-wide">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {property.highlights.map((h, i) => (
              <Reveal key={h.title} delay={0.05 * i} className="block h-full">
                <li className="flex h-full list-none flex-col rounded-3xl bg-cream-light p-7 shadow-soft">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Icon name={h.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-forest-deep">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{h.description}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Stay */}
      <section className="bg-cream-light py-24 sm:py-32">
        <div className="container-wide grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="lg:order-2">
            <Media
              media={property.stay.media}
              className="aspect-[5/4] w-full shadow-lift"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </Reveal>
          <div className="lg:order-1">
            <SectionHeading eyebrow={property.stay.eyebrow} title={property.stay.title} />
            <div className="mt-6 space-y-5">
              {property.stay.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.04 * i}>
                  <p className="text-base leading-relaxed text-stone sm:text-[1.05rem]">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dining */}
      <section className="bg-forest-deep py-24 sm:py-32">
        <div className="container-narrow text-center">
          <SectionHeading
            eyebrow={property.dining.eyebrow}
            title={property.dining.title}
            align="center"
            tone="light"
          />
          <div className="mt-6 space-y-5">
            {property.dining.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.04 * i}>
                <p className="text-base leading-relaxed text-cream/70 sm:text-[1.05rem]">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experiences */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Things To Do"
            title={`Days at ${property.shortName}`}
            align="center"
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {property.experiences.map((e, i) => (
              <Reveal key={e.title} delay={0.04 * (i % 3)} className="block h-full">
                <li className="flex h-full list-none gap-4 rounded-3xl bg-cream-light p-7 shadow-soft">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Icon name={e.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-forest-deep">{e.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone">{e.description}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <div id="gallery">
        <MasonryGallery
          items={property.gallery}
          eyebrow="Moments"
          title={`${property.shortName} in pictures`}
          background="cream-light"
        />
      </div>

      {/* Nearby */}
      <section className="bg-cream py-24 sm:py-32">
        <div className="container-wide">
          <SectionHeading eyebrow="Close By" title="What's within reach" align="center" />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {property.nearby.map((n, i) => (
              <Reveal key={n.name} delay={0.05 * (i % 4)} className="block h-full">
                <li className="flex h-full list-none flex-col rounded-3xl bg-cream-light p-7 shadow-soft">
                  <span className="inline-flex items-center gap-1.5 text-[0.7rem] uppercase tracking-micro text-forest/55">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {n.distance}
                  </span>
                  <h3 className="mt-3 font-serif text-xl text-forest-deep">{n.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{n.description}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <BookingCTA
        title={`Stay at ${property.name}`}
        subtitle="Tell us your dates and how many of you there are — we'll come back with what's available."
      />
    </>
  );
}
