/**
 * -----------------------------------------------------------------------------
 * The Tribe Inn — Global site configuration
 * -----------------------------------------------------------------------------
 * This is the single source of truth for brand, contact and navigation data.
 * Editing anything here updates it everywhere across the site, which keeps the
 * project ready for a future migration to a CMS (Sanity / Contentful / Strapi /
 * WordPress). Values marked `[PLACEHOLDER]` are intended to be replaced later.
 */

export const siteConfig = {
  name: "The Tribe Inn",
  legalName: "The Tribe Inn",
  tagline: "Where Mountains Become Home",
  shortDescription:
    "A boutique mountain retreat in Rakchham, Sangla Valley — slow travel, warm Himachali hospitality and some of the darkest skies in the Himalayas.",

  // Deployed URL — update after your first Vercel deploy.
  url: "https://thetribeinn.com", // [PLACEHOLDER] production domain

  location: {
    village: "Rakchham",
    valley: "Sangla Valley",
    district: "Kinnaur",
    state: "Himachal Pradesh",
    country: "India",
    // [PLACEHOLDER] Precise postal address & pincode
    fullAddress: "The Tribe Inn, Rakchham, Sangla Valley, Kinnaur, Himachal Pradesh 172106, India",
    // [PLACEHOLDER] Replace with exact coordinates for the map + schema
    coordinates: { lat: 31.4032, lng: 78.3211 },
    // [PLACEHOLDER] Paste your Google Maps embed URL (Share → Embed a map → src="...")
    mapEmbedUrl: "",
    // Directions deep-link (works without an embed key)
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Rakchham,Sangla,Himachal+Pradesh",
  },

  contact: {
    // [PLACEHOLDER] Confirm which number is primary for bookings / WhatsApp
    phones: ["+91 82880 71596", "+91 70423 56331", "+91 85804 19779"],
    primaryPhone: "+91 82880 71596",
    // WhatsApp needs the number in international format, digits only.
    whatsapp: "918288071596",
    email: "thetribeinn@gmail.com",
    workingHours: "Reception open daily · 7:00 AM – 10:00 PM IST",
  },

  social: {
    instagramResort: "https://www.instagram.com/thetribeinn",
    instagramCafe: "https://www.instagram.com/thetribe_osiyacafe",
  },

  // Primary navigation (header + footer quick links)
  nav: [
    { label: "Home", href: "/" },
    { label: "Properties", href: "/properties" },
    { label: "Café", href: "/cafe" },
    { label: "Expeditions", href: "/expeditions" },
    { label: "Contact", href: "/contact" },
  ],

  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    // Required: several images are CC BY-SA and the licence obliges us to
    // credit the photographer. This link must stay reachable.
    { label: "Image Credits", href: "/credits" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

/** Convenience helpers for building tel:/wa.me/mailto links */
export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
export const whatsappHref = (message?: string) =>
  `https://wa.me/${siteConfig.contact.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;
export const mailtoHref = (subject?: string) =>
  `mailto:${siteConfig.contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
