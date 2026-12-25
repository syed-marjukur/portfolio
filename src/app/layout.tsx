import type { Metadata } from "next";
import { Kanit, JetBrains_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SITE_PROFILE } from "@/data/portfolio";
import "./globals.css";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-kanit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_PROFILE.name} — AI & Security Engineer`,
  description:
    "Portfolio of Syed Marjukur Rohman, M.Sc. Computer Science candidate building privacy-first AI systems, fail-closed security controls, and verifiable cloud software.",
  keywords: [
    "Syed Marjukur Rohman",
    "AI Engineer",
    "Information Security",
    "Local RAG",
    "Cloud Security",
    "FastAPI",
    "AWS",
    "Cybersecurity Portfolio",
    "KIIT",
  ],
  authors: [{ name: SITE_PROFILE.name }],
  creator: SITE_PROFILE.name,
  openGraph: {
    title: `${SITE_PROFILE.name} — AI & Security Engineer`,
    description: SITE_PROFILE.tagline,
    type: "website",
    locale: "en_US",
    siteName: SITE_PROFILE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_PROFILE.name} — AI & Security Engineer`,
    description: SITE_PROFILE.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${kanit.variable} ${jetbrainsMono.variable} bg-[#0C0C0C] text-[#D7E2EA] antialiased`}
      style={{ backgroundColor: "#0C0C0C", color: "#D7E2EA" }}
    >
      <body
        className="min-h-screen bg-[#0C0C0C] font-sans text-[#D7E2EA] antialiased"
        style={{ backgroundColor: "#0C0C0C", color: "#D7E2EA" }}
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
