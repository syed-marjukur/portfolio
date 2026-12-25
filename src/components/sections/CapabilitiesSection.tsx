"use client";

import { CAPABILITY_GROUPS } from "@/data/portfolio";
import { FadeIn } from "@/components/motion/FadeIn";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative z-10 scroll-mt-20 rounded-t-[40px] bg-[#FFFFFF] px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn y={40} className="mb-16 text-center sm:mb-20 md:mb-28">
          <h2
            id="capabilities-heading"
            className="font-black uppercase leading-none tracking-tight text-[#0C0C0C]"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            Capabilities
          </h2>
        </FadeIn>

        <div>
          {CAPABILITY_GROUPS.map((group, index) => {
            const num = String(index + 1).padStart(2, "0");

            return (
              <FadeIn
                key={group.title}
                delay={index * 0.1}
                y={28}
                as="article"
                className="flex flex-col gap-4 border-t border-[rgba(12,12,12,0.15)] py-8 last:border-b sm:flex-row sm:items-start sm:gap-10 sm:py-10 md:gap-14 md:py-12"
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 font-black leading-none tracking-tight text-[#0C0C0C] tabular-nums"
                  style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
                >
                  {num}
                </span>

                <div className="min-w-0 flex-1 sm:pt-2">
                  <h3
                    className="font-medium uppercase leading-tight tracking-tight text-[#0C0C0C]"
                    style={{ fontSize: "clamp(1.1rem, 2.2vw, 2.1rem)" }}
                  >
                    {group.title}
                  </h3>

                  <ul
                    className="mt-5 flex flex-wrap gap-2.5"
                    aria-label={`${group.title} skills`}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[#0C0C0C]/20 bg-[#0C0C0C]/[0.03] px-3.5 py-1.5 text-xs font-normal text-[#0C0C0C]/80 transition-colors hover:border-[#0C0C0C]/55 hover:bg-[#0C0C0C]/[0.06] sm:text-sm"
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
