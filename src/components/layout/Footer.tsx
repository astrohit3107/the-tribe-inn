import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Instagram, Coffee } from "lucide-react";
import { siteConfig, telHref } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-cream/70">
      <div className="container-wide grid gap-12 py-16 md:grid-cols-12 md:py-20">
        {/* Brand */}
        <div className="md:col-span-4">
          <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name} — home`}>
            <Image src="/logo-cream.png" alt={`${siteConfig.name} logo`} width={52} height={52} className="h-12 w-12 object-contain" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-xl text-cream-light">The Tribe Inn</span>
              <span className="mt-1 text-[0.6rem] uppercase tracking-micro text-cream/50">Rakchham · Kinnaur</span>
            </span>
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60">
            {siteConfig.shortDescription}
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={siteConfig.social.instagramResort}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Tribe Inn on Instagram"
              className="glass-dark inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/20"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.social.instagramCafe}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Osiya Café on Instagram"
              className="glass-dark inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/20"
            >
              <Coffee className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div className="md:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-micro text-cream-light">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline text-cream/60 transition-colors hover:text-cream-light">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/expeditions/stargazing" className="link-underline text-cream/60 transition-colors hover:text-cream-light">
                Stargazing
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div className="md:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-micro text-cream-light">Information</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {siteConfig.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline text-cream/60 transition-colors hover:text-cream-light">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/expeditions/yoga-retreat" className="link-underline text-cream/60 transition-colors hover:text-cream-light">
                Yoga Retreat
              </Link>
            </li>
            <li>
              <Link href="/expeditions/adventure" className="link-underline text-cream/60 transition-colors hover:text-cream-light">
                Adventure
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-4">
          <h3 className="text-xs font-semibold uppercase tracking-micro text-cream-light">Get in touch</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cream/50" />
              <span className="text-cream/60">{siteConfig.location.fullAddress}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cream/50" />
              <span className="flex flex-col text-cream/60">
                {siteConfig.contact.phones.map((p) => (
                  <a key={p} href={telHref(p)} className="link-underline w-fit hover:text-cream-light">
                    {p}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cream/50" />
              <a href={`mailto:${siteConfig.contact.email}`} className="link-underline text-cream/60 hover:text-cream-light">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/45 sm:flex-row">
          <p>© {year} {siteConfig.legalName}. All rights reserved.</p>
          <p className="flex items-center gap-4">
            {siteConfig.legal.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-cream-light">
                {item.label}
              </Link>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
