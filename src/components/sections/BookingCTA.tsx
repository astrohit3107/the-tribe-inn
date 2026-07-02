import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { siteConfig, telHref, whatsappHref } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** Luxury booking call-to-action. Reused near the bottom of most pages. */
export function BookingCTA({
  title = "Your Mountain Escape Awaits",
  subtitle = "Rooms are limited and the valley is quiet by design. Reserve your dates and let us take care of the rest.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-cream-light sm:py-32">
      {/* Decorative rings */}
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-cream/10" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-cream/10" />

      <div className="container-narrow relative z-10 text-center">
        <Reveal>
          <span className="eyebrow justify-center text-cream/70">
            <span className="h-px w-6 bg-cream/40" />
            Reserve your stay
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">{title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-lg text-cream/75">{subtitle}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="light" size="lg">
              <CalendarCheck className="h-5 w-5" /> Book Now
            </Button>
            <Button href={whatsappHref("Hi! I'd like to book a stay at The Tribe Inn.")} external variant="outline-light" size="lg">
              <MessageCircle className="h-5 w-5" /> WhatsApp
            </Button>
            <Button href={telHref(siteConfig.contact.primaryPhone)} external variant="outline-light" size="lg">
              <Phone className="h-5 w-5" /> Call Us
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 text-sm text-cream/50">
            {siteConfig.contact.phones.join("  ·  ")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
