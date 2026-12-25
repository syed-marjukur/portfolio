"use client";

import { PROOF_STRIP } from "@/data/portfolio";
import { FadeIn } from "@/components/motion/FadeIn";

export function ProofStrip() {
  return (
    <section
      id="proof"
      aria-label="Verified engineering proof metrics"
      className="relative scroll-mt-24 bg-[#0C0C0C] py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_STRIP.map((metric, index) => (
            <FadeIn
              key={metric.label}
              delay={index * 0.08}
              y={24}
              className="flex"
            >
              <article className="flex w-full flex-col justify-between rounded-[28px] border-2 border-[#D7E2EA]/25 bg-[#111318] p-6 transition-colors duration-200 hover:border-[#D7E2EA]/60 sm:p-7">
                <div>
                  <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#8E99A6]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="hero-heading mt-3 font-black leading-none tracking-tight tabular-nums text-4xl sm:text-5xl">
                    {metric.value}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#D7E2EA]/15 pt-4">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#D7E2EA]">
                    {metric.label}
                  </h2>
                  <p className="mt-1.5 text-xs font-light leading-relaxed text-[#8E99A6] sm:text-sm">
                    {metric.detail}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
