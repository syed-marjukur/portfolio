"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, ExternalLink, ShieldCheck, X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={i}
          className="rounded border border-white/[0.1] bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] text-[#EDEDEF]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function getStatusDotClass(status: string): string {
  switch (status) {
    case "Validated":
    case "Completed":
      return "bg-[#10B981]";
    case "Contributor":
      return "bg-emerald-400";
    case "In Progress":
      return "bg-amber-400";
    case "Published Docs":
      return "bg-sky-400";
    default:
      return "bg-[#8A8F98]";
  }
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px)");
    const updateMatch = () => setIsDesktop(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener("change", updateMatch);
    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 40);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  const panelInitial = shouldReduceMotion
    ? { opacity: 0 }
    : isDesktop
      ? { opacity: 0.4, x: "100%", y: 0 }
      : { opacity: 0.4, x: 0, y: "100%" };

  const panelAnimate = shouldReduceMotion
    ? { opacity: 1 }
    : { opacity: 1, x: 0, y: 0 };

  const panelExit = shouldReduceMotion
    ? { opacity: 0 }
    : isDesktop
      ? { opacity: 0.4, x: "100%", y: 0 }
      : { opacity: 0.4, x: 0, y: "100%" };

  return (
    <AnimatePresence>
      {project && (
        <div
          key="project-drawer-root"
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={panelInitial}
            animate={panelAnimate}
            exit={panelExit}
            transition={
              shouldReduceMotion
                ? { duration: 0.1 }
                : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
            }
            data-lenis-prevent
            className={cn(
              "fixed z-10 flex flex-col border-[#D7E2EA]/30 bg-[#0C0C0C] text-[#D7E2EA] shadow-2xl shadow-black/90",
              "inset-x-0 bottom-0 max-h-[92svh] rounded-t-[32px] border-t-2",
              "sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:max-h-none sm:w-full sm:max-w-2xl sm:rounded-none sm:border-l-2 sm:border-t-0"
            )}
          >
            <div className="shrink-0 border-b border-[#D7E2EA]/15 bg-[#0C0C0C]/95 px-5 pb-5 pt-3 backdrop-blur-md sm:px-8 sm:pt-6">
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/[0.16] sm:hidden"
              />

              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8F98]"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#EDEDEF] transition-colors hover:border-white/[0.2] hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/75"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <h3
                id="project-drawer-title"
                className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#EDEDEF] sm:text-2xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-[#8A8F98]">{project.subtitle}</p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#EDEDEF]">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      getStatusDotClass(project.status)
                    )}
                  />
                  {project.status}
                </span>
                <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#8A8F98]">
                  {project.period}
                </span>
                <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/[0.1] px-2.5 py-1 font-mono text-[11px] font-medium text-[#10B981]">
                  {project.highlightMetric}
                </span>
              </div>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 space-y-7 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8"
            >
              <section aria-labelledby="drawer-problem">
                <h4
                  id="drawer-problem"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#10B981]"
                >
                  01 / Problem
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#EDEDEF]/85">
                  {renderInlineCode(project.problem)}
                </p>
              </section>

              <section aria-labelledby="drawer-controls">
                <h4
                  id="drawer-controls"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#10B981]"
                >
                  02 / Controls &amp; Architecture
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.controlsAndArchitecture.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#121216] p-3.5 text-sm leading-relaxed text-[#EDEDEF]/90"
                    >
                      <ShieldCheck
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                      />
                      <span>{renderInlineCode(item)}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="drawer-metrics">
                <h4
                  id="drawer-metrics"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#10B981]"
                >
                  03 / Verification &amp; Metrics
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.verificationMetrics.map((metric) => (
                    <li
                      key={metric}
                      className="flex items-start gap-3 rounded-xl border border-[#10B981]/20 bg-[#10B981]/[0.05] p-3.5 text-sm leading-relaxed text-[#EDEDEF]/90"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                      />
                      <span>{renderInlineCode(metric)}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="drawer-stack">
                <h4
                  id="drawer-stack"
                  className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#10B981]"
                >
                  04 / Tech Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-[#121216] px-2.5 py-1 font-mono text-xs text-[#EDEDEF]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#D7E2EA]/15 bg-[#0C0C0C]/95 px-5 py-4 backdrop-blur-md sm:px-8">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/[0.12] px-4 py-2 text-xs font-medium text-[#EDEDEF] transition-colors hover:border-[#10B981]/60 hover:bg-[#10B981]/[0.2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/75"
                >
                  <span>View Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-[11px] text-[#8A8F98]">
                  Academic / local security lab artifact
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.05] px-4 py-2 text-xs font-medium text-[#EDEDEF] transition-colors hover:border-white/[0.24] hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/75"
              >
                Close
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
