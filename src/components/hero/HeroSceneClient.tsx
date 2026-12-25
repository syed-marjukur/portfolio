"use client";

import React, { useCallback, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const DESKTOP_QUERY = "(min-width: 768px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMedia(query: string, callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

let cachedWebGLSupported: boolean | null = null;
function getWebGLSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupported !== null) return cachedWebGLSupported;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { powerPreference: "default" }) ||
      canvas.getContext("webgl", { powerPreference: "default" });
    cachedWebGLSupported = Boolean(gl);
    if (gl && "getExtension" in gl) {
      const loseExt = gl.getExtension("WEBGL_lose_context");
      loseExt?.loseContext();
    }
  } catch {
    cachedWebGLSupported = false;
  }
  return cachedWebGLSupported;
}

const subscribeNoop = () => () => {};
const getServerFalse = () => false;

function ObsidianVaultFallback() {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <div
      className="relative flex h-full w-full items-center justify-center select-none"
      aria-label="Stylized obsidian glass security vault illustration"
      role="img"
    >
      {/* Ambient emerald + slate glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(16, 185, 129, 0.2), rgba(129, 140, 248, 0.08) 46%, transparent 72%)",
        }}
      />

      <svg
        viewBox="0 0 420 420"
        className="relative z-10 h-full max-h-[420px] w-full max-w-[420px] drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="vaultCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.95" />
            <stop offset="32%" stopColor="#10B981" stopOpacity="0.38" />
            <stop offset="72%" stopColor="#064E3B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#050507" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="obsidianFacetA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A2D36" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#14151A" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#090A0D" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="obsidianFacetB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1F242A" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#111317" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#06281F" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="emeraldRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#10B981" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.38" />
          </linearGradient>
        </defs>

        {/* Core ambient aura */}
        <circle cx="210" cy="210" r="145" fill="url(#vaultCoreGlow)" />

        {/* Concentric precision gimbal rings */}
        <circle
          cx="210"
          cy="210"
          r="176"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <circle
          cx="210"
          cy="210"
          r="156"
          stroke="rgba(16,185,129,0.28)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="84"
          transform="rotate(-24 210 210)"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="148"
          ry="68"
          transform="rotate(32 210 210)"
          stroke="rgba(16,185,129,0.34)"
          strokeWidth="1"
        />

        {/* Precision radial tick marks */}
        <g strokeLinecap="round">
          {ticks.map((deg) => {
            const isMajor = deg % 60 === 0;
            const r1 = isMajor ? 168 : 172;
            const r2 = 180;
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={210 + Math.cos(rad) * r1}
                y1={210 + Math.sin(rad) * r1}
                x2={210 + Math.cos(rad) * r2}
                y2={210 + Math.sin(rad) * r2}
                stroke={
                  isMajor ? "rgba(16,185,129,0.85)" : "rgba(255,255,255,0.22)"
                }
                strokeWidth={isMajor ? 1.8 : 1}
              />
            );
          })}
        </g>

        {/* Faceted obsidian glass shell */}
        <g>
          <polygon
            points="210,84 306,144 210,210"
            fill="url(#obsidianFacetA)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
          />
          <polygon
            points="210,84 114,144 210,210"
            fill="url(#obsidianFacetB)"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
          />
          <polygon
            points="306,144 306,276 210,210"
            fill="url(#obsidianFacetB)"
            stroke="rgba(16,185,129,0.28)"
            strokeWidth="1"
          />
          <polygon
            points="114,144 114,276 210,210"
            fill="url(#obsidianFacetA)"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
          />
          <polygon
            points="210,336 306,276 210,210"
            fill="url(#obsidianFacetA)"
            stroke="rgba(16,185,129,0.34)"
            strokeWidth="1"
          />
          <polygon
            points="210,336 114,276 210,210"
            fill="url(#obsidianFacetB)"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          {/* Outer rim highlight */}
          <polygon
            points="210,84 306,144 306,276 210,336 114,276 114,144"
            stroke="url(#emeraldRim)"
            strokeWidth="1.4"
          />
        </g>

        {/* Inner cryptographic core diamond */}
        <polygon
          points="210,164 252,210 210,256 168,210"
          fill="#0B1613"
          stroke="#10B981"
          strokeWidth="1.4"
        />
        <polygon
          points="210,186 232,210 210,234 188,210"
          fill="#10B981"
          fillOpacity="0.28"
          stroke="#34D399"
          strokeWidth="1.2"
        />
        <circle cx="210" cy="210" r="6" fill="#34D399" />
      </svg>
    </div>
  );
}

const VaultCanvas = dynamic(() => import("./VaultCanvas"), {
  ssr: false,
  loading: () => <ObsidianVaultFallback />,
});

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function HeroSceneClient() {
  const [contextLost, setContextLost] = useState(false);

  const isDesktop = useSyncExternalStore(
    useCallback((cb: () => void) => subscribeMedia(DESKTOP_QUERY, cb), []),
    getDesktopSnapshot,
    getServerFalse
  );

  const prefersReducedMotion = useSyncExternalStore(
    useCallback(
      (cb: () => void) => subscribeMedia(REDUCED_MOTION_QUERY, cb),
      []
    ),
    getReducedMotionSnapshot,
    getServerFalse
  );

  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    getServerFalse
  );

  const handleContextLost = useCallback(() => {
    setContextLost(true);
  }, []);

  const shouldRenderCanvas =
    isDesktop && !prefersReducedMotion && webglSupported && !contextLost;

  if (!shouldRenderCanvas) {
    return <ObsidianVaultFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<ObsidianVaultFallback />}>
      <VaultCanvas onContextLost={handleContextLost} />
    </CanvasErrorBoundary>
  );
}

export default HeroSceneClient;
