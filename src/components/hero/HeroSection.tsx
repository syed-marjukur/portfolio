"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowDownRight, FileDown, Mail, MapPin, Play } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { HeroSceneClient } from "./HeroSceneClient";
import { ReelModal } from "./ReelModal";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [reelOpen, setReelOpen] = useState(false);

  const entranceProps = (delay: number, yOffset = 14) =>
    prefersReducedMotion
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0.01, y: yOffset },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: EASE_OUT_EXPO },
        };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#050507] pt-24 pb-10 sm:pt-28 lg:pt-32 lg:pb-12"
    >
      {/* Ambient background grid & grain */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 z-0 opacity-85"
      />
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 z-0 opacity-[0.032]"
      />
      {/* Subtle atmospheric emerald + slate radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 48% at 74% 46%, rgba(16, 185, 129, 0.11), rgba(129, 140, 248, 0.045) 45%, transparent 74%), radial-gradient(ellipse 46% 42% at 18% 24%, rgba(255, 255, 255, 0.035), transparent 65%)",
        }}
      />

      {/* Main asymmetric hero grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-10 xl:px-12">
        {/* Left column — Editorial typography & actions */}
        <div className="flex max-w-2xl flex-col items-start">
          {/* Eyebrow badge */}
          <motion.div {...entranceProps(0.05, 10)} className="mb-7">
            <span className="glass-pill inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#D4D7DD] uppercase sm:text-xs">
              <span
                aria-hidden="true"
                className="animate-emerald-pulse h-2 w-2 rounded-full bg-[#10B981]"
              />
              Information Security · AI &amp; Systems
            </span>
          </motion.div>

          {/* Fluid editorial H1 */}
          <motion.div {...entranceProps(0.14, 18)}>
            <h1 className="fluid-h1 font-medium tracking-[-0.045em] text-[#EDEDEF]">
              <span className="block font-serif text-[1.08em] leading-[1.02] font-normal italic tracking-[-0.02em] text-[#EDEDEF]">
                Syed Marjukur
              </span>
              <span className="mt-1 block font-serif text-[1.08em] leading-[1.02] font-normal italic tracking-[-0.02em] text-[#B8BDC7]">
                Rohman<span className="text-[#10B981]">.</span>
              </span>
            </h1>
          </motion.div>

          {/* Role line */}
          <motion.p
            {...entranceProps(0.24, 12)}
            className="mt-5 font-mono text-xs leading-relaxed tracking-[0.02em] text-[#10B981]/90 sm:text-[13px]"
          >
            {SITE_PROFILE.role}
          </motion.p>

          {/* Tagline */}
          <motion.p
            {...entranceProps(0.32, 12)}
            className="mt-4 max-w-xl text-base leading-relaxed text-[#8A8F98] sm:text-lg"
          >
            {SITE_PROFILE.tagline}
          </motion.p>

          {/* Primary & secondary CTAs */}
          <motion.div
            {...entranceProps(0.4, 12)}
            className="mt-9 flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#projects"
              className="btn-sheen inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/90 bg-gradient-to-b from-white via-[#ECEEF1] to-[#D4D7DD] px-5 text-sm font-medium tracking-[-0.015em] text-[#090A0D] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_24px_rgba(255,255,255,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_#fff,0_12px_30px_rgba(255,255,255,0.16)] sm:w-auto"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={SITE_PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#10B981]/35 bg-[#10B981]/[0.08] px-5 text-sm font-medium tracking-[-0.015em] text-[#EDEDEF] shadow-[inset_0_1px_0_rgba(16,185,129,0.22)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#10B981]/65 hover:bg-[#10B981]/[0.14] hover:shadow-[inset_0_1px_0_rgba(16,185,129,0.32),0_10px_28px_rgba(16,185,129,0.18)] sm:w-auto"
            >
              <FileDown className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setReelOpen(true)}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.12] bg-[#121216]/85 px-4 text-sm font-medium tracking-[-0.015em] text-[#D4D7DD] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:bg-[#17171D] hover:text-[#EDEDEF] sm:w-auto"
            >
              <Play className="h-3.5 w-3.5 shrink-0 fill-[#10B981] text-[#10B981]" aria-hidden="true" />
              <span>Watch 35s Reel</span>
            </button>
          </motion.div>

          {/* Subtle social/contact row */}
          <motion.div
            {...entranceProps(0.48, 10)}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.08] pt-6 text-sm text-[#8A8F98]"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121216]/80 text-[#A7ACB5] transition-colors duration-200 hover:border-[#10B981]/45 hover:bg-[#17171D] hover:text-[#EDEDEF]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121216]/80 text-[#A7ACB5] transition-colors duration-200 hover:border-[#10B981]/45 hover:bg-[#17171D] hover:text-[#EDEDEF]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                aria-label={`Email ${SITE_PROFILE.name}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121216]/80 text-[#A7ACB5] transition-colors duration-200 hover:border-[#10B981]/45 hover:bg-[#17171D] hover:text-[#EDEDEF]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-white/[0.1] sm:block"
            />

            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-[#8A8F98] uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#10B981]/80" aria-hidden="true" />
              {SITE_PROFILE.location}
            </span>
          </motion.div>
        </div>

        {/* Right column — Interactive 3D Obsidian & Smoked-Glass Vault Core */}
        <motion.div
          {...entranceProps(0.22, 18)}
          className="relative flex flex-col items-center justify-center"
        >
          {/* Focused ambient vault glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] sm:h-[400px] sm:w-[400px]"
            style={{
              background:
                "radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, rgba(129, 140, 248, 0.08) 46%, transparent 72%)",
            }}
          />

          <div className="relative h-[320px] w-full max-w-[540px] sm:h-[400px] lg:h-[520px]">
            <HeroSceneClient />
          </div>

          <div className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#8A8F98]/80 uppercase">
            <span className="h-px w-5 bg-white/15" aria-hidden="true" />
            <span>Obsidian Vault Core · Fail-Closed Architecture</span>
            <span className="h-px w-5 bg-white/15" aria-hidden="true" />
          </div>
        </motion.div>
      </div>

      {/* Subtle bottom scroll indicator */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-6 sm:px-8 xl:px-12">
        <a
          href="#proof"
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-[#8A8F98] uppercase transition-colors duration-200 hover:text-[#EDEDEF]"
        >
          <span className="relative flex h-7 w-px items-end overflow-hidden bg-white/15">
            <span className="h-3 w-full bg-[#10B981] transition-transform duration-500 group-hover:translate-y-1" />
          </span>
          <span>Scroll to inspect evidence</span>
          <ArrowDown
            className="h-3.5 w-3.5 text-[#10B981] transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>

        <span className="hidden font-mono text-[11px] tracking-[0.12em] text-[#8A8F98]/70 uppercase sm:inline-block">
          {SITE_PROFILE.availability}
        </span>
      </div>

      <ReelModal open={reelOpen} onClose={() => setReelOpen(false)} />
    </section>
  );
}

export default HeroSection;
