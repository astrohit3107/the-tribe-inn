import { MapPin, Navigation, Mountain } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

/**
 * Location + map. Paste your Google Maps embed URL into
 * `siteConfig.location.mapEmbedUrl` to replace the placeholder.  [GOOGLE MAP EMBED]
 */
export function Location({ withHeading = true }: { withHeading?: boolean }) {
  const { mapEmbedUrl, fullAddress, directionsUrl } = siteConfig.location;

  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        {withHeading && (
          <SectionHeading
            eyebrow="Find Us"
            title="Deep in the Sangla Valley"
            intro="Rakchham sits between Sangla and Chitkul, on the road that follows the Baspa river to the last village before Tibet."
          />
        )}

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {/* Map */}
          <Reveal className="lg:col-span-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-4xl border border-forest/10 shadow-soft">
              {mapEmbedUrl ? (
                <iframe
                  src={mapEmbedUrl}
                  title={`Map to ${siteConfig.name}`}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                // [GOOGLE MAP EMBED] — paste your embed URL in siteConfig.location.mapEmbedUrl
                <div className="noise flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-forest-deep via-forest to-teal-deep text-center">
                  <Mountain className="h-10 w-10 text-cream/70" strokeWidth={1.5} />
                  <p className="mt-4 text-[0.7rem] uppercase tracking-micro text-cream/70">Interactive map</p>
                  <p className="mt-1 text-xs text-cream/50">Google Map embed goes here</p>
                </div>
              )}
            </div>
          </Reveal>

          {/* Address card */}
          <Reveal delay={0.1}>
            <div className="glass flex h-full flex-col justify-between rounded-4xl p-8 shadow-soft">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-serif text-2xl text-forest-deep">The Tribe Inn</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{fullAddress}</p>
                <p className="mt-4 text-xs uppercase tracking-wide text-forest-soft">
                  {siteConfig.location.village} · {siteConfig.location.district} · {siteConfig.location.state}
                </p>
              </div>
              <div className="mt-8">
                <Button href={directionsUrl} external variant="primary" className="w-full">
                  <Navigation className="h-4 w-4" /> Get Directions
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
