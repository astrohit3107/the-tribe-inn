/**
 * Media system
 * ------------
 * Every image slot is described by a `MediaPlaceholder`. When `src` is set,
 * `components/ui/Media.tsx` renders an optimised `next/image`; when it is not,
 * it falls back to an elegant labelled frame so a missing photo never leaves a
 * blank hole in the layout.
 *
 * Images live in `/public/images` and are fetched reproducibly by
 * `scripts/fetch-images.py`, which also writes `public/images/manifest.json`
 * recording each file's source, licence, author and whether it depicts the
 * real region or stands in for the property. See `/credits` for attribution.
 */

export type MediaTone = "forest" | "teal" | "stone" | "cream" | "bark" | "night";

export type MediaPlaceholder = {
  /** Stable id (handy as a React key and future CMS reference) */
  id: string;
  /** Human label shown inside the placeholder frame */
  label: string;
  /** Descriptive alt text — kept even after real images are added, for a11y + SEO */
  alt: string;
  /** Visual tone of the placeholder gradient */
  tone?: MediaTone;
  /** Once available: `src` of the original property image */
  src?: string; // Replace with original property image
  width?: number;
  height?: number;
};

/** Tailwind gradient classes per tone for the placeholder frames. */
export const toneGradient: Record<MediaTone, string> = {
  forest: "from-forest-deep via-forest to-forest-soft",
  teal: "from-teal-deep via-teal to-teal-soft",
  stone: "from-stone via-stone/80 to-stone-soft",
  cream: "from-cream-deep via-cream to-cream-light",
  bark: "from-bark-deep via-bark to-bark-soft",
  night: "from-[#0b1622] via-[#12283a] to-teal-deep",
};

/** Whether a placeholder tone reads as dark (so we can pick label colour). */
export const toneIsDark: Record<MediaTone, boolean> = {
  forest: true,
  teal: true,
  stone: false,
  cream: false,
  bark: true,
  night: true,
};
