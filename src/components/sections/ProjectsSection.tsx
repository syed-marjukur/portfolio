"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, ExternalLink, ShieldCheck } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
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
          className="rounded border border-white/[0.1] bg-white/[0.06] px-1 py-0.5 font-mono text-[0.85em] text-[#EDEDEF]"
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

interface StickyProjectCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  onOpen: (project: Project, trigger: HTMLElement | null) => void;
}

function StickyProjectCard({
  project,
  index,
  total,
  progress,
  reducedMotion,
  onOpen,
}: StickyProjectCardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const start = total > 1 ? index / total : 0;
  const scale = useTransform(
    progress,
    [start, 1],
    reducedMotion ? [1, 1] : [1, targetScale],
  );

  const num = String(index + 1).padStart(2, "0");
  const visibleControls = project.controlsAndArchitecture.slice(0, 2);
  const visibleMetrics = project.verificationMetrics.slice(0, 3);
  const visibleTags = project.techStack.slice(0, 5);
  const overflowCount = Math.max(
    0,
    project.techStack.length - visibleTags.length,
  );

  return (
    <motion.div
      layout={!reducedMotion}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
      }
      className="mb-6 md:sticky md:mb-10"
      style={{
        top: `calc(5.75rem + ${index * 22}px)`,
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        onClick={(event) => onOpen(project, event.currentTarget)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpen(project, event.currentTarget);
          }
        }}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-label={`Inspect case study: ${project.title}`}
        className="group cursor-pointer rounded-[28px] border border-white/[0.14] bg-[#0E0E13] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.82)] transition-colors duration-200 hover:border-[#10B981]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] sm:rounded-[36px] sm:p-8 md:rounded-[44px] md:p-10"
      >
        {/* Top row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-3xl font-bold leading-none text-white/25 tabular-nums sm:text-5xl"
            >
              {num}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#EDEDEF]">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 shrink-0 rounded-full",
                      getStatusDotClass(project.status),
                    )}
                  />
                  {project.status}
                </span>
                <span className="font-mono text-[11px] text-[#8A8F98]">
                  {project.period}
                </span>
                <span className="rounded-md border border-[#10B981]/30 bg-[#10B981]/[0.1] px-2 py-0.5 font-mono text-[11px] font-medium text-[#10B981]">
                  {project.highlightMetric}
                </span>
              </div>

              <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#EDEDEF] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#8A8F98] sm:text-sm">
                {project.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/40 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#EDEDEF] transition-colors duration-200 group-hover:border-[#10B981] group-hover:bg-[#10B981]/10">
              <span>Inspect Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.03] px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-[#C9CDD4] transition-colors hover:border-[#10B981]/50 hover:text-[#EDEDEF]"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* 2-column content layout */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0">
            <p className="text-sm leading-relaxed text-[#C9CDD4] sm:text-[15px]">
              {renderInlineCode(project.summary)}
            </p>

            <ul className="mt-4 space-y-2.5">
              {visibleControls.map((control, ctrlIdx) => (
                <li
                  key={ctrlIdx}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#8A8F98] sm:text-sm"
                >
                  <ShieldCheck
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                  />
                  <span>{renderInlineCode(control)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#08080B] p-4 sm:p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#10B981]">
              Verification &amp; Stack
            </p>
            <ul className="mt-3 space-y-1.5">
              {visibleMetrics.map((metric, mIdx) => (
                <li
                  key={mIdx}
                  className="text-xs leading-relaxed text-[#C9CDD4]"
                >
                  <span className="mr-1.5 text-[#10B981]" aria-hidden="true">
                    ·
                  </span>
                  {renderInlineCode(metric)}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3.5">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[#8A8F98]"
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
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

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
        handleFilterEvent,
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
            .length,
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
      project.categories.includes(activeCategory),
    );
  }, [activeCategory]);

  const handleOpenProject = (
    project: Project,
    triggerElement: HTMLElement | null,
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
      className="relative z-20 -mt-10 scroll-mt-20 rounded-t-[40px] border-t border-white/[0.1] bg-[#050507] pt-20 pb-24 sm:-mt-12 sm:rounded-t-[50px] sm:pt-28 sm:pb-32 md:-mt-14 md:rounded-t-[60px]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#10B981]">
            04 / Selected Work
          </p>
          <h2
            id="projects-heading"
            className="steel-gradient-heading mt-3 font-black uppercase leading-none tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.75rem, 8.5vw, 6.25rem)" }}
          >
            Projects
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#8A8F98] sm:text-base">
            Verifiable backend hardening, offline retrieval architectures,
            wireless security patches, and cryptographic control design.
            Scroll through the stack or select any card for the full case study.
          </p>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-white/[0.08] bg-[#0A0A0C]/90 p-1 backdrop-blur-sm sm:rounded-full"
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
                  aria-controls="projects-stack"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]",
                    isActive
                      ? "text-[#EDEDEF]"
                      : "text-[#8A8F98] hover:text-[#EDEDEF]",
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
                        : "bg-white/[0.06] text-[#8A8F98]",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="projects-stack"
          ref={stackRef}
          role="tabpanel"
          aria-label={`${activeCategory} projects`}
          className="mt-12 pb-6 md:mt-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <StickyProjectCard
                key={project.slug}
                project={project}
                index={index}
                total={filteredProjects.length}
                progress={scrollYProgress}
                reducedMotion={shouldReduceMotion}
                onOpen={handleOpenProject}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectDrawer project={selectedProject} onClose={handleCloseDrawer} />
    </section>
  );
}
