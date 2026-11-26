"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Container } from "./container";
import { Logo } from "@/components/brand/Logo";
import { ThemeToggle } from "@/components/brand/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = React.useState<string | null>(null);
  const [scrolled, setScrolled] = React.useState(false);
  const reduceMotion = useReducedMotion();

  const mobileMenuOpen = openForPath === pathname;

  const setMobileMenuOpen = React.useCallback(
    (next: boolean) => {
      setOpenForPath(next ? pathname : null);
    },
    [pathname]
  );

  React.useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileMenuOpen) return;

    document.body.style.overflow = "hidden";
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenForPath(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-[var(--z-sticky)] w-full transition-all duration-[var(--duration-normal)] ease-[var(--ease-out)]",
        scrolled
          ? "border-b border-[color:var(--glass-border)] bg-[color:var(--glass-bg-strong)] py-3 backdrop-blur-xl shadow-[var(--shadow-sm)]"
          : "border-b border-transparent bg-transparent py-4 md:py-5"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[var(--z-overlay)] rounded-[var(--radius-sm)] bg-primary px-4 py-2 text-primary-foreground font-medium"
      >
        Skip to content
      </a>

      <Container className="flex items-center justify-between gap-4">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative py-1.5 text-sm font-medium transition-colors duration-[var(--duration-fast)]",
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
                )}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-primary"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button asChild variant="primary" size="default">
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>

        {/* Mobile Hamburger & Theme Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="flex size-11 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-[color:var(--surface-subtle)] text-foreground transition-colors [@media(hover:hover)]:hover:bg-[color:var(--surface-hover)]"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 top-[var(--header-height)] z-[var(--z-overlay)] flex flex-col justify-between border-t border-border bg-background/95 p-6 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-5 pt-4" aria-label="Mobile Navigation Links">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(`${link.href}/`));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "min-h-11 flex items-center text-2xl font-display font-medium tracking-tight transition-colors",
                      isActive
                        ? "text-primary font-bold"
                        : "text-foreground [@media(hover:hover)]:hover:text-primary"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="pb-6">
              <Button asChild variant="primary" size="lg" className="w-full h-13 text-base">
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Start a project
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
