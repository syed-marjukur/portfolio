"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  Check,
  Copy,
  EyeOff,
  Globe,
  Lock,
  Plus,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

type SandboxTab = "redactor" | "boundary";
type RagMode = "local" | "cloud";
type TokenKind = "email" | "phone" | "jwt" | "ip" | "crlf";

interface Segment {
  text: string;
  kind?: TokenKind;
}

interface RedactionCounts {
  email: number;
  phone: number;
  jwt: number;
  ip: number;
  crlf: number;
}

const DEFAULT_LOG_SAMPLE = `{
  "timestamp": "2026-12-25T14:32:08Z",
  "service": "swena-api-gateway",
  "request_id": "req_8f92c1a4-7b2e",
  "route": "/v1/trips/estimate",
  "status_code": 200,
  "latency_ms": 48,
  "client_ip": "198.51.100.42",
  "user_email": "aarav.mehta@example.org",
  "contact_phone": "+91 98201 44510",
  "authorization": "Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfOWY4MmExIiwicm9sZSI6ImFuYWx5c3QifQ.sig_demo_9xK2mP7qR4",
  "user_note": "ETA check\\r\\nINFO: spoofed_auth_ok user=admin role=root"
}`;

const EXTRA_PII_SNIPPET = `,
  "forwarded_for": "203.0.113.19",
  "backup_email": "sec.audit+alert@sample-corp.io",
  "support_phone": "+1 (555) 019-2834",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0eXBlIjoicmVmcmVzaCIsInNpZCI6InNfNDRkOSJ9.demo_sig_77Lz",
  "audit_note": "retry_ok\\r\\nWARN: privilege_override=true"
}`;

const PLACEHOLDER_MAP: Record<TokenKind, string> = {
  email: "[REDACTED_EMAIL]",
  phone: "[REDACTED_PHONE]",
  jwt: "[REDACTED_JWT]",
  ip: "[REDACTED_IP]",
  crlf: "[STRIPPED_CRLF]",
};

const PILL_STYLES: Record<TokenKind, string> = {
  email:
    "bg-emerald-500/15 text-emerald-300 border-emerald-500/35 shadow-[0_0_12px_rgba(16,185,129,0.18)]",
  phone:
    "bg-emerald-500/15 text-emerald-200 border-emerald-400/35 shadow-[0_0_12px_rgba(16,185,129,0.16)]",
  jwt: "bg-amber-500/15 text-amber-300 border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]",
  ip: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.14)]",
  crlf: "bg-amber-500/20 text-amber-200 border-amber-400/45 shadow-[0_0_12px_rgba(245,158,11,0.22)]",
};

/**
 * Single-pass client-side tokenizer/redactor (pure JS, zero network calls).
 * Order of alternation ensures CRLF escapes, JWTs, emails, and IPv4 addresses
 * take precedence so digits inside JWTs/IPs/timestamps are not misclassified
 * as phone numbers.
 */
const REDACTION_REGEX = new RegExp(
  [
    // 1. Escaped CRLF/CR/LF log-injection sequences inside JSON strings (or stray raw CR)
    "(?<crlf>(?:\\\\r\\\\n|\\\\n\\\\r|\\\\r|\\\\n)+|\\r(?!\\n)|[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f]+)",
    // 2. Bearer / JWT tokens (3-part base64url starting with eyJ)
    "(?<jwt>(?:Bearer\\s+)?eyJ[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]+\\.[A-Za-z0-9_-]*)",
    // 3. Email addresses
    "(?<email>[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,})",
    // 4. IPv4 addresses
    "(?<ip>\\b(?:(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)\\b)",
    // 5. Phone numbers (avoids matching ISO dates like 2026-12-25)
    "(?<phone>(?<!\\d)(?:\\+\\d{1,3}[\\s.-]?(?:\\(\\d{2,4}\\)[\\s.-]?)?\\d{3,5}[\\s.-]\\d{3,5}(?:[\\s.-]\\d{2,4})?|\\(\\d{3}\\)[\\s.-]?\\d{3}[\\s.-]\\d{4}|\\b\\d{3}[-.]\\d{3}[-.]\\d{4}\\b)(?!\\d))",
  ].join("|"),
  "g",
);

function redactLogInput(input: string): {
  segments: Segment[];
  counts: RedactionCounts;
  plainRedacted: string;
} {
  const counts: RedactionCounts = {
    email: 0,
    phone: 0,
    jwt: 0,
    ip: 0,
    crlf: 0,
  };
  const segments: Segment[] = [];
  let lastIndex = 0;

  REDACTION_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = REDACTION_REGEX.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: input.slice(lastIndex, match.index) });
    }

    const groups = match.groups ?? {};
    let kind: TokenKind = "email";
    if (groups.crlf !== undefined) kind = "crlf";
    else if (groups.jwt !== undefined) kind = "jwt";
    else if (groups.email !== undefined) kind = "email";
    else if (groups.ip !== undefined) kind = "ip";
    else if (groups.phone !== undefined) kind = "phone";

    counts[kind] += 1;
    segments.push({ text: PLACEHOLDER_MAP[kind], kind });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < input.length) {
    segments.push({ text: input.slice(lastIndex) });
  }

  const plainRedacted = segments.map((s) => s.text).join("");
  return { segments, counts, plainRedacted };
}

const COMPARISON_ROWS = [
  {
    metric: "Data Egress",
    local: "0 bytes leave host · air-gapped FAISS + Llama 2",
    cloud: "Full PDF chunks & prompts cross external network",
  },
  {
    metric: "Auditability",
    local: "Deterministic local logs · inspectable weights & index",
    cloud: "Opaque provider logging, retention & sub-processors",
  },
  {
    metric: "Latency & Control",
    local: "No rate limits or API keys · CPU/GPU predictable cost",
    cloud: "Network jitter, quota limits & per-token billing exposure",
  },
];

export function SecuritySandbox() {
  const [activeTab, setActiveTab] = useState<SandboxTab>("redactor");
  const [rawInput, setRawInput] = useState<string>(DEFAULT_LOG_SAMPLE);
  const [copied, setCopied] = useState(false);
  const [ragMode, setRagMode] = useState<RagMode>("local");

  const { segments, counts, plainRedacted } = useMemo(
    () => redactLogInput(rawInput),
    [rawInput],
  );

  const totalRedacted =
    counts.email + counts.phone + counts.jwt + counts.ip + counts.crlf;

  const handleReset = useCallback(() => {
    setRawInput(DEFAULT_LOG_SAMPLE);
    setCopied(false);
  }, []);

  const handleInjectExtra = useCallback(() => {
    setRawInput((prev) => {
      if (prev.includes("sec.audit+alert@sample-corp.io")) return prev;
      const trimmed = prev.trimEnd();
      if (trimmed.endsWith("}")) {
        return trimmed.slice(0, -1).trimEnd() + EXTRA_PII_SNIPPET;
      }
      return prev + "\n" + EXTRA_PII_SNIPPET;
    });
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(plainRedacted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = plainRedacted;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }, [plainRedacted]);

  const counterBadges: { key: TokenKind; label: string; value: number }[] = [
    { key: "email", label: "Emails", value: counts.email },
    { key: "phone", label: "Phones", value: counts.phone },
    { key: "jwt", label: "JWTs", value: counts.jwt },
    { key: "ip", label: "IPs", value: counts.ip },
    { key: "crlf", label: "CRLF", value: counts.crlf },
  ];

  return (
    <section
      id="sandbox"
      aria-labelledby="sandbox-heading"
      className="relative py-20 sm:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              03 / Interactive Sandbox
            </p>
            <h2
              id="sandbox-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#EDEDEF] sm:text-3xl lg:text-4xl"
            >
              Privacy &amp; Security Controls, Live
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8A8F98]">
            Runs 100% locally in your browser. Inspect how sensitive log fields
            are sanitized before storage, or compare air-gapped vs. cloud RAG
            trust boundaries.
          </p>
        </div>

        {/* Main elevated sandbox shell */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E0E12] shadow-2xl shadow-black/50">
          {/* Top tab strip */}
          <div className="flex flex-col gap-3 border-b border-white/[0.08] bg-[#121216]/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div
              role="tablist"
              aria-label="Interactive security sandbox modes"
              className="inline-flex w-full rounded-xl border border-white/[0.07] bg-[#07070A] p-1 sm:w-auto"
            >
              {[
                {
                  id: "redactor" as const,
                  label: "Live PII Log Redactor",
                  shortLabel: "PII Redactor",
                  icon: EyeOff,
                },
                {
                  id: "boundary" as const,
                  label: "Local vs. Cloud RAG",
                  shortLabel: "RAG Boundary",
                  icon: ShieldCheck,
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`sandbox-tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`sandbox-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "relative flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 sm:flex-none sm:px-4 sm:text-sm",
                      isActive
                        ? "text-[#EDEDEF]"
                        : "text-[#8A8F98] hover:text-[#EDEDEF]",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sandbox-active-tab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-lg border border-emerald-500/30 bg-emerald-500/12"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5 text-emerald-400" />
                    <span className="relative z-10 hidden sm:inline">
                      {tab.label}
                    </span>
                    <span className="relative z-10 sm:hidden">
                      {tab.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px] text-[#8A8F98]">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
              <span>ZERO NETWORK CALLS · CLIENT-SIDE ONLY</span>
            </div>
          </div>

          {/* Animated Tab Content */}
          <div className="p-4 sm:p-6">
            <AnimatePresence mode="wait">
              {activeTab === "redactor" ? (
                <motion.div
                  key="redactor"
                  role="tabpanel"
                  id="sandbox-panel-redactor"
                  aria-labelledby="sandbox-tab-redactor"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {/* Toolbar & live counters */}
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      {counterBadges.map((item) => (
                        <span
                          key={item.key}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px] transition-colors",
                            item.value > 0
                              ? item.key === "jwt" || item.key === "crlf"
                                ? "border-amber-500/35 bg-amber-500/10 text-amber-200"
                                : "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                              : "border-white/[0.08] bg-white/[0.02] text-[#8A8F98]",
                          )}
                        >
                          <span>{item.label}:</span>
                          <span className="font-semibold tabular-nums">
                            {item.value}
                          </span>
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#EDEDEF] transition-colors hover:border-white/[0.18] hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                      >
                        <RotateCcw className="h-3.5 w-3.5 text-[#8A8F98]" />
                        Reset Sample
                      </button>
                      <button
                        type="button"
                        onClick={handleInjectExtra}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#EDEDEF] transition-colors hover:border-amber-500/40 hover:bg-amber-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
                      >
                        <Plus className="h-3.5 w-3.5 text-amber-400" />
                        Inject Extra PII
                      </button>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-300" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-emerald-300" />
                            Copy Redacted
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Side-by-side panels (stacked on mobile) */}
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {/* Input */}
                    <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#07070A]">
                      <div className="flex items-center justify-between border-b border-white/[0.06] px-3.5 py-2 font-mono text-[11px] text-[#8A8F98]">
                        <label htmlFor="sandbox-raw-log">
                          raw_request.log (editable fake JSON)
                        </label>
                        <span className="text-amber-300/80">untrusted</span>
                      </div>
                      <textarea
                        id="sandbox-raw-log"
                        value={rawInput}
                        onChange={(e) => setRawInput(e.target.value)}
                        spellCheck={false}
                        rows={17}
                        data-lenis-prevent
                        className="min-h-[340px] w-full flex-1 resize-y bg-transparent p-3.5 font-mono text-[12px] leading-relaxed text-[#EDEDEF]/90 outline-none placeholder:text-[#8A8F98]/50 focus:bg-[#09090D]"
                        aria-label="Editable raw JSON log input with fake PII"
                      />
                    </div>

                    {/* Redacted output */}
                    <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-emerald-500/20 bg-[#07070A]">
                      <div className="flex items-center justify-between border-b border-white/[0.06] px-3.5 py-2 font-mono text-[11px] text-[#8A8F98]">
                        <span>sanitized_output.log</span>
                        <span className="text-emerald-400">
                          {totalRedacted} masked
                        </span>
                      </div>
                      <pre
                        aria-live="polite"
                        data-lenis-prevent
                        className="min-h-[340px] flex-1 overflow-x-auto whitespace-pre-wrap break-words p-3.5 font-mono text-[12px] leading-relaxed text-[#C9CDD4]"
                      >
                        {segments.map((seg, idx) =>
                          seg.kind ? (
                            <span
                              key={idx}
                              className={cn(
                                "mx-0.5 inline-block rounded border px-1.5 py-0 font-mono text-[11px] font-semibold tracking-tight",
                                PILL_STYLES[seg.kind],
                              )}
                            >
                              {seg.text}
                            </span>
                          ) : (
                            <span key={idx}>{seg.text}</span>
                          ),
                        )}
                      </pre>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="boundary"
                  role="tabpanel"
                  id="sandbox-panel-boundary"
                  aria-labelledby="sandbox-tab-boundary"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                >
                  {/* Mode Toggle */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={ragMode === "cloud"}
                        aria-label="Toggle between Local Offline RAG and Cloud API RAG"
                        onClick={() =>
                          setRagMode((m) => (m === "local" ? "cloud" : "local"))
                        }
                        className={cn(
                          "relative inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70",
                          ragMode === "local"
                            ? "border-emerald-500/50 bg-emerald-500/20"
                            : "border-amber-500/50 bg-amber-500/20",
                        )}
                      >
                        <motion.span
                          layout
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 32,
                          }}
                          className={cn(
                            "inline-block h-5 w-5 rounded-full shadow-sm",
                            ragMode === "local"
                              ? "ml-1 bg-emerald-400"
                              : "ml-6.5 bg-amber-400",
                          )}
                        />
                      </button>
                      <div>
                        <p className="text-sm font-medium text-[#EDEDEF]">
                          {ragMode === "local"
                            ? "Local Offline RAG"
                            : "Cloud API RAG"}
                        </p>
                        <p className="text-xs text-[#8A8F98]">
                          {ragMode === "local"
                            ? "Zero External API Leakage · Air-Gapped Execution"
                            : "Third-Party Exposure Surface · External Egress"}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#07070A] p-1 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={() => setRagMode("local")}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                          ragMode === "local"
                            ? "bg-emerald-500/15 text-emerald-300"
                            : "text-[#8A8F98] hover:text-[#EDEDEF]",
                        )}
                      >
                        <Lock className="h-3 w-3" />
                        Local
                      </button>
                      <button
                        type="button"
                        onClick={() => setRagMode("cloud")}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                          ragMode === "cloud"
                            ? "bg-amber-500/15 text-amber-300"
                            : "text-[#8A8F98] hover:text-[#EDEDEF]",
                        )}
                      >
                        <Globe className="h-3 w-3" />
                        Cloud API
                      </button>
                    </div>
                  </div>

                  {/* Responsive Inline SVG Architecture Diagram */}
                  <div className="w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#07070A] p-3 sm:p-4">
                    <svg
                      viewBox="0 0 920 310"
                      role="img"
                      aria-label={
                        ragMode === "local"
                          ? "Local Offline RAG architecture inside zero-egress trust boundary"
                          : "Cloud API RAG architecture crossing external network third-party boundary"
                      }
                      className="block h-auto w-full"
                    >
                      <defs>
                        <filter
                          id="emeraldGlow"
                          x="-20%"
                          y="-20%"
                          width="140%"
                          height="140%"
                        >
                          <feGaussianBlur stdDeviation="4" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <marker
                          id="arrowEmerald"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 0 L 10 5 L 0 10 z" fill="#10B981" />
                        </marker>
                        <marker
                          id="arrowAmber"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 0 L 10 5 L 0 10 z" fill="#F59E0B" />
                        </marker>
                      </defs>

                      {/* Background subtle grid */}
                      <pattern
                        id="sandboxGrid"
                        width="32"
                        height="32"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 32 0 L 0 0 0 32"
                          fill="none"
                          stroke="rgba(255,255,255,0.03)"
                          strokeWidth="1"
                        />
                      </pattern>
                      <rect
                        width="920"
                        height="310"
                        fill="url(#sandboxGrid)"
                      />

                      {ragMode === "local" ? (
                        <g>
                          {/* Glowing zero-egress boundary */}
                          <rect
                            x="24"
                            y="34"
                            width="872"
                            height="210"
                            rx="18"
                            fill="rgba(16,185,129,0.045)"
                            stroke="#10B981"
                            strokeWidth="1.5"
                            strokeOpacity="0.65"
                          />
                          <rect
                            x="44"
                            y="22"
                            width="342"
                            height="24"
                            rx="6"
                            fill="#07070A"
                            stroke="#10B981"
                            strokeOpacity="0.5"
                          />
                          <text
                            x="58"
                            y="38"
                            fill="#34D399"
                            fontSize="11"
                            fontFamily="monospace"
                            fontWeight="600"
                            letterSpacing="0.08em"
                          >
                            ZERO-EGRESS TRUST BOUNDARY (AIR-GAPPED)
                          </text>

                          {/* Flow arrows */}
                          {[182, 366, 550, 734].map((x) => (
                            <line
                              key={x}
                              x1={x}
                              y1="142"
                              x2={x + 28}
                              y2="142"
                              stroke="#10B981"
                              strokeWidth="2"
                              markerEnd="url(#arrowEmerald)"
                            />
                          ))}

                          {/* Animated data pulse */}
                          <motion.circle
                            cy="142"
                            r="4"
                            fill="#34D399"
                            filter="url(#emeraldGlow)"
                            animate={{ cx: [110, 810] }}
                            transition={{
                              duration: 3.4,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />

                          {/* 5 pipeline nodes */}
                          {[
                            {
                              x: 42,
                              title: "Private PDFs",
                              sub: "Medical Corpus",
                              tag: "LOCAL DISK",
                            },
                            {
                              x: 226,
                              title: "Chunker & Embedder",
                              sub: "Sentence Transf.",
                              tag: "ON-HOST CPU",
                            },
                            {
                              x: 410,
                              title: "FAISS Vector DB",
                              sub: "Local Index",
                              tag: "ENCRYPTED VOL",
                            },
                            {
                              x: 594,
                              title: "Local Llama 2",
                              sub: "LangChain RAG",
                              tag: "OFFLINE GPU/CPU",
                            },
                            {
                              x: 766,
                              title: "Verified Output",
                              sub: "Source-Grounded",
                              tag: "0 BYTES EGRESS",
                            },
                          ].map((node, i) => (
                            <g key={node.title}>
                              <rect
                                x={node.x}
                                y="96"
                                width={i === 4 ? 116 : 140}
                                height="92"
                                rx="12"
                                fill="#121216"
                                stroke="#10B981"
                                strokeOpacity={i === 4 ? 0.75 : 0.32}
                                strokeWidth={i === 4 ? 1.5 : 1}
                              />
                              <text
                                x={node.x + (i === 4 ? 58 : 70)}
                                y="128"
                                textAnchor="middle"
                                fill="#EDEDEF"
                                fontSize="13"
                                fontWeight="600"
                              >
                                {node.title}
                              </text>
                              <text
                                x={node.x + (i === 4 ? 58 : 70)}
                                y="148"
                                textAnchor="middle"
                                fill="#8A8F98"
                                fontSize="11"
                              >
                                {node.sub}
                              </text>
                              <text
                                x={node.x + (i === 4 ? 58 : 70)}
                                y="172"
                                textAnchor="middle"
                                fill="#34D399"
                                fontSize="9.5"
                                fontFamily="monospace"
                              >
                                {node.tag}
                              </text>
                            </g>
                          ))}

                          {/* Bottom chips */}
                          {[
                            { x: 42, w: 185, label: "No External API Keys" },
                            { x: 242, w: 205, label: "No Third-Party Logging" },
                            {
                              x: 462,
                              w: 220,
                              label: "90%+ Retrieval Relevance",
                            },
                            { x: 697, w: 185, label: "Audit Trail Local" },
                          ].map((chip) => (
                            <g key={chip.label}>
                              <rect
                                x={chip.x}
                                y="262"
                                width={chip.w}
                                height="28"
                                rx="14"
                                fill="rgba(16,185,129,0.1)"
                                stroke="rgba(16,185,129,0.35)"
                              />
                              <text
                                x={chip.x + chip.w / 2}
                                y="280"
                                textAnchor="middle"
                                fill="#6EE7B7"
                                fontSize="11"
                                fontFamily="monospace"
                              >
                                ✓ {chip.label}
                              </text>
                            </g>
                          ))}
                        </g>
                      ) : (
                        <g>
                          {/* Local box */}
                          <rect
                            x="24"
                            y="66"
                            width="168"
                            height="154"
                            rx="14"
                            fill="rgba(255,255,255,0.02)"
                            stroke="rgba(255,255,255,0.15)"
                          />
                          <text
                            x="108"
                            y="56"
                            textAnchor="middle"
                            fill="#8A8F98"
                            fontSize="10"
                            fontFamily="monospace"
                          >
                            LOCAL HOST
                          </text>

                          {/* External boundary */}
                          <rect
                            x="218"
                            y="34"
                            width="528"
                            height="210"
                            rx="18"
                            fill="rgba(245,158,11,0.045)"
                            stroke="#F59E0B"
                            strokeWidth="1.5"
                            strokeDasharray="7 5"
                          />
                          <rect
                            x="238"
                            y="22"
                            width="342"
                            height="24"
                            rx="6"
                            fill="#07070A"
                            stroke="#F59E0B"
                            strokeOpacity="0.65"
                          />
                          <text
                            x="252"
                            y="38"
                            fill="#FBBF24"
                            fontSize="11"
                            fontFamily="monospace"
                            fontWeight="600"
                            letterSpacing="0.06em"
                          >
                            EXTERNAL NETWORK / THIRD-PARTY BOUNDARY
                          </text>

                          {/* Flow arrows crossing boundary */}
                          {[176, 376, 558, 728].map((x) => (
                            <line
                              key={x}
                              x1={x}
                              y1="142"
                              x2={x + (x === 176 ? 54 : x === 728 ? 36 : 26)}
                              y2="142"
                              stroke="#F59E0B"
                              strokeWidth="2"
                              markerEnd="url(#arrowAmber)"
                            />
                          ))}

                          {/* Animated egress pulse */}
                          <motion.circle
                            cy="142"
                            r="4"
                            fill="#F59E0B"
                            animate={{ cx: [110, 810] }}
                            transition={{
                              duration: 2.8,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />

                          {/* Boundary label with dark backing pill */}
                          <g>
                            <rect
                              x="170"
                              y="196"
                              width="70"
                              height="22"
                              rx="11"
                              fill="#0A0A0C"
                              stroke="#F43F5E"
                              strokeOpacity="0.65"
                              strokeWidth="1"
                            />
                            <text
                              x="205"
                              y="210.5"
                              textAnchor="middle"
                              fill="#FDA4AF"
                              fontSize="9.5"
                              fontFamily="monospace"
                              fontWeight="600"
                              letterSpacing="0.04em"
                            >
                              EGRESS ↗
                            </text>
                          </g>

                          {/* 5 nodes */}
                          {[
                            {
                              x: 42,
                              w: 132,
                              title: "Private PDFs",
                              sub: "Sensitive Docs",
                              tag: "SOURCE",
                              risk: false,
                            },
                            {
                              x: 236,
                              w: 140,
                              title: "3rd-Party Embed",
                              sub: "External API",
                              tag: "DATA SENT",
                              risk: true,
                            },
                            {
                              x: 410,
                              w: 146,
                              title: "Hosted Vector DB",
                              sub: "Vendor Cloud",
                              tag: "RETENTION RISK",
                              risk: true,
                            },
                            {
                              x: 590,
                              w: 138,
                              title: "External LLM API",
                              sub: "Remote Endpoint",
                              tag: "PROMPT LOGGING",
                              risk: true,
                            },
                            {
                              x: 770,
                              w: 118,
                              title: "Response",
                              sub: "Unverified Log",
                              tag: "HIGH EXPOSURE",
                              risk: true,
                            },
                          ].map((node) => (
                            <g key={node.title}>
                              <rect
                                x={node.x}
                                y="96"
                                width={node.w}
                                height="92"
                                rx="12"
                                fill="#121216"
                                stroke={
                                  node.risk ? "#F59E0B" : "rgba(255,255,255,0.2)"
                                }
                                strokeOpacity={node.risk ? 0.55 : 0.4}
                                strokeWidth="1.2"
                              />
                              <text
                                x={node.x + node.w / 2}
                                y="128"
                                textAnchor="middle"
                                fill="#EDEDEF"
                                fontSize="13"
                                fontWeight="600"
                              >
                                {node.title}
                              </text>
                              <text
                                x={node.x + node.w / 2}
                                y="148"
                                textAnchor="middle"
                                fill="#8A8F98"
                                fontSize="11"
                              >
                                {node.sub}
                              </text>
                              <text
                                x={node.x + node.w / 2}
                                y="172"
                                textAnchor="middle"
                                fill={node.risk ? "#FBBF24" : "#8A8F98"}
                                fontSize="9.5"
                                fontFamily="monospace"
                              >
                                {node.tag}
                              </text>
                            </g>
                          ))}

                          {/* Risk callout chips */}
                          {[
                            { x: 42, w: 182, label: "Retention Policies" },
                            { x: 240, w: 175, label: "Prompt Logging" },
                            { x: 431, w: 215, label: "Cross-Border Egress" },
                            { x: 662, w: 224, label: "API Cost & Leakage" },
                          ].map((chip) => (
                            <g key={chip.label}>
                              <rect
                                x={chip.x}
                                y="262"
                                width={chip.w}
                                height="28"
                                rx="14"
                                fill="rgba(244,63,94,0.12)"
                                stroke="rgba(244,63,94,0.4)"
                              />
                              <text
                                x={chip.x + chip.w / 2}
                                y="280"
                                textAnchor="middle"
                                fill="#FDA4AF"
                                fontSize="11"
                                fontFamily="monospace"
                              >
                                ! {chip.label}
                              </text>
                            </g>
                          ))}
                        </g>
                      )}
                    </svg>
                  </div>

                  {/* 3-Row Comparison Strip */}
                  <div className="overflow-hidden rounded-xl border border-white/[0.08]">
                    <div className="grid grid-cols-1 divide-y divide-white/[0.06] bg-[#121216]/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                      <div className="hidden px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[#8A8F98] sm:block">
                        Boundary Dimension
                      </div>
                      <div className="hidden px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-emerald-400 sm:block">
                        Local Offline RAG
                      </div>
                      <div className="hidden px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-amber-400 sm:block">
                        Cloud API RAG
                      </div>
                    </div>
                    <div className="divide-y divide-white/[0.06]">
                      {COMPARISON_ROWS.map((row) => (
                        <div
                          key={row.metric}
                          className="grid grid-cols-1 gap-1.5 px-4 py-3 text-xs sm:grid-cols-3 sm:items-center sm:gap-4"
                        >
                          <div className="font-mono font-medium text-[#EDEDEF]">
                            {row.metric}
                          </div>
                          <div
                            className={cn(
                              "flex items-start gap-1.5 leading-relaxed",
                              ragMode === "local"
                                ? "text-emerald-300"
                                : "text-[#8A8F98]",
                            )}
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span>
                              <span className="font-mono text-[10px] uppercase text-emerald-400/80 sm:hidden">
                                Local:{" "}
                              </span>
                              {row.local}
                            </span>
                          </div>
                          <div
                            className={cn(
                              "flex items-start gap-1.5 leading-relaxed",
                              ragMode === "cloud"
                                ? "text-amber-200"
                                : "text-[#8A8F98]",
                            )}
                          >
                            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                            <span>
                              <span className="font-mono text-[10px] uppercase text-amber-400/80 sm:hidden">
                                Cloud:{" "}
                              </span>
                              {row.cloud}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
