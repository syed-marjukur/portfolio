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
} from "lucide-react";
import { CERTIFICATIONS, EDUCATION, SITE_PROFILE } from "@/data/portfolio";
import { FadeIn } from "@/components/motion/FadeIn";
import { ContactButton, LiveProjectButton } from "@/components/ui/JackButtons";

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
      {/* Education & Verified Credentials */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="relative scroll-mt-20 bg-[#0C0C0C] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <FadeIn y={40} className="mb-14 flex flex-col items-center text-center sm:mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8E99A6]">
              06 / Education
            </p>
            <h2
              id="education-heading"
              className="hero-heading mt-3 font-black uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 9vw, 120px)" }}
            >
              Education
            </h2>
            <p className="mt-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8E99A6]">
              <GraduationCap className="h-4 w-4 text-[#BBCCD7]" aria-hidden="true" />
              <span>{SITE_PROFILE.location}</span>
            </p>
          </FadeIn>

          {/* Responsive steel timeline rail */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[7px] hidden h-0.5 bg-gradient-to-r from-[#BBCCD7]/70 via-[#D7E2EA]/25 to-transparent md:block"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-gradient-to-b from-[#BBCCD7]/70 via-[#D7E2EA]/25 to-transparent md:hidden"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              {EDUCATION.map((item, idx) => (
                <FadeIn
                  key={item.degree}
                  delay={idx * 0.1}
                  y={24}
                  as="article"
                  className="relative pl-8 md:pl-0 md:pt-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#D7E2EA] bg-[#0C0C0C] md:top-0"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D7E2EA]" />
                  </span>

                  <div className="h-full rounded-[32px] border-2 border-[#D7E2EA]/30 bg-[#101217] p-6 transition-colors duration-200 hover:border-[#D7E2EA]/70 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[#BBCCD7]">{item.period}</span>
                      <span className="rounded-full border border-[#D7E2EA]/30 bg-[#D7E2EA]/[0.06] px-3 py-0.5 text-[11px] uppercase tracking-wider text-[#D7E2EA]">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold uppercase leading-snug tracking-tight text-[#D7E2EA] sm:text-xl">
                      {item.degree}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#BBCCD7]">
                      {item.institution}
                    </p>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#8E99A6]">
                      {item.detail}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Certifications 2x2 Grid */}
          <div className="mt-16 border-t border-[#D7E2EA]/15 pt-14">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8E99A6]">
                  Certifications
                </p>
                <h3 className="mt-1.5 text-2xl font-bold uppercase tracking-tight text-[#D7E2EA] sm:text-3xl">
                  Verified Credentials
                </h3>
              </div>
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8E99A6]">
                <Award className="h-4 w-4 text-[#BBCCD7]" aria-hidden="true" />
                <span>{CERTIFICATIONS.length} Coursera Certificates</span>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {CERTIFICATIONS.map((cert, idx) => (
                <FadeIn key={cert.credentialId} delay={idx * 0.08} y={20} className="flex">
                  <article className="flex w-full flex-col rounded-[28px] border-2 border-[#D7E2EA]/25 bg-[#101217] p-6 transition-colors duration-200 hover:border-[#D7E2EA]/65">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 bg-[#D7E2EA]/[0.06] px-3 py-0.5 uppercase tracking-wider text-[#D7E2EA]">
                        <span>{cert.issuer}</span>
                        <span className="text-[#8E99A6]">&middot;</span>
                        <span className="text-[#BBCCD7]">{cert.platform}</span>
                      </span>
                      <span className="text-[#8E99A6]">{cert.date}</span>
                    </div>

                    <h4 className="mb-5 mt-4 text-base font-semibold leading-snug tracking-tight text-[#D7E2EA] sm:text-lg">
                      {cert.title}
                    </h4>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#D7E2EA]/12 pt-4">
                      <span className="min-w-0 break-all font-mono text-[11px] text-[#8E99A6]">
                        ID:{" "}
                        <span className="text-[#D7E2EA]">
                          {cert.credentialId}
                        </span>
                      </span>
                      <LiveProjectButton
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        ariaLabel={`Verify ${cert.title} credential on ${cert.platform}`}
                        className="px-4 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </LiveProjectButton>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing Jack Contact Footer */}
      <footer
        id="contact"
        className="relative scroll-mt-20 border-t-2 border-[#D7E2EA]/20 bg-[#0C0C0C]"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8E99A6]">
              {SITE_PROFILE.availability}
            </p>
            <h2
              className="hero-heading mt-4 font-black uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(2.75rem, 9.5vw, 132px)" }}
            >
              Let&apos;s build
              <br />
              together
            </h2>
            <p className="mt-5 font-mono text-sm text-[#D7E2EA]/85 sm:text-base">
              {SITE_PROFILE.email}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              <ContactButton onClick={handleCopyEmail}>
                {toastVisible ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{toastVisible ? "Email Copied" : "Copy Email"}</span>
              </ContactButton>

              <LiveProjectButton
                href={SITE_PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 md:text-base"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download Resume</span>
              </LiveProjectButton>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#D7E2EA]/15 pt-8 sm:flex-row">
            <p className="font-mono text-xs uppercase tracking-wider text-[#8E99A6]">
              &copy; 2026 {SITE_PROFILE.name} · {SITE_PROFILE.location}
            </p>

            <div className="flex items-center gap-3">
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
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
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border-2 border-[#D7E2EA] bg-[#0C0C0C] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-white shadow-2xl shadow-black/80"
          >
            <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
            <span>Email copied to clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
