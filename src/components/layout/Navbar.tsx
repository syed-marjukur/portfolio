"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileDown, Menu, Search, X } from "lucide-react";
import { NAV_LINKS, SITE_PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion/FadeIn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const openCommandPalette = () => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-command-palette"));
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-[#D7E2EA]/15 bg-[#0C0C0C]/92 backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <FadeIn
          delay={0}
          y={-20}
          duration={0.6}
          className="mx-auto w-full max-w-[1600px] px-6 py-5 md:px-10 md:py-7"
        >
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-between gap-4"
          >
            {/* Desktop evenly-spaced Jack uppercase links */}
            <ul className="hidden flex-1 items-center justify-between gap-4 md:flex lg:pr-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="whitespace-nowrap text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-base lg:text-[1.2rem]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile brand label */}
            <a
              href="#top"
              className="text-sm font-black uppercase tracking-widest text-[#D7E2EA] md:hidden"
            >
              Syed<span className="text-[#BBCCD7]/70">.</span>
            </a>

            {/* Compact right-side utility cluster */}
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={openCommandPalette}
                aria-label="Open command palette"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/60 px-3 py-1.5 text-xs uppercase tracking-wider text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden font-mono text-[11px] lg:inline">
                  Ctrl K
                </span>
              </button>

              <a
                href={SITE_PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/35 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 sm:inline-flex"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>

              <button
                type="button"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-full border border-[#D7E2EA]/30 p-2 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </nav>
        </FadeIn>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.div
              key="mobile-drawer"
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed inset-x-4 top-20 z-50 rounded-[28px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-5 shadow-2xl shadow-black/80 md:hidden"
            >
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-2xl px-4 py-3 text-base font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-[#D7E2EA]/15 pt-4">
                <a
                  href={SITE_PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
                <button
                  type="button"
                  onClick={openCommandPalette}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/25 px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/80"
                >
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  Command Palette (Ctrl K)
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
