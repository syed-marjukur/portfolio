"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Film, X } from "lucide-react";

interface ReelModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReelModal({ open, onClose }: ReelModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastActiveRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    lastActiveRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lastActiveRef.current?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Syed Marjukur Rohman 35-second 3D portfolio reel"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[#10B981]/30 bg-[#0A0A0C] shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_48px_rgba(16,185,129,0.12)]"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]">
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="truncate font-mono text-[11px] tracking-[0.14em] text-[#D4D7DD] uppercase sm:text-xs">
                  3D Showreel · OpenTV Sculta + HyperFrames · 35s
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close showreel modal"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-[#A7ACB5] transition-colors hover:border-[#10B981]/45 hover:bg-white/[0.06] hover:text-[#EDEDEF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Video container */}
            <div className="p-2.5 sm:p-3.5">
              <video
                src="/videos/portfolio-reel.mp4"
                poster="/videos/portfolio-reel-poster.png"
                controls
                autoPlay
                playsInline
                preload="none"
                className="aspect-video w-full rounded-xl bg-[#050507] object-contain"
              >
                Your browser does not support embedded video playback.
              </video>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default ReelModal;
