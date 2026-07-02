import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-500 ease-luxe focus-visible:outline-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest text-cream-light shadow-soft hover:bg-forest-deep hover:shadow-lift",
  secondary:
    "bg-teal text-cream-light shadow-soft hover:bg-teal-deep hover:shadow-lift",
  ghost:
    "bg-transparent text-forest ring-1 ring-inset ring-forest/25 hover:bg-forest hover:text-cream-light",
  light:
    "bg-cream-light text-forest shadow-soft hover:bg-white",
  "outline-light":
    "bg-white/10 text-white ring-1 ring-inset ring-white/40 backdrop-blur-sm hover:bg-white hover:text-forest",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-[0.95rem]",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export function Button({
  href,
  external,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & {
  href: string;
  external?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
