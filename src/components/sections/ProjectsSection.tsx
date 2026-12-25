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
import { ExternalLink, ShieldCheck } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion/FadeIn";
import { LiveProjectButton } from "@/components/ui/JackButtons";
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
          className="rounded border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.08] px-1 py-0.5 font-mono text-[0.85em] text-[#D7E2EA]"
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
      return "bg-[#8E99A6]";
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
      className="mb-8 md:sticky md:mb-12"
      style={{
        top: `calc(5.5rem + ${index * 28}px)`,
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
        className="group cursor-pointer rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 shadow-[0_28px_80px_rgba(0,0,0,0.88)] sm:rounded-[48px] sm:p-7 md:rounded-[60px] md:p-9"
      >
        {/* Top row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4 sm:items-center sm:gap-6">
            <span
              aria-hidden="true"
              className="hero-heading shrink-0 font-black leading-none tracking-tight tabular-nums"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)" }}
            >
              {num}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-[#8E99A6]">
                <span className="inline-flex items-center gap-1.5 text-[#D7E2EA]">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full",
                      getStatusDotClass(project.status),
                    )}
                  />
                  {project.status}
                </span>
                <span>·</span>
                <span>{project.categories[0]}</span>
                <span>·</span>
                <span className="font-mono">{project.period}</span>
              </div>

              <h3 className="mt-1.5 text-xl font-bold uppercase leading-tight tracking-tight text-[#D7E2EA] sm:text-2xl md:text-3xl">
                {project.title}
              </h3>
              <p className="mt-0.5 text-xs font-light uppercase tracking-wide text-[#8E99A6] sm:text-sm">
                {project.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
            <LiveProjectButton
              label="Inspect Case"
              onClick={(event) => {
                event.stopPropagation();
                onOpen(project, event.currentTarget.closest("article"));
              }}
            />

            {project.repoUrl && (
              <LiveProjectButton
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="border-[#D7E2EA]/40 px-5 text-[#D7E2EA]/90 hover:border-[#D7E2EA]"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </LiveProjectButton>
            )}
          </div>
        </div>

        {/* Bottom 2-column Jack showcase layout (42% / 58%) */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[0.42fr_0.58fr]">
          {/* Left column: 2 stacked heavy-rounded panels */}
          <div className="flex flex-col gap-4 sm:gap-5">
            <div className="flex min-h-[130px] flex-col justify-between rounded-[28px] border border-[#D7E2EA]/20 bg-[#12141A] p-5 sm:min-h-[155px] sm:rounded-[36px] sm:p-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E99A6]">
                Key Verification Signal
              </span>
              <p className="hero-heading mt-3 font-black uppercase leading-none tracking-tight text-3xl sm:text-4xl">
                {project.highlightMetric}
              </p>
            </div>

            <div className="flex flex-1 flex-col justify-between rounded-[28px] border border-[#D7E2EA]/20 bg-[#12141A] p-5 sm:rounded-[36px] sm:p-6">
              <p className="text-sm font-light leading-relaxed text-[#D7E2EA]/90 sm:text-base">
                {renderInlineCode(project.summary)}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[#D7E2EA]/12">
                {project.techStack.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#D7E2EA]/20 px-2.5 py-0.5 font-mono text-[11px] text-[#BBCCD7]"
                  >
                    {tag}
                  </span>
                ))}
                {project.techStack.length > 5 && (
                  <span className="rounded-full border border-[#D7E2EA]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#8E99A6]">
                    +{project.techStack.length - 5}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right column: 1 tall heavy-rounded architecture & proof panel */}
          <div className="flex flex-col justify-between rounded-[28px] border border-[#D7E2EA]/20 bg-[#12141A] p-5 sm:rounded-[36px] sm:p-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BBCCD7]">
                Controls &amp; Architecture
              </p>
              <ul className="mt-4 space-y-3">
                {project.controlsAndArchitecture.slice(0, 3).map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm font-light leading-relaxed text-[#D7E2EA]/90"
                  >
                    <ShieldCheck
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#BBCCD7]"
                    />
                    <span>{renderInlineCode(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#D7E2EA]/12 pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E99A6]">
                Verification Metrics
              </p>
              <ul className="mt-3 space-y-1.5">
                {project.verificationMetrics.slice(0, 3).map((metric, idx) => (
                  <li
                    key={idx}
                    className="text-xs font-light leading-relaxed text-[#D7E2EA]/80 sm:text-sm"
                  >
                    <span className="mr-2 font-bold text-[#BBCCD7]">·</span>
                    {renderInlineCode(metric)}
                  </li>
                ))}
              </ul>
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
      className="relative z-20 -mt-10 scroll-mt-20 rounded-t-[40px] bg-[#0C0C0C] pt-20 pb-24 sm:-mt-12 sm:rounded-t-[50px] sm:pt-28 sm:pb-32 md:-mt-14 md:rounded-t-[60px]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <FadeIn y={40} className="flex flex-col items-center text-center">
          <h2
            id="projects-heading"
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            Projects
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="mt-8 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border-2 border-[#D7E2EA]/35 bg-[#0C0C0C] p-1.5 sm:mt-10"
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
                    "relative inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors sm:text-sm",
                    isActive
                      ? "text-[#0C0C0C]"
                      : "text-[#D7E2EA]/80 hover:text-white",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-project-filter"
                      transition={
                        shouldReduceMotion ? { duration: 0 } : FILTER_SPRING
                      }
                      className="absolute inset-0 rounded-full bg-[#D7E2EA]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span
                    className={cn(
                      "relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[11px] leading-none tabular-nums",
                      isActive
                        ? "bg-[#0C0C0C]/15 text-[#0C0C0C]"
                        : "bg-[#D7E2EA]/12 text-[#D7E2EA]",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeIn>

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
