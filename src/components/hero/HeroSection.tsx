"use client";

import React, { useState } from "react";
import { FileDown, MapPin, Play } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { FadeIn } from "@/components/motion/FadeIn";
import { ContactButton } from "@/components/ui/JackButtons";
import { HeroCubeStage } from "./HeroCubeStage";
import { ReelModal } from "./ReelModal";

export function HeroSection() {
  const [reelOpen, setReelOpen] = useState(false);

  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[700px] w-full flex-col justify-between overflow-x-clip bg-[#0C0C0C] pt-20 sm:pt-24"
    >
      {/* Massive edge-to-edge Jack steel-gradient headline */}
      <div className="relative z-20 w-full overflow-hidden px-3 pt-4 text-center sm:px-6 sm:pt-2">
        <FadeIn delay={0.15} y={40} duration={0.75}>
          <h1 className="mt-2 w-full font-black uppercase leading-none tracking-tight sm:mt-1">
            <span className="hero-heading block whitespace-nowrap text-[12.5vw] leading-[0.94] sm:text-[13vw] md:text-[13.2vw] lg:text-[12.8vw]">
              Hi, i&apos;m syed
            </span>
            <span className="hero-heading mt-1 block whitespace-nowrap text-[6.4vw] leading-[0.96] tracking-[0.04em] sm:text-[6.2vw] md:text-[5.8vw] lg:text-[5.6vw]">
              Marjukur Rohman
            </span>
          </h1>
        </FadeIn>
      </div>

      {/* Centered foreground magnetic mechanical cube */}
      <div className="pointer-events-none absolute top-[52%] left-1/2 z-10 w-[250px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-2 sm:w-[360px] sm:translate-y-0 md:w-[420px] lg:w-[460px]">
        <FadeIn delay={0.55} y={30} duration={0.85}>
          <div className="pointer-events-auto aspect-square w-full">
            <HeroCubeStage />
          </div>
        </FadeIn>
      </div>

      {/* Bottom bar — Left tagline + utilities, Right Jack ContactButton */}
      <div className="relative z-20 mx-auto mt-auto flex w-full max-w-[1600px] flex-col items-start justify-between gap-5 px-6 pb-7 sm:flex-row sm:items-end sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20} duration={0.7} className="max-w-[330px]">
          <p
            className="font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
            style={{ fontSize: "clamp(0.78rem, 1.25vw, 1.3rem)" }}
          >
            an ai &amp; security engineer crafting privacy-first systems and
            verifiable software
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setReelOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/35 bg-[#0C0C0C]/80 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA] backdrop-blur-sm transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
            >
              <Play
                className="h-3 w-3 shrink-0 fill-[#D7E2EA] text-[#D7E2EA]"
                aria-hidden="true"
              />
              <span>Watch 35s Reel</span>
            </button>

            <a
              href={SITE_PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA]/85 backdrop-blur-sm transition-colors hover:border-[#D7E2EA] hover:text-white"
            >
              <FileDown className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#8E99A6]">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {SITE_PROFILE.location}
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={20} duration={0.7}>
          <ContactButton href="#contact" label="Contact Me" />
        </FadeIn>
      </div>

      <ReelModal open={reelOpen} onClose={() => setReelOpen(false)} />
    </section>
  );
}

export default HeroSection;
