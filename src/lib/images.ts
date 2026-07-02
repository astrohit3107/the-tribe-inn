/**
 * Media placeholder system
 * -------------------------
 * Per the brief, all photography areas are intentionally left blank and shown
 * as elegant, labelled placeholder frames rather than stock imagery.
 *
 * To publish real photos later, add a `src` (and optional `width`/`height`) to
 * the descriptor and update `components/ui/Media.tsx` to render next/image when
 * a `src` is present. Everything else — layout, alt text, aspect ratios — stays
 * exactly the same. Drop original files into `/assets/images` or `/public`.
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
