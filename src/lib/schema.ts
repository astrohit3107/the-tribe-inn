import { siteConfig } from "@/lib/site";

/** Schema.org LodgingBusiness / Resort structured data for the site. */
export const lodgingSchema = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: siteConfig.name,
  description: siteConfig.shortDescription,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  image: `${siteConfig.url}/logo-badge.png`,
  telephone: siteConfig.contact.primaryPhone,
  email: siteConfig.contact.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.location.village,
    addressLocality: siteConfig.location.valley,
    addressRegion: siteConfig.location.state,
    postalCode: "172106",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.location.coordinates.lat,
    longitude: siteConfig.location.coordinates.lng,
  },
  sameAs: [siteConfig.social.instagramResort, siteConfig.social.instagramCafe],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Mountain Views", value: true },
    { "@type": "LocationFeatureSpecification", name: "On-site Café", value: true },
    { "@type": "LocationFeatureSpecification", name: "Bonfire", value: true },
    { "@type": "LocationFeatureSpecification", name: "Stargazing", value: true },
    { "@type": "LocationFeatureSpecification", name: "Guided Expeditions", value: true },
  ],
};
