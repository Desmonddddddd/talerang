"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

import { navLinks, programs } from "@/lib/constants";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────
   Animation variants
   ───────────────────────────────────────────── */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const dropdownVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: EASE },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.96,
    transition: { duration: 0.15, ease: "easeIn" as const },
  },
};

const mobileMenuVariants = {
  hidden: { opacity: 0, x: "100%" as const },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: EASE },
  },
  exit: {
    opacity: 0,
    x: "100%" as const,
    transition: { duration: 0.25, ease: "easeIn" as const },
  },
};

const mobileLinkVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.1 + i * 0.05, duration: 0.3, ease: EASE },
  }),
};

/* ─────────────────────────────────────────────
   Color helpers for program cards
   ───────────────────────────────────────────── */

const programColorMap: Record<string, { bg: string; text: string; badge: string }> = {
  amber: {
    bg: "bg-amber/10",
    text: "text-amber-dark",
    badge: "bg-amber/15 text-amber-dark",
  },
  teal: {
    bg: "bg-teal/10",
    text: "text-teal-dark",
    badge: "bg-teal/15 text-teal-dark",
  },
  navy: {
    bg: "bg-navy/10",
    text: "text-navy",
    badge: "bg-navy/10 text-navy",
  },
};

/* ─────────────────────────────────────────────
   Navbar component
   ───────────────────────────────────────────── */

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const [isMobileProgramsOpen, setIsMobileProgramsOpen] = useState(false);

  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  /* ── Scroll listener ── */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll(); // check initial state
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Lock body scroll when mobile menu is open ── */
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  /* ── Close mobile menu on route change ── */
  useEffect(() => {
    setIsMobileOpen(false);
    setIsMobileProgramsOpen(false);
  }, [pathname]);

  /* ── Close dropdown on Escape ── */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsProgramsOpen(false);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  /* ── Dropdown hover handlers with delay ── */
  const openDropdown = useCallback(() => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setIsProgramsOpen(true);
  }, []);

  const closeDropdown = useCallback(() => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setIsProgramsOpen(false);
    }, 150);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      role="navigation"
      aria-label="Main navigation"
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* ── Logo ── */}
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-heading font-bold tracking-tight"
          >
            <span
              className={cn(
                "transition-colors duration-300",
                isScrolled ? "text-navy" : "text-white"
              )}
            >
              Talerang
            </span>
          </Link>

          {/* ── Desktop links ── */}
          <div className="hidden lg:flex lg:items-center lg:gap-1">
            {navLinks.map((link) =>
              link.children ? (
                /* Programs dropdown trigger */
                <div
                  key={link.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openDropdown}
                  onMouseLeave={closeDropdown}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isProgramsOpen}
                    className={cn(
                      "flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200",
                      isScrolled
                        ? "text-charcoal hover:text-navy hover:bg-navy/5"
                        : "text-white/90 hover:text-white hover:bg-white/10",
                      isProgramsOpen &&
                        (isScrolled ? "text-navy bg-navy/5" : "text-white bg-white/10")
                    )}
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        isProgramsOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {/* ── Programs dropdown panel ── */}
                  <AnimatePresence>
                    {isProgramsOpen && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute left-1/2 top-full z-50 mt-2 w-[560px] -translate-x-1/2 rounded-xl border border-border bg-white p-4 shadow-xl"
                        onMouseEnter={openDropdown}
                        onMouseLeave={closeDropdown}
                      >
                        <div className="grid grid-cols-2 gap-3">
                          {programs.map((program) => {
                            const Icon = program.icon;
                            const colors = programColorMap[program.color];
                            return (
                              <Link
                                key={program.slug}
                                href={program.href}
                                onClick={() => setIsProgramsOpen(false)}
                                className="group flex gap-3 rounded-lg p-3 transition-colors duration-150 hover:bg-snow"
                              >
                                <div
                                  className={cn(
                                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                                    colors.bg
                                  )}
                                >
                                  <Icon className={cn("h-5 w-5", colors.text)} />
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-charcoal group-hover:text-navy transition-colors">
                                      {program.title}
                                    </span>
                                  </div>
                                  <p className="mt-0.5 text-xs text-slate leading-relaxed">
                                    {program.tagline}
                                  </p>
                                  <span
                                    className={cn(
                                      "mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide",
                                      colors.badge
                                    )}
                                  >
                                    {program.audience}
                                  </span>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                /* Regular nav link */
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200",
                    isScrolled
                      ? "text-charcoal hover:text-navy hover:bg-navy/5"
                      : "text-white/90 hover:text-white hover:bg-white/10",
                    isActive(link.href) &&
                      (isScrolled ? "text-navy bg-navy/5" : "text-white bg-white/10")
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* ── Right side: CTA + Mobile toggle ── */}
          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <Link
              href="/contact"
              className={cn(
                "hidden lg:inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200",
                "bg-amber text-white hover:bg-amber-dark shadow-sm hover:shadow-md active:scale-[0.98]"
              )}
            >
              Apply Now
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
              onClick={() => setIsMobileOpen((prev) => !prev)}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden",
                isScrolled
                  ? "text-charcoal hover:bg-navy/5"
                  : "text-white hover:bg-white/10"
              )}
            >
              {isMobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 top-0 z-40 flex flex-col bg-white lg:hidden"
          >
            {/* Mobile header */}
            <div className="flex h-16 items-center justify-between px-4 sm:px-6 border-b border-border">
              <Link
                href="/"
                onClick={() => setIsMobileOpen(false)}
                className="text-2xl font-heading font-bold text-navy"
              >
                Talerang
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setIsMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-charcoal hover:bg-navy/5"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Mobile links */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              <div className="space-y-1">
                {navLinks.map((link, i) =>
                  link.children ? (
                    /* Programs accordion */
                    <motion.div
                      key={link.label}
                      custom={i}
                      variants={mobileLinkVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <button
                        type="button"
                        aria-expanded={isMobileProgramsOpen}
                        onClick={() => setIsMobileProgramsOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium text-charcoal hover:bg-snow transition-colors"
                      >
                        {link.label}
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 text-slate transition-transform duration-200",
                            isMobileProgramsOpen && "rotate-180"
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {isMobileProgramsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                              transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                              transition: { duration: 0.2, ease: "easeIn" },
                            }}
                            className="overflow-hidden"
                          >
                            <div className="ml-4 space-y-1 border-l-2 border-border pl-4 pb-2 pt-1">
                              {programs.map((program) => {
                                const Icon = program.icon;
                                const colors = programColorMap[program.color];
                                return (
                                  <Link
                                    key={program.slug}
                                    href={program.href}
                                    onClick={() => setIsMobileOpen(false)}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-snow"
                                  >
                                    <div
                                      className={cn(
                                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                                        colors.bg
                                      )}
                                    >
                                      <Icon className={cn("h-4 w-4", colors.text)} />
                                    </div>
                                    <div>
                                      <span className="text-sm font-semibold text-charcoal">
                                        {program.title}
                                      </span>
                                      <span
                                        className={cn(
                                          "ml-2 rounded-full px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide",
                                          colors.badge
                                        )}
                                      >
                                        {program.audience}
                                      </span>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={link.label}
                      custom={i}
                      variants={mobileLinkVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileOpen(false)}
                        className={cn(
                          "block rounded-lg px-4 py-3 text-base font-medium transition-colors",
                          isActive(link.href)
                            ? "bg-navy/5 text-navy"
                            : "text-charcoal hover:bg-snow"
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  )
                )}
              </div>
            </div>

            {/* Mobile CTA */}
            <div className="border-t border-border px-4 py-4 sm:px-6">
              <Link
                href="/contact"
                onClick={() => setIsMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-lg bg-amber px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-amber-dark active:scale-[0.98]"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
