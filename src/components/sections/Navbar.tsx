"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAppShell } from "@/components/AppShellContext";
import { BrandButton } from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { EDITORIAL_DURATION, EDITORIAL_EASE } from "./Reveal";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const { openAdmission } = useAppShell();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen]);

  const handleNavClick = () => {
    setDrawerOpen(false);
  };

  const mobileNavItems = [
    { label: "Inicio", href: "/" },
    ...siteConfig.navigation,
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand-navy/95 backdrop-blur-md border-b border-brand-gold/20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex h-20 items-center justify-between gap-6">
          <Link
            href="/"
            onClick={handleNavClick}
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
            aria-label={`${siteConfig.founderName} — ${siteConfig.brandName}`}
          >
            {/* Standard img required: SVG logos contain internal masks */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.media.logos.secundarioMarfil}
              alt={`${siteConfig.brandName} — ${siteConfig.methodName}`}
              width={160}
              height={80}
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-8"
          >
            {siteConfig.navigation.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 whitespace-nowrap ${
                    active
                      ? "text-brand-gold"
                      : "text-brand-ivory/85 hover:text-brand-gold"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-brand-gold"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center shrink-0">
            <BrandButton
              variant="primary"
              size="sm"
              onClick={() => openAdmission()}
            >
              {landingContent.hero.primaryCta}
            </BrandButton>
          </div>

          <button
            type="button"
            aria-label={drawerOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 border border-brand-gold/40 text-brand-ivory hover:text-brand-gold hover:border-brand-gold transition-colors duration-300 cursor-pointer"
          >
            {drawerOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{
              duration: shouldReduceMotion ? 0 : EDITORIAL_DURATION * 0.65,
              ease: EDITORIAL_EASE,
            }}
            className="lg:hidden border-t border-brand-gold/20 bg-brand-navy-elevated/98 backdrop-blur-md"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 py-8 flex flex-col gap-6">
              <nav aria-label="Navegación móvil" className="flex flex-col gap-3">
                {mobileNavItems.map((item) => {
                  const active = isRouteActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={handleNavClick}
                      aria-current={active ? "page" : undefined}
                      className={`py-2.5 border-b border-brand-gold/15 font-sans text-xs font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                        active
                          ? "border-l-2 border-l-brand-gold pl-3 text-brand-gold"
                          : "text-brand-ivory hover:text-brand-gold"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-2">
                <BrandButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => {
                    setDrawerOpen(false);
                    openAdmission();
                  }}
                >
                  {landingContent.hero.primaryCta}
                </BrandButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
