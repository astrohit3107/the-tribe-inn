import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/**
 * Consistent section heading: eyebrow → title → optional intro.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  as = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  /**
   * Heading level. Defaults to h2 because most uses sit under a page's Hero
   * h1 — but pages without a Hero must pass "h1" so the document doesn't
   * start at h2, which breaks screen-reader navigation and SEO.
   */
  as?: "h1" | "h2";
  className?: string;
}) {
  const light = tone === "light";
  const Heading = as;
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={cn(
              "eyebrow",
              light && "text-cream/80",
              align === "center" && "justify-center",
            )}
          >
            <span className={cn("h-px w-6", light ? "bg-cream/50" : "bg-forest-soft/50")} />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <Heading
          className={cn(
            "mt-4 font-serif text-3xl leading-[1.08] sm:text-4xl lg:text-[3.25rem]",
            light ? "text-cream-light" : "text-forest-deep",
          )}
        >
          {title}
        </Heading>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "mt-5 text-base leading-relaxed sm:text-lg",
              light ? "text-cream/75" : "text-stone",
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
