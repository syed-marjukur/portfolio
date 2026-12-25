"use client";

import { ArrowDownRight } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Magnet } from "@/components/motion/Magnet";
import { AnimatedText } from "@/components/motion/AnimatedText";

const ABOUT_STATEMENT =
  "As an M.Sc. Computer Science candidate focused on AI engineering and information security, I build privacy-first retrieval pipelines, fail-closed authentication controls, and verifiable cloud backends designed to hold up under real audits.";

function VaultCubeIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true">
      <path d="M32 8L52 19.5V44.5L32 56L12 44.5V19.5L32 8Z" stroke="#10B981" strokeWidth="1.5" fill="rgba(16,185,129,0.08)" />
      <path d="M32 8V32M32 32L52 19.5M32 32L12 19.5M32 32V56" stroke="rgba(237,237,239,0.32)" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="5.5" fill="#10B981" fillOpacity="0.85" />
    </svg>
  );
}

function ShieldLockIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true">
      <path d="M32 8L14 15.5V31C14 43.2 21.8 52.8 32 56C42.2 52.8 50 43.2 50 31V15.5L32 8Z" stroke="#10B981" strokeWidth="1.5" fill="rgba(16,185,129,0.08)" />
      <rect x="24" y="29" width="16" height="12" rx="3" stroke="#EDEDEF" strokeOpacity="0.7" strokeWidth="1.5" fill="rgba(18,18,22,0.9)" />
      <path d="M27.5 29V25.5C27.5 23 29.5 21 32 21C34.5 21 36.5 23 36.5 25.5V29" stroke="#10B981" strokeWidth="1.5" />
    </svg>
  );
}

function RagNodeIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true">
      <circle cx="16" cy="20" r="5" stroke="#EDEDEF" strokeOpacity="0.65" strokeWidth="1.4" />
      <circle cx="48" cy="20" r="5" stroke="#EDEDEF" strokeOpacity="0.65" strokeWidth="1.4" />
      <circle cx="32" cy="46" r="6" stroke="#10B981" strokeWidth="1.6" fill="rgba(16,185,129,0.18)" />
      <path d="M20.5 22.5L28 40.5M43.5 22.5L36 40.5M21 20H43" stroke="rgba(16,185,129,0.55)" strokeWidth="1.4" />
    </svg>
  );
}

function TerminalAuditIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true">
      <rect x="10" y="14" width="44" height="36" rx="8" stroke="rgba(237,237,239,0.45)" strokeWidth="1.4" fill="rgba(18,18,22,0.85)" />
      <path d="M20 27L26 32L20 37" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 37H42" stroke="#EDEDEF" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-[75vh] scroll-mt-24 flex-col items-center justify-center overflow-x-clip bg-[#050507] px-5 py-24 sm:min-h-[85vh] sm:px-8 sm:py-32 md:px-10"
    >
      {/* Subtle radial center wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, rgba(56, 189, 248, 0.04) 45%, transparent 72%)",
        }}
      />

      {/* 4 corner dark-glass geometric accents */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[8%] left-[2%] hidden opacity-65 md:block lg:left-[5%]"
      >
        <div className="rotate-[-10deg] rounded-3xl border border-white/[0.1] bg-[#121216]/80 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <VaultCubeIcon />
        </div>
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[10%] left-[4%] hidden opacity-65 md:block lg:left-[8%]"
      >
        <div className="rotate-[8deg] rounded-3xl border border-white/[0.1] bg-[#121216]/80 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <ShieldLockIcon />
        </div>
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[8%] right-[2%] hidden opacity-65 md:block lg:right-[5%]"
      >
        <div className="rotate-[10deg] rounded-3xl border border-white/[0.1] bg-[#121216]/80 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <RagNodeIcon />
        </div>
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute right-[4%] bottom-[10%] hidden opacity-65 md:block lg:right-[8%]"
      >
        <div className="rotate-[-8deg] rounded-3xl border border-white/[0.1] bg-[#121216]/80 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <TerminalAuditIcon />
        </div>
      </FadeIn>

      {/* Main centered content */}
      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-10 text-center sm:gap-12 md:gap-14">
        <FadeIn delay={0} y={40} className="flex flex-col items-center">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#10B981] uppercase">
            02 / Perspective
          </p>
          <h2
            id="about-heading"
            className="steel-gradient-heading mt-3 font-black uppercase leading-none tracking-[-0.04em]"
            style={{ fontSize: "clamp(3rem, 9vw, 7rem)" }}
          >
            About
          </h2>
        </FadeIn>

        <AnimatedText
          text={ABOUT_STATEMENT}
          className="max-w-[680px] text-center text-[clamp(1.1rem,2.1vw,1.55rem)] font-medium leading-relaxed text-[#D7E2EA]"
        />

        <FadeIn delay={0.2} y={24}>
          <Magnet padding={80} strength={4}>
            <a
              href="#education"
              className="btn-sheen inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#10B981]/50 bg-gradient-to-r from-[#0B1F19] via-[#10B981]/20 to-[#0B1F19] px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#EDEDEF] uppercase shadow-[0_12px_36px_rgba(16,185,129,0.18),inset_0_1px_0_rgba(16,185,129,0.3)] transition-all duration-300 hover:border-[#10B981] hover:shadow-[0_16px_44px_rgba(16,185,129,0.28)] sm:px-10 sm:text-sm"
            >
              <span>Get in Touch</span>
              <ArrowDownRight className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
            </a>
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}

export default AboutSection;
