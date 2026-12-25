"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { ContactButton } from "@/components/ui/JackButtons";

const ABOUT_STATEMENT =
  "As an M.Sc. Computer Science candidate focused on AI engineering and information security, I build privacy-first retrieval pipelines, fail-closed authentication controls, and verifiable cloud backends designed to hold up under real audits. Let's build something reliable together!";

function SteelCubeIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true">
      <path d="M32 8L52 19.5V44.5L32 56L12 44.5V19.5L32 8Z" stroke="#BBCCD7" strokeWidth="1.8" fill="rgba(187,204,215,0.08)" />
      <path d="M32 8V32M32 32L52 19.5M32 32L12 19.5M32 32V56" stroke="rgba(215,226,234,0.4)" strokeWidth="1.3" />
      <circle cx="32" cy="32" r="5.5" fill="#BBCCD7" />
    </svg>
  );
}

function SteelShieldIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true">
      <path d="M32 8L14 15.5V31C14 43.2 21.8 52.8 32 56C42.2 52.8 50 43.2 50 31V15.5L32 8Z" stroke="#BBCCD7" strokeWidth="1.8" fill="rgba(118,33,176,0.14)" />
      <rect x="24" y="29" width="16" height="12" rx="3" stroke="#D7E2EA" strokeWidth="1.6" fill="rgba(12,12,12,0.9)" />
      <path d="M27.5 29V25.5C27.5 23 29.5 21 32 21C34.5 21 36.5 23 36.5 25.5V29" stroke="#BBCCD7" strokeWidth="1.6" />
    </svg>
  );
}

function SteelNodeIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true">
      <circle cx="16" cy="20" r="5" stroke="#D7E2EA" strokeWidth="1.6" />
      <circle cx="48" cy="20" r="5" stroke="#D7E2EA" strokeWidth="1.6" />
      <circle cx="32" cy="46" r="6" stroke="#BBCCD7" strokeWidth="1.8" fill="rgba(182,0,168,0.22)" />
      <path d="M20.5 22.5L28 40.5M43.5 22.5L36 40.5M21 20H43" stroke="rgba(187,204,215,0.6)" strokeWidth="1.5" />
    </svg>
  );
}

function SteelTerminalIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 sm:h-16 sm:w-16" aria-hidden="true">
      <rect x="10" y="14" width="44" height="36" rx="8" stroke="#BBCCD7" strokeWidth="1.6" fill="rgba(18,20,25,0.9)" />
      <path d="M20 27L26 32L20 37" stroke="#D7E2EA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 37H42" stroke="#BBCCD7" strokeOpacity="0.8" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative flex min-h-screen scroll-mt-20 flex-col items-center justify-center overflow-x-clip bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Subtle cool steel/violet center glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(187, 204, 215, 0.1) 0%, rgba(118, 33, 176, 0.08) 45%, transparent 72%)",
        }}
      />

      {/* 4 floating corner 3D-styled obsidian/steel badges */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[6%] left-[2%] hidden opacity-85 md:block lg:left-[5%]"
      >
        <div className="rotate-[-10deg] rounded-[28px] border-2 border-[#D7E2EA]/25 bg-[#121419]/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
          <SteelCubeIcon />
        </div>
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[8%] left-[4%] hidden opacity-85 md:block lg:left-[9%]"
      >
        <div className="rotate-[8deg] rounded-[28px] border-2 border-[#D7E2EA]/25 bg-[#121419]/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
          <SteelShieldIcon />
        </div>
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute top-[6%] right-[2%] hidden opacity-85 md:block lg:right-[5%]"
      >
        <div className="rotate-[10deg] rounded-[28px] border-2 border-[#D7E2EA]/25 bg-[#121419]/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
          <SteelNodeIcon />
        </div>
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute right-[4%] bottom-[8%] hidden opacity-85 md:block lg:right-[9%]"
      >
        <div className="rotate-[-8deg] rounded-[28px] border-2 border-[#D7E2EA]/25 bg-[#121419]/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
          <SteelTerminalIcon />
        </div>
      </FadeIn>

      {/* Main centered stack */}
      <div className="relative z-10 flex max-w-4xl flex-col items-center gap-16 text-center sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              id="about-heading"
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_STATEMENT}
            className="max-w-[580px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]"
          />
        </div>

        <FadeIn delay={0.15} y={24}>
          <ContactButton href="#contact" label="Contact Me" />
        </FadeIn>
      </div>
    </section>
  );
}

export default AboutSection;
