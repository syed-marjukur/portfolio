"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
} from "lucide-react";
import { CERTIFICATIONS, EDUCATION, SITE_PROFILE } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function EducationFooter() {
  const [toastVisible, setToastVisible] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = SITE_PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), 2600);
  }, []);

  return (
    <>
      {/* Education Rail */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="relative py-20 sm:py-24 scroll-mt-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                06 / Education
              </p>
              <h2
                id="education-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-[#EDEDEF] sm:text-3xl lg:text-4xl"
              >
                Academic Foundation
              </h2>
            </div>
            <p className="flex items-center gap-2 font-mono text-xs text-[#8A8F98]">
              <GraduationCap className="h-4 w-4 text-emerald-400" />
              <span>{SITE_PROFILE.location}</span>
            </p>
          </div>

          {/* Responsive timeline rail (vertical on mobile, horizontal rail on md+) */}
          <div className="relative">
            {/* Desktop horizontal rail */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[7px] hidden h-px bg-gradient-to-r from-emerald-500/60 via-emerald-500/25 to-white/[0.06] md:block"
            />
            {/* Mobile vertical rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-emerald-500/60 via-emerald-500/25 to-white/[0.06] md:hidden"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              {EDUCATION.map((item, idx) => (
                <motion.article
                  key={item.degree}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="relative pl-8 md:pl-0 md:pt-8"
                >
                  {/* Emerald dot marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-emerald-400/70 bg-[#050507] md:top-0"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
                  </span>

                  <div className="rounded-2xl border border-white/[0.08] bg-[#121216] p-5 transition-colors hover:border-white/[0.15] sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-emerald-400">{item.period}</span>
                      <span className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-[#EDEDEF]">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-semibold leading-snug text-[#EDEDEF] sm:text-lg">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[#A1A6AF]">
                      {item.institution}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#8A8F98] sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Certifications 2x2 Grid */}
          <div className="mt-14 border-t border-white/[0.06] pt-12">
            <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                  Certifications
                </p>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#EDEDEF] sm:text-2xl">
                  Verified Credentials
                </h3>
              </div>
              <p className="flex items-center gap-2 font-mono text-xs text-[#8A8F98]">
                <Award className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>{CERTIFICATIONS.length} Coursera Certificates</span>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.credentialId}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="flex"
                >
                  <SpotlightCard
                    spotlightColor="rgba(16, 185, 129, 0.14)"
                    className="w-full rounded-2xl border border-white/[0.08] bg-[#121216] p-5 sm:p-6"
                  >
                    <div className="flex h-full flex-col">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
                          <span>{cert.issuer}</span>
                          <span className="text-emerald-500/60">&middot;</span>
                          <span className="text-emerald-200/80">
                            {cert.platform}
                          </span>
                        </span>
                        <span className="text-[#8A8F98]">{cert.date}</span>
                      </div>

                      <h4 className="mb-5 mt-3.5 text-base font-semibold leading-snug tracking-tight text-[#EDEDEF]">
                        {cert.title}
                      </h4>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                        <span className="min-w-0 break-all font-mono text-[11px] text-[#8A8F98]">
                          ID:{" "}
                          <span className="text-[#C9CDD4]">
                            {cert.credentialId}
                          </span>
                        </span>
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${cert.title} credential on ${cert.platform}`}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-3 py-1.5 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
                        >
                          <span>Verify</span>
                          <ExternalLink
                            className="h-3.5 w-3.5 text-emerald-300"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Footer */}
      <footer className="relative border-t border-white/[0.08] bg-[#07070A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/35 to-transparent"
        />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                Contact &amp; Availability
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#EDEDEF] sm:text-4xl">
                Let&apos;s build verifiable, privacy-first systems.
              </h2>
              <p className="mt-3 text-sm text-[#8A8F98]">
                {SITE_PROFILE.availability}. Direct email or resume download
                below.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#121216] px-4 py-3 text-sm font-medium text-[#EDEDEF] transition-colors hover:border-emerald-500/45 hover:bg-emerald-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
              >
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="truncate font-mono text-xs sm:text-sm">
                  {SITE_PROFILE.email}
                </span>
                {toastVisible ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#8A8F98] transition-colors group-hover:text-emerald-300" />
                )}
              </button>

              <a
                href={SITE_PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-3 text-sm font-medium text-emerald-200 transition-colors hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
              >
                <Download className="h-4 w-4 text-emerald-300" />
                Download Resume
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
            <p className="font-mono text-xs text-[#8A8F98]">
              &copy; 2026 {SITE_PROFILE.name}
            </p>

            <div className="flex items-center gap-3">
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs text-[#C9CDD4] transition-colors hover:border-white/[0.2] hover:text-[#EDEDEF]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs text-[#C9CDD4] transition-colors hover:border-white/[0.2] hover:text-[#EDEDEF]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Animated Copy Toast Notification */}
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-500/40 bg-[#0E1412]/95 px-4 py-2.5 text-xs font-medium text-emerald-200 shadow-xl shadow-black/60 backdrop-blur-md"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3 w-3" />
            </span>
            <span>Email copied to clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
