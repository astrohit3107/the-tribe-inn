/**
 * Home page content. All copy and media descriptors live here so the page
 * components stay presentational and the content is CMS-ready.
 *
 * NOTE ON IMAGERY: images are sourced by `scripts/fetch-images.py` and
 * catalogued in `public/images/manifest.json`. Anything marked
 * `"depicts": "property"` there is licensed stock standing in for the inn's
 * own rooms/food and should be swapped for real photography before launch —
 * just drop the replacement over the same filename.
 */

import type { MediaPlaceholder } from "@/lib/images";

export const hero = {
  // [Hero Image] — Replace with original property image (wide cinematic dusk shot)
  media: {
    id: "hero", src: "/images/hero.jpg",
    alt: "The Tribe Inn at dusk with the Kinner Kailash range rising behind Rakchham village",
    tone: "night",
    label: "Hero — valley at blue hour",
  } as MediaPlaceholder,
  eyebrow: "Rakchham · Sangla Valley · Kinnaur",
  // [Tagline]
  title: "Where Mountains\nBecome Home",
  // [Subtext]
  subtitle:
    "A boutique retreat cradled between apple orchards and pine forest at 3,000 metres — where the Baspa river sets the pace and the night sky does the rest.",
  primaryCta: { label: "Book Your Stay", href: "/contact" },
  secondaryCta: { label: "Explore Experiences", href: "/expeditions" },
};

export const about = {
  eyebrow: "The Inn",
  title: "A quiet luxury, held by the Himalaya",
  // ~250 words of premium hospitality copy
  paragraphs: [
    "Set in the hamlet of Rakchham, deep in the Sangla Valley of Kinnaur, The Tribe Inn is a small mountain retreat built for people who travel slowly. Here, days begin with light spilling over deodar forests and end around a crackling bonfire beneath one of the clearest skies in the Himalaya.",
    "We are, at heart, a Himachali home. Our rooms are warm, wood-lined and generous, framed by windows that hold the mountains like paintings. Meals are grown and cooked close by — orchard apples, valley trout, buckwheat and rajma simmered slow, poured hot from our café kitchen. Nothing is rushed. Nothing is loud.",
    "Rakchham is a place of rare stillness. By day, the Baspa river threads through meadows and glacial peaks; trails lead to villages that have kept their rhythm for centuries. By night, the valley falls silent and the Milky Way arrives — a sky so dark it feels close enough to touch.",
    "The Tribe Inn is a basecamp for the curious: for stargazers, for yogis, for trekkers, and for anyone who simply needs to breathe. We pair authentic mountain hospitality with the comforts of a boutique stay — thoughtful design, honest food, and a team that treats every guest as one of the tribe.",
  ],
  // Image placeholder — Replace with original property image (interior / orchard)
  media: {
    id: "about", src: "/images/about.jpg",
    alt: "Warm wood-lined interior of a Tribe Inn room opening onto the Sangla valley",
    tone: "forest",
    label: "Rooms & orchard",
  } as MediaPlaceholder,
  stats: [
    { value: "3,000m", label: "Above sea level" },
    { value: "Bortle 2", label: "Dark-sky rating" },
    { value: "12", label: "Curated rooms" },
  ],
};

export type Feature = {
  icon: string; // maps to a Lucide icon in the component
  title: string;
  description: string;
};

export const whyChooseUs: { eyebrow: string; title: string; intro: string; features: Feature[] } = {
  eyebrow: "Why The Tribe Inn",
  title: "Every reason to stay a little longer",
  intro:
    "Boutique comfort, wild nature and genuine Himachali warmth — the small details that turn a night away into a memory you keep.",
  features: [
    { icon: "mountain", title: "Mountain Views", description: "Floor-to-ceiling views of the Kinner Kailash range from every room and terrace." },
    { icon: "utensils", title: "Local Cuisine", description: "Slow-cooked Himachali dishes and orchard-fresh produce from our own café kitchen." },
    { icon: "compass", title: "Adventure Base", description: "A launchpad for treks, river days and off-road drives across the Sangla valley." },
    { icon: "coffee", title: "The Café", description: "Mountain coffee, wood-fired breakfasts and long, unhurried evening meals." },
    { icon: "bed-double", title: "Premium Rooms", description: "Wood-lined, sun-filled rooms designed for deep rest and slow mornings." },
    { icon: "flame", title: "Bonfire Nights", description: "Evenings gathered around the fire with stories, chai and a canopy of stars." },
    { icon: "sparkles", title: "Stargazing", description: "Some of the darkest skies in India — the Milky Way, visible to the naked eye." },
    { icon: "map", title: "Local Experiences", description: "Village walks, temple visits and time with the people who call Kinnaur home." },
    { icon: "heart-handshake", title: "Warm Hospitality", description: "A small, attentive team that welcomes every guest as one of the tribe." },
  ],
};

export type Testimonial = {
  /** The guest's own words, quoted verbatim. */
  quote: string;
  /** Name as the guest gave it. */
  name: string;
  /** e.g. "New Delhi · Stayed 3 nights" */
  detail: string;
  /** Where the review was left — helps guests trust it, and us verify it. */
  source?: "Google" | "Booking.com" | "MakeMyTrip" | "TripAdvisor" | "Direct";
};

/**
 * Guest testimonials.
 *
 * DELIBERATELY EMPTY. The previous four entries here were invented sample
 * copy attributed to named individuals, which must never ship on a live
 * booking site — a published review implies a real guest said it.
 *
 * To turn the section back on, paste in genuine reviews (Google, Booking.com,
 * MakeMyTrip, or written permission from the guest). The Testimonials
 * component hides itself entirely while this array is empty, so the homepage
 * stays complete either way.
 */
export const testimonials: { eyebrow: string; title: string; items: Testimonial[] } = {
  eyebrow: "Guest Stories",
  title: "Loved by slow travellers",
  items: [],
};

/** Masonry gallery for the home page. */
export const gallery: MediaPlaceholder[] = [
  { id: "g1", src: "/images/g1.jpg", label: "Valley panorama", alt: "Panorama of Rakchham and the Baspa river valley", tone: "forest" },
  { id: "g2", src: "/images/g2.jpg", label: "Room interior", alt: "Wood-lined guest room at The Tribe Inn", tone: "cream" },
  { id: "g3", src: "/images/g3.jpg", label: "Night sky", alt: "The Milky Way over the Sangla valley", tone: "night" },
  { id: "g4", src: "/images/g4.jpg", label: "Café table", alt: "Breakfast spread at the café", tone: "bark" },
  { id: "g5", src: "/images/g5.jpg", label: "Bonfire evening", alt: "Guests around a bonfire under the stars", tone: "bark" },
  { id: "g6", src: "/images/g6.jpg", label: "Forest trail", alt: "Deodar forest trail near the inn", tone: "forest" },
  { id: "g7", src: "/images/g7.jpg", label: "Apple orchard", alt: "Apple orchard in Kinnaur", tone: "forest" },
  { id: "g8", src: "/images/g8.jpg", label: "Terrace view", alt: "Terrace with mountain views", tone: "teal" },
  { id: "g9", src: "/images/g9.jpg", label: "Baspa river", alt: "The Baspa river running through meadows", tone: "teal" },
  { id: "g10", src: "/images/g10.jpg", label: "Snow peaks", alt: "Snow-capped peaks of Kinner Kailash", tone: "night" },
];
