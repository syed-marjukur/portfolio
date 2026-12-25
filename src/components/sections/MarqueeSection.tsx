"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface MarqueeTile {
  tag: string;
  title: string;
  detail: string;
}

const ROW_ONE: MarqueeTile[] = [
  {
    tag: "SWENA · AUTH",
    title: "RS256 / HS256 JWT",
    detail: "Fail-closed JWKS verification rejecting unsigned tokens",
  },
  {
    tag: "TESTING",
    title: "60+ Pytest · 4 E2E",
    detail: "Automated backend & Playwright verification suites",
  },
  {
    tag: "LOCAL RAG",
    title: "90%+ Retrieval Relevance",
    detail: "Offline LangChain + Llama 2 + FAISS over private PDFs",
  },
  {
    tag: "PRIVACY",
    title: "Zero API Leakage",
    detail: "Air-gapped document ingestion & inference on host",
  },
  {
    tag: "WIRELESS · C",
    title: "owe_tofu Patch",
    detail: "Rogue AP spoofing mitigation in wpa_supplicant & hostapd",
  },
  {
    tag: "BIOMETRICS",
    title: "99.38% Accuracy · <200ms",
    detail: "Local 128-D face encodings with CSV anomaly trails",
  },
  {
    tag: "CRYPTOGRAPHY",
    title: "AES-256-GCM Vault",
    detail: "PBKDF2 600k iterations, salt/nonce & AAD integrity docs",
  },
];

const ROW_TWO: MarqueeTile[] = [
  {
    tag: "AI RESEARCH",
    title: "~60% Position Bias",
    detail: "Auditing LLM-as-a-Judge fragility & REER benchmarks",
  },
  {
    tag: "SANITIZATION",
    title: "PII & CRLF Redaction",
    detail: "Structured log masking blocking injection spoofing",
  },
  {
    tag: "RESILIENCE",
    title: "HTTP 429 & Idempotency",
    detail: "Strict rate limits and safe retry controls on FastAPI",
  },
  {
    tag: "CI/CD",
    title: "contents: read CI",
    detail: "Least-privilege GitHub Actions & OpenAPI schema sync",
  },
  {
    tag: "CLOUD STACK",
    title: "AWS SAM · PostGIS",
    detail: "Lambda packaging checks, S3, IAM & Docker services",
  },
  {
    tag: "TESTBED",
    title: "mac80211_hwsim",
    detail: "Isolated virtual wireless attack validation on Kali Linux",
  },
  {
    tag: "CREDENTIALS",
    title: "IBM ×3 · Vanderbilt",
    detail: "4 verified Coursera certifications in AI & Data Science",
  },
];

function TileCard({ tile }: { tile: MarqueeTile }) {
  return (
    <div className="w-[290px] shrink-0 rounded-2xl border border-white/[0.08] bg-[#0D0D12] p-5 transition-colors hover:border-[#10B981]/35 sm:w-[340px]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#10B981]">
          {tile.tag}
        </span>
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#10B981]/80"
        />
      </div>
      <p className="mt-3 text-base font-semibold tracking-tight text-[#EDEDEF]">
        {tile.title}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[#8A8F98]">
        {tile.detail}
      </p>
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    if (!section || !r1 || !r2) return;

    if (prefersReducedMotion) {
      r1.style.transform = "translate3d(0px, 0, 0)";
      r2.style.transform = "translate3d(0px, 0, 0)";
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.25;
      const shift = offset - 240;
      r1.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
      r2.style.transform = `translate3d(${(-shift).toFixed(1)}px, 0, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const tripledRow1 = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
  const tripledRow2 = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

  return (
    <section
      ref={sectionRef}
      aria-label="Verified security and AI highlights marquee"
      className="relative overflow-x-clip border-y border-white/[0.06] bg-[#050507] py-14 sm:py-20"
    >
      {/* Side edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#050507] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#050507] to-transparent sm:w-28"
      />

      <div className="flex flex-col gap-3">
        <div
          ref={row1Ref}
          className="flex w-max -ml-[420px] gap-3"
          style={{ willChange: "transform" }}
        >
          {tripledRow1.map((tile, idx) => (
            <TileCard key={`r1-${idx}-${tile.tag}`} tile={tile} />
          ))}
        </div>

        <div
          ref={row2Ref}
          className="flex w-max -ml-[420px] gap-3"
          style={{ willChange: "transform" }}
        >
          {tripledRow2.map((tile, idx) => (
            <TileCard key={`r2-${idx}-${tile.tag}`} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MarqueeSection;
