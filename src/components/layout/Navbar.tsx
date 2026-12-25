"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileDown, Menu, Search, X } from "lucide-react";
import { NAV_LINKS, SITE_PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function ShieldBrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.5L4.5 5.8v5.6c0 4.85 3.16 9.35 7.5 10.6 4.34-1.25 7.5-5.75 7.5-10.6V5.8L12 2.5Z"
        stroke="#10B981"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="rgba(16,185,129,0.12)"
      />
      <path
        d="M12 6.8L8.2 8.6v3.1c0 2.5 1.6 4.8 3.8 5.6 2.2-.8 3.8-3.1 3.8-5.6V8.6L12 6.8Z"
        fill="#10B981"
        fillOpacity="0.28"
      />
      <path d="M12 6.8v10.5" stroke="#34D399" strokeWidth="1.2" />
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", "")).filter(
      Boolean,
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
      <header className="fixed inset-x-0 top-4 z-40 px-4">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl border px-3 py-2 backdrop-blur-md transition-all duration-300 sm:px-4",
            scrolled
              ? "border-white/[0.12] bg-[#0A0A0C]/90 shadow-lg shadow-black/50"
              : "border-white/[0.08] bg-[#0A0A0C]/70",
          )}
        >
          {/* Left brand */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 rounded-lg px-1 py-1 text-sm font-semibold tracking-tight text-[#EDEDEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <ShieldBrandMark className="h-5 w-5" />
            <span>
              Syed
              <span className="font-mono text-emerald-400">.sec</span>
            </span>
          </a>

          {/* Center desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70",
                      isActive
                        ? "bg-white/[0.07] text-[#EDEDEF]"
                        : "text-[#8A8F98] hover:bg-white/[0.04] hover:text-[#EDEDEF]",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs text-[#8A8F98] transition-colors hover:border-emerald-500/35 hover:text-[#EDEDEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
            >
              <Search className="h-3.5 w-3.5 text-emerald-400" />
              <span className="hidden font-mono text-[11px] sm:inline">
                Ctrl K
              </span>
            </button>

            <a
              href={SITE_PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-3 py-1.5 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5 text-emerald-300" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] p-1.5 text-[#EDEDEF] transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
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
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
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
              className="fixed inset-x-4 top-20 z-50 rounded-2xl border border-white/[0.1] bg-[#0E0E12]/98 p-4 shadow-2xl shadow-black/70 backdrop-blur-xl lg:hidden"
            >
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                          isActive
                            ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-200"
                            : "text-[#C9CDD4] hover:bg-white/[0.05] hover:text-[#EDEDEF]",
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="font-mono text-[10px] text-[#8A8F98]">
                          {link.href}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex flex-col gap-2 border-t border-white/[0.08] pt-4">
                <a
                  href={SITE_PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-medium text-emerald-200"
                >
                  <FileDown className="h-4 w-4 text-emerald-300" />
                  Download Resume
                </a>
                <button
                  type="button"
                  onClick={openCommandPalette}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#C9CDD4]"
                >
                  <Search className="h-3.5 w-3.5 text-emerald-400" />
                  Open Command Palette (Ctrl K)
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
