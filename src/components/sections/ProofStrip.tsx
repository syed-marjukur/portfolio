"use client";

import { motion, useReducedMotion } from "motion/react";
import { PROOF_STRIP } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function ProofStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="proof"
      aria-label="Verified engineering proof metrics"
      className="relative scroll-mt-24 border-y border-white/[0.06] bg-[#0A0A0C]/40 py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_STRIP.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.45,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="min-w-0"
            >
              <SpotlightCard className="h-full p-5 sm:p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#10B981]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#10B981]/60"
                      />
                    </div>
                    <p className="mt-4 font-mono text-3xl font-semibold tracking-tight text-[#EDEDEF] tabular-nums md:text-4xl">
                      {metric.value}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-white/[0.06] pt-3.5">
                    <h2 className="text-sm font-medium text-[#EDEDEF]">
                      {metric.label}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8A8F98]">
                      {metric.detail}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
