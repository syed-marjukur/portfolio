import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SITE_PROFILE } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_PROFILE.name} — Information Security, AI & Systems`,
  description:
    "Portfolio of Syed Marjukur Rohman, M.Sc. Computer Science candidate building privacy-first AI systems, fail-closed security controls, and verifiable cloud software.",
  keywords: [
    "Syed Marjukur Rohman",
    "Information Security",
    "GRC",
    "AI Reliability",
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
    title: `${SITE_PROFILE.name} — Information Security, AI & Systems`,
    description: SITE_PROFILE.tagline,
    type: "website",
    locale: "en_US",
    siteName: SITE_PROFILE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_PROFILE.name} — Information Security, AI & Systems`,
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
      className={`dark ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} bg-[#050507] text-[#EDEDEF] antialiased`}
      style={{ backgroundColor: "#050507", color: "#EDEDEF" }}
    >
      <body
        className="min-h-screen bg-[#050507] font-sans text-[#EDEDEF] antialiased"
        style={{ backgroundColor: "#050507", color: "#EDEDEF" }}
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
