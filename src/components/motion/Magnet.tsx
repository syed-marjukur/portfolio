"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  disabled?: boolean;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
  innerClassName?: string;
}

export function Magnet({
  children,
  padding = 150,
  strength = 3,
  disabled = false,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className,
  innerClassName,
}: MagnetProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const coarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    if (disabled || prefersReducedMotion || coarsePointer) {
      inner.style.transform = "translate3d(0px, 0px, 0px)";
      inner.style.transition = inactiveTransition;
      return;
    }

    let isActive = false;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = outer.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = Math.abs(centerX - event.clientX);
      const distY = Math.abs(centerY - event.clientY);

      if (
        distX < rect.width / 2 + padding &&
        distY < rect.height / 2 + padding
      ) {
        const offsetX = (event.clientX - centerX) / strength;
        const offsetY = (event.clientY - centerY) / strength;
        if (!isActive) {
          isActive = true;
          inner.style.transition = activeTransition;
        }
        inner.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0px)`;
      } else if (isActive) {
        isActive = false;
        inner.style.transition = inactiveTransition;
        inner.style.transform = "translate3d(0px, 0px, 0px)";
      }
    };

    const handleMouseLeave = () => {
      if (isActive) {
        isActive = false;
        inner.style.transition = inactiveTransition;
        inner.style.transform = "translate3d(0px, 0px, 0px)";
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [
    padding,
    strength,
    disabled,
    prefersReducedMotion,
    activeTransition,
    inactiveTransition,
  ]);

  return (
    <div ref={outerRef} className={className}>
      <div
        ref={innerRef}
        className={innerClassName}
        style={{
          willChange: "transform",
          transform: "translate3d(0px, 0px, 0px)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default Magnet;
