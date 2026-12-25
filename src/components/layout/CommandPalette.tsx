"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Filter,
  Search,
  X,
} from "lucide-react";
import {
  NAV_LINKS,
  PROJECT_CATEGORIES,
  SITE_PROFILE,
  type ProjectCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface PaletteItem {
  id: string;
  group: "Navigation" | "Filter Projects" | "Quick Actions";
  label: string;
  hint: string;
  keywords: string;
  icon: "nav" | "filter" | "copy" | "download" | "external";
  onSelect: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = SITE_PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1800);
  }, []);

  const items = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = NAV_LINKS.map((link) => ({
      id: `nav-${link.href}`,
      group: "Navigation",
      label: `Jump to ${link.label}`,
      hint: link.href,
      keywords: `navigate go section ${link.label} ${link.href}`,
      icon: "nav",
      onSelect: () => {
        closePalette();
        const target = document.getElementById(link.href.replace("#", ""));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.location.hash = link.href;
        }
      },
    }));

    const filterItems: PaletteItem[] = PROJECT_CATEGORIES.map(
      (category: ProjectCategory) => ({
        id: `filter-${category}`,
        group: "Filter Projects",
        label: `Filter: ${category}`,
        hint: "#projects",
        keywords: `filter category projects ${category}`,
        icon: "filter",
        onSelect: () => {
          closePalette();
          window.dispatchEvent(
            new CustomEvent("portfolio:filter-category", { detail: category }),
          );
          const projectsEl = document.getElementById("projects");
          if (projectsEl) {
            projectsEl.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            window.location.hash = "#projects";
          }
        },
      }),
    );

    const actionItems: PaletteItem[] = [
      {
        id: "action-copy-email",
        group: "Quick Actions",
        label: emailCopied ? "Email Copied!" : "Copy Email",
        hint: SITE_PROFILE.email,
        keywords: `copy email contact ${SITE_PROFILE.email}`,
        icon: "copy",
        onSelect: () => {
          void copyEmail();
        },
      },
      {
        id: "action-download-resume",
        group: "Quick Actions",
        label: "Download Resume",
        hint: "PDF",
        keywords: "download resume cv pdf grc security",
        icon: "download",
        onSelect: () => {
          closePalette();
          window.open(SITE_PROFILE.resumePath, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-github",
        group: "Quick Actions",
        label: "Open GitHub",
        hint: "github.com",
        keywords: "github code repos profile",
        icon: "external",
        onSelect: () => {
          closePalette();
          window.open(SITE_PROFILE.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-linkedin",
        group: "Quick Actions",
        label: "Open LinkedIn",
        hint: "linkedin.com",
        keywords: "linkedin profile connect career",
        icon: "external",
        onSelect: () => {
          closePalette();
          window.open(SITE_PROFILE.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...navItems, ...filterItems, ...actionItems];
  }, [closePalette, copyEmail, emailCopied]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const groups: PaletteItem["group"][] = [
      "Navigation",
      "Filter Projects",
      "Quick Actions",
    ];
    return groups
      .map((name) => ({
        name,
        items: filteredItems.filter((i) => i.group === name),
      }))
      .filter((g) => g.items.length > 0);
  }, [filteredItems]);

  // Listen for Cmd/Ctrl + K and custom event
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (!next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        closePalette();
      }
    };

    const onOpenEvent = () => {
      setOpen(true);
      setQuery("");
      setActiveIndex(0);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("portfolio:open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("portfolio:open-command-palette", onOpenEvent);
    };
  }, [open, closePalette]);

  // Auto-focus search input when opened
  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  // Safe active index bounded to current results
  const safeActiveIndex =
    filteredItems.length === 0 ? 0 : Math.min(activeIndex, filteredItems.length - 1);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredItems.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((safeActiveIndex + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (safeActiveIndex - 1 + filteredItems.length) % filteredItems.length,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      filteredItems[safeActiveIndex]?.onSelect();
    }
  };

  const renderIcon = (item: PaletteItem, isActive: boolean) => {
    const color = isActive ? "text-emerald-300" : "text-[#8A8F98]";
    if (item.id === "action-copy-email" && emailCopied) {
      return <Check className="h-4 w-4 shrink-0 text-emerald-400" />;
    }
    switch (item.icon) {
      case "nav":
        return <Compass className={cn("h-4 w-4 shrink-0", color)} />;
      case "filter":
        return <Filter className={cn("h-4 w-4 shrink-0", color)} />;
      case "copy":
        return <Copy className={cn("h-4 w-4 shrink-0", color)} />;
      case "download":
        return <Download className={cn("h-4 w-4 shrink-0", color)} />;
      case "external":
        return <ExternalLink className={cn("h-4 w-4 shrink-0", color)} />;
    }
  };

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closePalette}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Palette surface */}
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[28px] border-2 border-[#D7E2EA]/35 bg-[#0C0C0C] shadow-2xl shadow-black/90"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-emerald-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or jump to section..."
                aria-label="Search commands"
                aria-controls="command-palette-list"
                aria-activedescendant={
                  filteredItems[safeActiveIndex]
                    ? `cmd-item-${filteredItems[safeActiveIndex].id}`
                    : undefined
                }
                className="w-full bg-transparent text-sm text-[#EDEDEF] outline-none placeholder:text-[#8A8F98]"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="rounded-md border border-white/[0.08] bg-white/[0.03] p-1 text-[#8A8F98] hover:text-[#EDEDEF]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="relative">
              <div
                id="command-palette-list"
                role="listbox"
                aria-label="Available commands"
                data-lenis-prevent
                className="max-h-[420px] overflow-y-auto p-2 pb-6 sm:max-h-[min(66vh,520px)]"
              >
                {grouped.length === 0 ? (
                  <p className="px-3 py-8 text-center text-sm text-[#8A8F98]">
                    No commands match &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  grouped.map((group) => (
                    <div key={group.name} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F98]">
                        {group.name}
                      </p>
                      <div className="space-y-0.5">
                        {group.items.map((item) => {
                          runningIndex += 1;
                          const currentIndex = runningIndex;
                          const isActive = currentIndex === safeActiveIndex;
                          return (
                            <button
                              key={item.id}
                              id={`cmd-item-${item.id}`}
                              type="button"
                              role="option"
                              aria-selected={isActive}
                              onMouseEnter={() => setActiveIndex(currentIndex)}
                              onClick={item.onSelect}
                              className={cn(
                                "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                                isActive
                                  ? "bg-emerald-500/15 text-[#EDEDEF]"
                                  : "text-[#C9CDD4] hover:bg-white/[0.04]",
                              )}
                            >
                              <span className="flex min-w-0 items-center gap-3">
                                {renderIcon(item, isActive)}
                                <span className="truncate font-medium">
                                  {item.label}
                                </span>
                              </span>
                              <span
                                className={cn(
                                  "shrink-0 truncate font-mono text-[11px]",
                                  isActive ? "text-emerald-300" : "text-[#8A8F98]",
                                )}
                              >
                                {item.hint}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#0E0E12] to-transparent"
              />
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0A0A0D] px-4 py-2 font-mono text-[10px] text-[#8A8F98]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Execute</span>
                <span>Esc Close</span>
              </div>
              <span className="hidden text-emerald-400/80 sm:inline">
                Syed.sec
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
