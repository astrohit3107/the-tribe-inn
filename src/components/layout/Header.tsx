"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Mail, Instagram, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig, telHref } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function Header({ alwaysSolid = false }: { alwaysSolid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || alwaysSolid;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe",
        solid
          ? "border-b border-forest/10 bg-cream-light/85 py-2 shadow-soft backdrop-blur-lg"
          : "border-b border-transparent bg-transparent py-4",
      )}
    >
      {/* Top contact strip — only at the very top on large screens */}
      <div
        className={cn(
          "container-wide hidden items-center justify-end gap-6 overflow-hidden text-xs tracking-wide transition-all duration-500 lg:flex",
          solid ? "max-h-0 opacity-0" : "mb-2 max-h-8 text-cream/80 opacity-100",
        )}
      >
        <a href={telHref(siteConfig.contact.primaryPhone)} className="link-underline inline-flex items-center gap-1.5">
          <Phone className="h-3.5 w-3.5" /> {siteConfig.contact.primaryPhone}
        </a>
        <a href={`mailto:${siteConfig.contact.email}`} className="link-underline inline-flex items-center gap-1.5">
          <Mail className="h-3.5 w-3.5" /> {siteConfig.contact.email}
        </a>
        <a
          href={siteConfig.social.instagramResort}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline inline-flex items-center gap-1.5"
        >
          <Instagram className="h-3.5 w-3.5" /> @thetribeinn
        </a>
      </div>

      <nav className="container-wide flex items-center justify-between" aria-label="Primary">
        {/* Logo + brand */}
        <Link href="/" className="group flex items-center gap-3" aria-label={`${siteConfig.name} — home`}>
          <span
            className={cn(
              "relative flex items-center justify-center rounded-full transition-all duration-500",
              solid ? "h-11 w-11" : "h-12 w-12",
            )}
          >
            <Image
              src={solid ? "/logo.png" : "/logo-cream.png"}
              alt={`${siteConfig.name} logo`}
              width={56}
              height={56}
              priority
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-serif text-lg tracking-wide transition-colors duration-500 sm:text-xl",
                solid ? "text-forest-deep" : "text-cream-light",
              )}
            >
              The Tribe Inn
            </span>
            <span
              className={cn(
                "mt-0.5 text-[0.6rem] uppercase tracking-micro transition-colors duration-500",
                solid ? "text-forest-soft/70" : "text-cream/70",
              )}
            >
              Rakchham · Kinnaur
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-9 lg:flex">
          {siteConfig.nav.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "link-underline text-sm font-medium transition-colors duration-300",
                  solid
                    ? active
                      ? "text-forest"
                      : "text-forest-deep/70 hover:text-forest"
                    : active
                      ? "text-cream-light"
                      : "text-cream/80 hover:text-cream-light",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Button href="/contact" variant={solid ? "primary" : "outline-light"} className="hidden sm:inline-flex">
            Book Now
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden",
              solid ? "text-forest-deep hover:bg-forest/10" : "text-cream-light hover:bg-white/10",
            )}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 z-40 flex flex-col bg-forest-deep/98 px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {siteConfig.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    className="block border-b border-cream/10 py-4 font-serif text-3xl text-cream-light"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-4">
              <Button href="/contact" variant="light" size="lg" className="w-full">
                Book Your Stay
              </Button>
              <div className="flex flex-col gap-3 pt-4 text-sm text-cream/80">
                <a href={telHref(siteConfig.contact.primaryPhone)} className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4" /> {siteConfig.contact.primaryPhone}
                </a>
                <a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4" /> {siteConfig.contact.email}
                </a>
                <a
                  href={siteConfig.social.instagramResort}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Instagram className="h-4 w-4" /> @thetribeinn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
