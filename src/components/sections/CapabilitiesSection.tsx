"use client";

import { motion } from "motion/react";
import { BrainCircuit, CloudCog, ShieldCheck, Terminal } from "lucide-react";
import { CAPABILITY_GROUPS } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const GROUP_ICONS = [ShieldCheck, BrainCircuit, CloudCog, Terminal];

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative py-20 sm:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              04 / Capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#EDEDEF] sm:text-3xl lg:text-4xl"
            >
              Security, AI Governance &amp; Systems
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8A8F98]">
            Controls, architectures, and engineering tools verified through
            coursework, research audits, and production-style repositories.
          </p>
        </div>

        {/* 4-column responsive matrix */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {CAPABILITY_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[index % GROUP_ICONS.length];
            const num = String(index + 1).padStart(2, "0");

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                className="flex"
              >
                <SpotlightCard
                  spotlightColor="rgba(16, 185, 129, 0.14)"
                  className="flex w-full flex-col rounded-2xl border border-white/[0.08] bg-[#121216] p-5 sm:p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tracking-widest text-[#8A8F98]">
                      {num}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold leading-snug tracking-tight text-[#EDEDEF]">
                    {group.title}
                  </h3>

                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`${group.title} capabilities`}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-xs leading-snug text-[#C9CDD4] transition-colors hover:border-emerald-500/30 hover:text-[#EDEDEF]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
