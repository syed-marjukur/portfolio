"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

type MotionElementTag = "div" | "section" | "article" | "header" | "p";

const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  p: motion.p,
} as const;

export interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: MotionElementTag;
}

const FADE_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = "div",
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = MOTION_TAGS[as];

  if (prefersReducedMotion) {
    return (
      <Component
        initial={false}
        animate={{ opacity: 1, x: 0, y: 0 }}
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: FADE_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
}

export default FadeIn;
