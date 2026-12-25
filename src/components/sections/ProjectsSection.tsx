"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectDrawer } from "@/components/sections/ProjectDrawer";

const FILTER_SPRING = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={i}
          className="rounded border border-white/[0.08] bg-white/[0.05] px-1 py-0.5 font-mono text-[0.85em] text-[#EDEDEF]/90"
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

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleFilterEvent = (event: Event) => {
      const customEvent = event as CustomEvent<ProjectCategory>;
      const nextCategory = customEvent.detail;
      if (
        nextCategory &&
        (PROJECT_CATEGORIES as readonly string[]).includes(nextCategory)
      ) {
        setActiveCategory(nextCategory);
      }
    };

    window.addEventListener("portfolio:filter-category", handleFilterEvent);
    return () => {
      window.removeEventListener(
        "portfolio:filter-category",
        handleFilterEvent
      );
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const category of PROJECT_CATEGORIES) {
      if (category === "All") {
        counts.set(category, PROJECTS.length);
      } else {
        counts.set(
          category,
          PROJECTS.filter((project) => project.categories.includes(category))
            .length
        );
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return PROJECTS;
    }
    return PROJECTS.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  const handleOpenProject = (
    project: Project,
    triggerElement: HTMLElement | null
  ) => {
    lastTriggerRef.current = triggerElement;
    setSelectedProject(project);
  };

  const handleCloseDrawer = () => {
    setSelectedProject(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true });
      });
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#10B981]">
              02 / Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#EDEDEF] sm:text-4xl md:text-[2.75rem]"
            >
              Security Controls, AI &amp; Systems
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#8A8F98] sm:text-base">
              Verifiable backend hardening, offline retrieval architectures,
              wireless security patches, and cryptographic control design.
              Select any card to inspect the full case study.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex max-w-full flex-wrap items-center gap-1 self-start rounded-2xl border border-white/[0.08] bg-[#0A0A0C]/90 p-1 backdrop-blur-sm sm:rounded-full lg:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts.get(category) ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="projects-grid"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]",
                    isActive
                      ? "text-[#EDEDEF]"
                      : "text-[#8A8F98] hover:text-[#EDEDEF]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-project-filter"
                      transition={
                        shouldReduceMotion ? { duration: 0 } : FILTER_SPRING
                      }
                      className="absolute inset-0 rounded-full border border-[#10B981]/35 bg-white/[0.08] shadow-[0_0_20px_rgba(16,185,129,0.12)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={cn(
                      "relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[11px] leading-none tabular-nums",
                      isActive
                        ? "bg-[#10B981]/20 text-[#10B981]"
                        : "bg-white/[0.06] text-[#8A8F98]"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          id="projects-grid"
          role="tabpanel"
          aria-label={`${activeCategory} projects`}
          layout={!shouldReduceMotion}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const visibleTags = project.techStack.slice(0, 3);
              const overflowCount = Math.max(
                0,
                project.techStack.length - visibleTags.length
              );

              return (
                <motion.article
                  key={project.slug}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.96, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96, y: 8 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="min-w-0"
                >
                  <SpotlightCard
                    role="button"
                    tabIndex={0}
                    aria-haspopup="dialog"
                    aria-label={`Inspect case study: ${project.title}`}
                    onClick={(event) =>
                      handleOpenProject(project, event.currentTarget)
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handleOpenProject(project, event.currentTarget);
                      }
                    }}
                    className="group h-full cursor-pointer p-5 transition-colors hover:bg-[#17171D]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] sm:p-6"
                  >
                    <div className="flex h-full flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#EDEDEF]/90">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 shrink-0 rounded-full",
                              getStatusDotClass(project.status)
                            )}
                          />
                          {project.status}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-[#8A8F98]">
                          {project.period}
                        </span>
                      </div>

                      <div className="mt-5">
                        <h3 className="text-lg font-semibold leading-snug tracking-[-0.015em] text-[#EDEDEF] transition-colors group-hover:text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#8A8F98]">
                          {project.subtitle}
                        </p>
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#8A8F98]">
                          {renderInlineCode(project.summary)}
                        </p>
                      </div>

                      <div className="mt-4">
                        <span className="inline-flex items-center rounded-md border border-[#10B981]/25 bg-[#10B981]/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium text-[#10B981]">
                          {project.highlightMetric}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {visibleTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[#8A8F98]"
                          >
                            {tag}
                          </span>
                        ))}
                        {overflowCount > 0 && (
                          <span className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-[#8A8F98]/80">
                            +{overflowCount}
                          </span>
                        )}
                      </div>

                      <div className="mt-auto pt-5">
                        <div className="flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-xs font-medium text-[#EDEDEF]/85 transition-colors group-hover:text-[#10B981]">
                          <span>Inspect case study</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDrawer project={selectedProject} onClose={handleCloseDrawer} />
    </section>
  );
}
