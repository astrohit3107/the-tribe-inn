import type { Metadata } from "next";
import { Phone, Mail, Instagram, MapPin, Clock, Navigation } from "lucide-react";
import { siteConfig, telHref } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { Location } from "@/components/sections/Location";

export const metadata: Metadata = {
  title: "Contact & Bookings",
  description:
    "Enquire about a stay, café or expedition at The Tribe Inn, Rakchham, Kinnaur. Call, WhatsApp, email or send us a booking enquiry.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const details = [
    {
      icon: Phone,
      label: "Call / WhatsApp",
      lines: siteConfig.contact.phones,
      hrefs: siteConfig.contact.phones.map((p) => telHref(p)),
    },
    {
      icon: Mail,
      label: "Email",
      lines: [siteConfig.contact.email],
      hrefs: [`mailto:${siteConfig.contact.email}`],
    },
    {
      icon: Instagram,
      label: "Instagram",
      lines: ["@thetribeinn", "@thetribe_osiyacafe"],
      hrefs: [siteConfig.social.instagramResort, siteConfig.social.instagramCafe],
      external: true,
    },
    {
      icon: MapPin,
      label: "Location",
      lines: [siteConfig.location.fullAddress],
    },
    {
      icon: Clock,
      label: "Working Hours",
      lines: [siteConfig.contact.workingHours],
    },
  ];

  return (
    <>
      {/* Compact dark banner so the transparent header stays legible */}
      <section className="relative flex min-h-[46svh] items-end overflow-hidden bg-gradient-to-br from-forest-deep via-forest to-teal-deep">
        <div aria-hidden className="noise absolute inset-0 opacity-100" />
        <div className="container-wide relative z-10 pb-16 pt-36">
          <span className="eyebrow text-cream/70">
            <span className="h-px w-6 bg-cream/50" /> Get in touch
          </span>
          <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-tight text-cream-light sm:text-6xl">
            Let&rsquo;s plan your mountain escape
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cream/75">
            Questions, dates, dietary needs or a bespoke expedition — tell us what you have in mind and
            we&rsquo;ll take it from there.
          </p>
        </div>
      </section>

      {/* Form + details */}
      <section className="bg-cream-light py-24 sm:py-32">
        <div className="container-wide grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6">
              {details.map((d) => (
                <div key={d.label} className="rounded-3xl border border-forest/10 bg-cream p-6 shadow-soft">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                      <d.icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-micro text-forest-soft">{d.label}</span>
                  </div>
                  <div className="mt-4 space-y-1.5">
                    {d.lines.map((line, i) =>
                      d.hrefs?.[i] ? (
                        <a
                          key={line}
                          href={d.hrefs[i]}
                          {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="block text-sm text-forest-deep link-underline w-fit"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-sm leading-relaxed text-stone">
                          {line}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              ))}

              <a
                href={siteConfig.location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-4 text-sm font-medium text-cream-light shadow-soft transition-all duration-500 hover:bg-teal-deep hover:shadow-lift"
              >
                <Navigation className="h-4 w-4" /> Get Directions
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Location withHeading />
    </>
  );
}
