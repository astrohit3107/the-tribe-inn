"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { MediaPlaceholder } from "@/lib/images";
import { Media } from "@/components/ui/Media";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Cta = { label: string; href: string };

export function Hero({
  media,
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  size = "full",
  scrollIndicator = false,
  align = "center",
}: {
  media: MediaPlaceholder;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  size?: "full" | "tall" | "banner";
  scrollIndicator?: boolean;
  align?: "center" | "left";
}) {
  const heights = {
    full: "min-h-[100svh]",
    tall: "min-h-[78svh]",
    banner: "min-h-[60svh]",
  };

  return (
    <section className={cn("relative flex items-end overflow-hidden", heights[size])}>
      {/* Background media with slow ken-burns */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 animate-ken-burns">
          <Media media={media} rounded="rounded-none" priority sizes="100vw" className="h-full w-full" />
        </div>
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-forest-deep/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container-wide relative z-10 pb-20 pt-32 sm:pb-28">
        <div
          className={cn(
            "flex flex-col",
            align === "center" ? "mx-auto max-w-4xl items-center text-center" : "max-w-3xl items-start text-left",
          )}
        >
          {eyebrow && (
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="eyebrow text-cream/80"
            >
              <span className="h-px w-6 bg-cream/50" />
              {eyebrow}
            </motion.span>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="mt-6 whitespace-pre-line font-serif text-hero font-light text-cream-light drop-shadow-sm"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
              className={cn(
                "mt-6 text-lg leading-relaxed text-cream/85 sm:text-xl",
                align === "center" ? "max-w-2xl" : "max-w-xl",
              )}
            >
              {subtitle}
            </motion.p>
          )}

          {(primaryCta || secondaryCta) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className={cn("mt-10 flex flex-col gap-3 sm:flex-row", align === "center" && "justify-center")}
            >
              {primaryCta && (
                <Button href={primaryCta.href} variant="light" size="lg">
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button href={secondaryCta.href} variant="outline-light" size="lg">
                  {secondaryCta.label}
                </Button>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      {scrollIndicator && (
        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
          <div className="flex flex-col items-center gap-2 text-cream/60">
            <span className="text-[0.6rem] uppercase tracking-micro">Scroll</span>
            <ChevronDown className="h-5 w-5 animate-scroll-hint" />
          </div>
        </div>
      )}
    </section>
  );
}
