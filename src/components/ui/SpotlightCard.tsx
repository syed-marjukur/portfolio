"use client";

import React, { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

export interface SpotlightCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(16, 185, 129, 0.14)",
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  style,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const node = cardRef.current;
      if (node) {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        node.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      }
      onPointerMove?.(e);
    },
    [onPointerMove]
  );

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const node = cardRef.current;
      if (node) {
        node.style.setProperty("--spotlight-opacity", "1");
      }
      onPointerEnter?.(e);
    },
    [onPointerEnter]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const node = cardRef.current;
      if (node) {
        node.style.setProperty("--spotlight-opacity", "0");
      }
      onPointerLeave?.(e);
    },
    [onPointerLeave]
  );

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--spotlight-color": spotlightColor,
          "--mouse-x": "50%",
          "--mouse-y": "50%",
          "--spotlight-opacity": "0",
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "spotlight-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121216] transition-colors duration-300 hover:border-white/[0.14]",
        className
      )}
      {...props}
    >
      {/* Subtle radial surface glow */}
      <div
        aria-hidden="true"
        className="spotlight-surface pointer-events-none absolute inset-0 z-0 rounded-[inherit] transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: "var(--spotlight-opacity, 0)",
          background:
            "radial-gradient(420px circle at var(--mouse-x) var(--mouse-y), var(--spotlight-color), transparent 72%)",
        }}
      />

      {/* Crisp 1px illuminated border spotlight */}
      <div
        aria-hidden="true"
        className="spotlight-border pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-px transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: "var(--spotlight-opacity, 0)",
          background:
            "radial-gradient(280px circle at var(--mouse-x) var(--mouse-y), rgba(16, 185, 129, 0.55), rgba(255, 255, 255, 0.22) 38%, transparent 72%)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default SpotlightCard;
