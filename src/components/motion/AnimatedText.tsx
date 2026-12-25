"use client";

import React, { useMemo, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span aria-hidden="true" className="opacity-20">
        {char}
      </span>
      <motion.span
        aria-hidden="true"
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

export interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const wordEntries = useMemo(() => {
    const words = text.split(" ");
    const totalChars = Math.max(text.length, 1);
    const entries: {
      word: string;
      key: string;
      chars: { char: string; key: string; range: [number, number] }[];
    }[] = [];
    let cursor = 0;

    for (let wordIdx = 0; wordIdx < words.length; wordIdx++) {
      const word = words[wordIdx];
      const letters = Array.from(word);
      const chars: { char: string; key: string; range: [number, number] }[] = [];
      for (let charIdx = 0; charIdx < letters.length; charIdx++) {
        const start = cursor / totalChars;
        cursor += 1;
        const end = cursor / totalChars;
        chars.push({
          char: letters[charIdx],
          key: `${wordIdx}-${charIdx}`,
          range: [start, end],
        });
      }
      cursor += 1;
      entries.push({ word, key: `word-${wordIdx}`, chars });
    }

    return entries;
  }, [text]);

  if (prefersReducedMotion) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      {wordEntries.map((entry, wordIdx) => (
        <React.Fragment key={entry.key}>
          <span className="inline-block whitespace-nowrap" aria-hidden="true">
            {entry.chars.map((c) => (
              <AnimatedChar
                key={c.key}
                char={c.char}
                progress={scrollYProgress}
                range={c.range}
              />
            ))}
          </span>
          {wordIdx < wordEntries.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </p>
  );
}

export default AnimatedText;
