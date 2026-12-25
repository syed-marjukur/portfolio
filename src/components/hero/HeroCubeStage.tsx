"use client";

import React from "react";
import { useReducedMotion } from "motion/react";
import { Magnet } from "@/components/motion/Magnet";

const RADIAL_MASK: React.CSSProperties = {
  maskImage: "radial-gradient(circle at 50% 50%, black 44%, transparent 73%)",
  WebkitMaskImage:
    "radial-gradient(circle at 50% 50%, black 44%, transparent 73%)",
};

export function HeroCubeStage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Subtle emerald + ice-blue ambient halo matching the cube core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[86px] sm:h-[380px] sm:w-[380px]"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, rgba(56, 189, 248, 0.12) 44%, transparent 74%)",
        }}
      />

      <Magnet
        padding={150}
        strength={3}
        activeTransition="transform 0.3s ease-out"
        inactiveTransition="transform 0.6s ease-in-out"
        className="relative flex w-full max-w-[480px] items-center justify-center"
        innerClassName="relative aspect-square w-full"
      >
        <div
          className="relative h-full w-full overflow-hidden rounded-full"
          style={RADIAL_MASK}
        >
          {prefersReducedMotion ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/videos/hero-cube-poster.png"
              alt="Modular mechanical obsidian security cube"
              className="h-full w-full object-cover mix-blend-lighten brightness-95 contrast-110"
            />
          ) : (
            <video
              src="/videos/hero-cube-loop.mp4"
              poster="/videos/hero-cube-poster.png"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="Assembling 3D mechanical obsidian security cube"
              className="h-full w-full object-cover mix-blend-lighten brightness-95 contrast-110"
            />
          )}
        </div>
      </Magnet>
    </div>
  );
}

export default HeroCubeStage;
