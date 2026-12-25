"use client";

import { CAPABILITY_GROUPS } from "@/data/portfolio";
import { FadeIn } from "@/components/motion/FadeIn";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative z-10 scroll-mt-20 rounded-t-[40px] bg-[#F7F8FA] px-5 pt-20 pb-28 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:pt-28 sm:pb-36 md:rounded-t-[60px] md:px-10 md:pt-32 md:pb-40"
    >
      <div className="mx-auto max-w-5xl">
        {/* Centered bold heading */}
        <FadeIn y={40} className="mb-14 text-center sm:mb-20 md:mb-24">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#059669] uppercase">
            03 / Capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="mt-3 font-black uppercase leading-none tracking-[-0.04em] text-[#0C0C0C]"
            style={{ fontSize: "clamp(2.75rem, 9vw, 6.75rem)" }}
          >
            Capabilities
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Controls, architectures, and engineering tools verified through
            coursework, research audits, and production-style repositories.
          </p>
        </FadeIn>

        {/* Vertical huge-numbered rows */}
        <div>
          {CAPABILITY_GROUPS.map((group, index) => {
            const num = String(index + 1).padStart(2, "0");

            return (
              <FadeIn
                key={group.title}
                delay={index * 0.1}
                y={28}
                as="article"
                className="grid grid-cols-1 items-start gap-4 border-t border-[#0C0C0C]/15 py-8 last:border-b sm:grid-cols-[auto_1fr] sm:gap-10 sm:py-10 md:gap-14 md:py-12"
              >
                <span
                  aria-hidden="true"
                  className="font-black leading-none tracking-[-0.04em] text-[#0C0C0C] tabular-nums"
                  style={{ fontSize: "clamp(2.75rem, 7vw, 6.25rem)" }}
                >
                  {num}
                </span>

                <div className="min-w-0 sm:pt-2">
                  <h3
                    className="font-semibold uppercase leading-tight tracking-tight text-[#0C0C0C]"
                    style={{ fontSize: "clamp(1.15rem, 2.2vw, 1.85rem)" }}
                  >
                    {group.title}
                  </h3>

                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`${group.title} capabilities`}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[#0C0C0C]/15 bg-[#0C0C0C]/[0.035] px-3 py-1.5 text-xs font-medium text-[#1F242D] transition-colors duration-200 hover:border-[#059669]/50 hover:bg-[#059669]/[0.08] sm:text-sm"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CapabilitiesSection;
