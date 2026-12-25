"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MarqueeTile {
  tag: string;
  metric: string;
  title: string;
  detail: string;
}

type RowIndex = 0 | 1;

interface RowDragState {
  pointerId: number;
  pointerType: string;
  startX: number;
  startY: number;
  startManual: number;
  lockedAxis: "none" | "x" | "y";
}

const GAP_PX = 12; // matches gap-3
const STEP_PX = 380;

const ROW_ONE: MarqueeTile[] = [
  {
    tag: "SWENA · AUTH",
    metric: "RS256",
    title: "Fail-Closed JWT / JWKS",
    detail: "Rejects unsigned tokens & placeholder secrets",
  },
  {
    tag: "VERIFICATION",
    metric: "60+",
    title: "Pytest & 4 Playwright E2E",
    detail: "Automated backend & security test suites",
  },
  {
    tag: "LOCAL RAG",
    metric: "90%+",
    title: "Retrieval Relevance",
    detail: "Offline LangChain + Llama 2 + FAISS",
  },
  {
    tag: "PRIVACY",
    metric: "0 API",
    title: "External Leakage",
    detail: "Air-gapped document ingestion & inference",
  },
  {
    tag: "WIRELESS · C",
    metric: "OWE",
    title: "owe_tofu Rogue AP Patch",
    detail: "wpa_supplicant & hostapd on Kali Linux",
  },
  {
    tag: "BIOMETRICS",
    metric: "99.38%",
    title: "Local Face Verification",
    detail: "128-D encodings at <200ms CPU latency",
  },
  {
    tag: "CRYPTOGRAPHY",
    metric: "600K",
    title: "AES-256-GCM + PBKDF2",
    detail: "Salt/nonce uniqueness & AAD integrity docs",
  },
];

const ROW_TWO: MarqueeTile[] = [
  {
    tag: "AI RESEARCH",
    metric: "~60%",
    title: "Position Bias Audited",
    detail: "LLM-as-a-Judge & REER benchmark fragility",
  },
  {
    tag: "SANITIZATION",
    metric: "CRLF",
    title: "PII Log Redaction",
    detail: "Blocks injection spoofing & field leaks",
  },
  {
    tag: "RESILIENCE",
    metric: "429",
    title: "Rate Limits & Idempotency",
    detail: "Hardened FastAPI endpoints under abuse",
  },
  {
    tag: "CI/CD",
    metric: "R/O",
    title: "contents: read Pipeline",
    detail: "OpenAPI-to-TS sync & Lambda limits",
  },
  {
    tag: "CLOUD",
    metric: "AWS",
    title: "SAM · Lambda · PostGIS",
    detail: "Dockerized APIs & serverless workflows",
  },
  {
    tag: "TESTBED",
    metric: "802.11",
    title: "mac80211_hwsim",
    detail: "Isolated virtual wireless attack validation",
  },
  {
    tag: "CERTIFIED",
    metric: "4×",
    title: "IBM ×3 · Vanderbilt",
    detail: "Verified Coursera AI & Data Science creds",
  },
];

function wrapOffset(raw: number, period: number): number {
  if (period <= 0) return raw;
  return (((raw % period) + period) % period) - period;
}

function TileCard({ tile }: { tile: MarqueeTile }) {
  return (
    <div className="flex h-[200px] w-[320px] shrink-0 flex-col justify-between rounded-2xl border-2 border-[#D7E2EA]/20 bg-[#121419] p-6 transition-colors duration-200 hover:border-[#D7E2EA]/55 sm:h-[245px] sm:w-[400px] sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#8E99A6]">
          {tile.tag}
        </span>
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[#BBCCD7]/60"
        />
      </div>

      <div>
        <p className="hero-heading font-black uppercase leading-none tracking-tight text-5xl sm:text-6xl">
          {tile.metric}
        </p>
        <p className="mt-3 text-base font-semibold uppercase tracking-wide text-[#D7E2EA] sm:text-lg">
          {tile.title}
        </p>
        <p className="mt-1 text-xs font-light leading-relaxed text-[#8E99A6] sm:text-sm">
          {tile.detail}
        </p>
      </div>
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewport1Ref = useRef<HTMLDivElement>(null);
  const viewport2Ref = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const reducedMotionRef = useRef<boolean>(Boolean(prefersReducedMotion));

  const [announcement, setAnnouncement] = useState("");
  const [draggingRow, setDraggingRow] = useState<RowIndex | null>(null);

  // Per-row seamless animation state (refs prevent React re-renders during scroll/drag)
  const singleWidthRef = useRef<[number, number]>([0, 0]);
  const scrollShiftRef = useRef<number>(0);
  const manualTargetRef = useRef<[number, number]>([0, 0]);
  const manualCurrentRef = useRef<[number, number]>([0, 0]);
  const rafIdRef = useRef<number | null>(null);
  const dragRef = useRef<Record<RowIndex, RowDragState | null>>({
    0: null,
    1: null,
  });

  useEffect(() => {
    reducedMotionRef.current = Boolean(prefersReducedMotion);
  }, [prefersReducedMotion]);

  const applyTransforms = useCallback(() => {
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    const [w1, w2] = singleWidthRef.current;
    const scrollShift = reducedMotionRef.current ? 0 : scrollShiftRef.current;

    if (r1) {
      const raw1 = scrollShift + manualCurrentRef.current[0];
      const tx1 = wrapOffset(raw1, w1);
      r1.style.transform = `translate3d(${tx1.toFixed(1)}px, 0, 0)`;
    }
    if (r2) {
      const raw2 = -scrollShift + manualCurrentRef.current[1];
      const tx2 = wrapOffset(raw2, w2);
      r2.style.transform = `translate3d(${tx2.toFixed(1)}px, 0, 0)`;
    }
  }, []);

  const scheduleAnimation = useCallback(() => {
    if (rafIdRef.current !== null) return;

    const tick = () => {
      rafIdRef.current = null;
      let needsAnotherFrame = false;

      for (const idx of [0, 1] as const) {
        const target = manualTargetRef.current[idx];
        const current = manualCurrentRef.current[idx];
        const diff = target - current;

        if (reducedMotionRef.current || Math.abs(diff) <= 0.25) {
          manualCurrentRef.current[idx] = target;
        } else {
          manualCurrentRef.current[idx] = current + diff * 0.16;
          needsAnotherFrame = true;
        }
      }

      applyTransforms();

      if (needsAnotherFrame) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, [applyTransforms]);

  const measureRows = useCallback(() => {
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    // Period of 7 items inside a tripled 21-item flex track with gap-3 (12px)
    if (r1 && r1.scrollWidth > 0) {
      singleWidthRef.current[0] = (r1.scrollWidth + GAP_PX) / 3;
    }
    if (r2 && r2.scrollWidth > 0) {
      singleWidthRef.current[1] = (r2.scrollWidth + GAP_PX) / 3;
    }
    applyTransforms();
  }, [applyTransforms]);

  const nudgeRow = useCallback(
    (row: RowIndex, delta: number, message?: string) => {
      manualTargetRef.current[row] += delta;
      if (reducedMotionRef.current) {
        manualCurrentRef.current[row] = manualTargetRef.current[row];
        applyTransforms();
      } else {
        scheduleAnimation();
      }
      if (message) setAnnouncement(message);
    },
    [applyTransforms, scheduleAnimation],
  );

  const nudgeBothRows = useCallback(
    (direction: "left" | "right") => {
      const delta = direction === "left" ? STEP_PX : -STEP_PX;
      manualTargetRef.current[0] += delta;
      manualTargetRef.current[1] += delta;

      if (reducedMotionRef.current) {
        manualCurrentRef.current[0] = manualTargetRef.current[0];
        manualCurrentRef.current[1] = manualTargetRef.current[1];
        applyTransforms();
      } else {
        scheduleAnimation();
      }

      setAnnouncement(
        direction === "left"
          ? "Scrolled highlights left."
          : "Scrolled highlights right.",
      );
    },
    [applyTransforms, scheduleAnimation],
  );

  // Measure seamless repeat width + observe resize changes
  useEffect(() => {
    measureRows();
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measureRows, { passive: true });
      return () => window.removeEventListener("resize", measureRows);
    }

    const observer = new ResizeObserver(measureRows);
    if (r1) observer.observe(r1);
    if (r2) observer.observe(r2);

    return () => observer.disconnect();
  }, [measureRows]);

  // Opposite-direction vertical-scroll sideways parallax (disabled for reduced motion)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateScrollShift = () => {
      if (reducedMotionRef.current) {
        scrollShiftRef.current = 0;
        applyTransforms();
        return;
      }
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      scrollShiftRef.current = offset - 200;
      applyTransforms();
    };

    let scrollRaf: number | null = null;
    const onScroll = () => {
      if (scrollRaf === null) {
        scrollRaf = window.requestAnimationFrame(() => {
          scrollRaf = null;
          updateScrollShift();
        });
      }
    };

    updateScrollShift();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (scrollRaf !== null) window.cancelAnimationFrame(scrollRaf);
    };
  }, [prefersReducedMotion, applyTransforms]);

  // Non-passive horizontal wheel / Shift+wheel handlers per row
  useEffect(() => {
    const attachWheel = (el: HTMLDivElement | null, row: RowIndex) => {
      if (!el) return () => {};

      const onWheel = (e: WheelEvent) => {
        const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        const isShiftVertical = e.shiftKey && e.deltaY !== 0;
        if (!isHorizontal && !isShiftVertical) return;

        e.preventDefault();
        const rawDelta = isHorizontal ? e.deltaX : e.deltaY;
        nudgeRow(row, -rawDelta);
      };

      el.addEventListener("wheel", onWheel, { passive: false });
      return () => el.removeEventListener("wheel", onWheel);
    };

    const detach1 = attachWheel(viewport1Ref.current, 0);
    const detach2 = attachWheel(viewport2Ref.current, 1);

    return () => {
      detach1();
      detach2();
    };
  }, [nudgeRow]);

  // Clean up any pending rAF on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const handlePointerDown = (
    row: RowIndex,
    e: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    dragRef.current[row] = {
      pointerId: e.pointerId,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
      startManual: manualTargetRef.current[row],
      lockedAxis: e.pointerType === "mouse" ? "x" : "none",
    };

    if (e.pointerType === "mouse") {
      e.currentTarget.setPointerCapture(e.pointerId);
      setDraggingRow(row);
    }
  };

  const handlePointerMove = (
    row: RowIndex,
    e: ReactPointerEvent<HTMLDivElement>,
  ) => {
    const state = dragRef.current[row];
    if (!state || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (state.lockedAxis === "none") {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        state.lockedAxis = "x";
        setDraggingRow(row);
      } else {
        state.lockedAxis = "y";
        dragRef.current[row] = null;
        return;
      }
    }

    if (state.lockedAxis === "x") {
      const next = state.startManual + dx;
      manualTargetRef.current[row] = next;
      manualCurrentRef.current[row] = next;
      applyTransforms();
    }
  };

  const endDrag = (row: RowIndex, e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragRef.current[row];
    if (!state || state.pointerId !== e.pointerId) return;

    if (
      state.pointerType === "mouse" &&
      e.currentTarget.hasPointerCapture(e.pointerId)
    ) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current[row] = null;
    setDraggingRow((prev) => (prev === row ? null : prev));
  };

  const handleRowKeyDown = (
    row: RowIndex,
    e: ReactKeyboardEvent<HTMLDivElement>,
  ) => {
    const rowLabel = row === 0 ? "row 1" : "row 2";

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      nudgeRow(row, STEP_PX, `Scrolled highlights ${rowLabel} left.`);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nudgeRow(row, -STEP_PX, `Scrolled highlights ${rowLabel} right.`);
    } else if (e.key === "Home") {
      e.preventDefault();
      manualTargetRef.current[row] = 0;
      if (reducedMotionRef.current) {
        manualCurrentRef.current[row] = 0;
        applyTransforms();
      } else {
        scheduleAnimation();
      }
      setAnnouncement(`Reset highlights ${rowLabel} to start.`);
    } else if (e.key === "End") {
      e.preventDefault();
      const viewport =
        row === 0 ? viewport1Ref.current : viewport2Ref.current;
      const period = singleWidthRef.current[row];
      const viewportWidth = viewport?.clientWidth ?? 0;
      const endTarget = -Math.max(0, period - viewportWidth);
      manualTargetRef.current[row] = endTarget;
      if (reducedMotionRef.current) {
        manualCurrentRef.current[row] = endTarget;
        applyTransforms();
      } else {
        scheduleAnimation();
      }
      setAnnouncement(`Scrolled highlights ${rowLabel} to end.`);
    }
  };

  const tripledRow1 = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
  const tripledRow2 = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

  return (
    <section
      ref={sectionRef}
      aria-label="Verified security and AI highlights marquee"
      className="relative overflow-x-clip bg-[#0C0C0C] pt-20 pb-10 sm:pt-28 md:pt-36"
    >
      {/* Accessible header & Prev/Next controls */}
      <div className="mx-auto mb-5 flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-6 md:px-10">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#8E99A6]">
          HIGHLIGHTS &middot; DRAG, SWIPE, OR USE &larr; &rarr; KEYS
        </p>

        <span role="status" aria-live="polite" className="sr-only">
          {announcement}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => nudgeBothRows("left")}
            aria-label="Scroll highlights left"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#D7E2EA]/35 text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => nudgeBothRows("right")}
            aria-label="Scroll highlights right"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#D7E2EA]/35 text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Rows container with side edge fade masks */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0C0C0C] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0C0C0C] to-transparent sm:w-28"
        />

        <div className="flex flex-col gap-3">
          {/* Row 1 */}
          <div
            ref={viewport1Ref}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Engineering highlights row 1 — press Left or Right arrow keys to scroll"
            onPointerDown={(e) => handlePointerDown(0, e)}
            onPointerMove={(e) => handlePointerMove(0, e)}
            onPointerUp={(e) => endDrag(0, e)}
            onPointerCancel={(e) => endDrag(0, e)}
            onKeyDown={(e) => handleRowKeyDown(0, e)}
            className={`touch-pan-y select-none overflow-x-clip rounded-2xl py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] ${
              draggingRow === 0 ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div
              ref={row1Ref}
              className="flex w-max gap-3"
              style={{ willChange: "transform" }}
            >
              {tripledRow1.map((tile, idx) => (
                <TileCard key={`r1-${idx}-${tile.tag}`} tile={tile} />
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div
            ref={viewport2Ref}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Engineering highlights row 2 — press Left or Right arrow keys to scroll"
            onPointerDown={(e) => handlePointerDown(1, e)}
            onPointerMove={(e) => handlePointerMove(1, e)}
            onPointerUp={(e) => endDrag(1, e)}
            onPointerCancel={(e) => endDrag(1, e)}
            onKeyDown={(e) => handleRowKeyDown(1, e)}
            className={`touch-pan-y select-none overflow-x-clip rounded-2xl py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] ${
              draggingRow === 1 ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div
              ref={row2Ref}
              className="flex w-max gap-3"
              style={{ willChange: "transform" }}
            >
              {tripledRow2.map((tile, idx) => (
                <TileCard key={`r2-${idx}-${tile.tag}`} tile={tile} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MarqueeSection;
