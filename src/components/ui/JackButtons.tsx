"use client";

import React from "react";
import { cn } from "@/lib/utils";

const CONTACT_GRADIENT_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
  boxShadow:
    "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset",
  outline: "2px solid #FFFFFF",
  outlineOffset: "-3px",
};

export interface ContactButtonProps {
  label?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  children?: React.ReactNode;
}

export function ContactButton({
  label = "Contact Me",
  href,
  target,
  rel,
  onClick,
  className,
  children,
}: ContactButtonProps) {
  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base",
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={classes}
        style={CONTACT_GRADIENT_STYLE}
      >
        {children ?? label}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={classes}
      style={CONTACT_GRADIENT_STYLE}
    >
      {children ?? label}
    </button>
  );
}

export interface LiveProjectButtonProps {
  label?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  children?: React.ReactNode;
  ariaLabel?: string;
}

export function LiveProjectButton({
  label = "Live Project",
  href,
  target,
  rel,
  onClick,
  className,
  children,
  ariaLabel,
}: LiveProjectButtonProps) {
  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-8 sm:py-3 sm:text-sm",
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        className={classes}
      >
        {children ?? label}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={classes}
    >
      {children ?? label}
    </button>
  );
}
