import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { MediaPlaceholder } from "@/lib/images";
import { toneGradient, toneIsDark } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Media
 * -----
 * Renders a real optimised image when `media.src` is set, otherwise an elegant,
 * clearly-labelled placeholder frame. Photos are intentionally left blank for
 * now (per brief) — add `src` to any descriptor to publish the real image.
 *
 *   // Replace with original property image
 */
export function Media({
  media,
  className,
  rounded = "rounded-3xl",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  media: MediaPlaceholder;
  className?: string;
  rounded?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const tone = media.tone ?? "forest";
  const dark = toneIsDark[tone];

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        rounded,
        "bg-cream-deep",
        className,
      )}
    >
      {media.src ? (
        // Replace with original property image
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <PlaceholderFrame label={media.label} dark={dark} tone={tone} alt={media.alt} />
      )}
    </div>
  );
}

function PlaceholderFrame({
  label,
  dark,
  tone,
  alt,
}: {
  label: string;
  dark: boolean;
  tone: string;
  alt: string;
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "noise absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br p-6 text-center",
        toneGradient[tone as keyof typeof toneGradient],
      )}
    >
      <div
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-full border",
          dark ? "border-white/30 text-white/80" : "border-forest/25 text-forest/70",
        )}
      >
        <ImageIcon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <p
        className={cn(
          "mt-4 text-[0.7rem] font-medium uppercase tracking-micro",
          dark ? "text-white/70" : "text-forest/60",
        )}
      >
        {label}
      </p>
      <p className={cn("mt-1 text-xs", dark ? "text-white/45" : "text-forest/45")}>
        Photo coming soon
      </p>
    </div>
  );
}
