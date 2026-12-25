import { Navbar } from "@/components/layout/Navbar";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { HeroSection } from "@/components/hero/HeroSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SecuritySandbox } from "@/components/sections/SecuritySandbox";
import { EducationFooter } from "@/components/sections/EducationFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <CommandPalette />
      <main className="overflow-x-clip bg-[#0C0C0C]">
        <HeroSection />
        <MarqueeSection />
        <ProofStrip />
        <AboutSection />
        <CapabilitiesSection />
        <ProjectsSection />
        <SecuritySandbox />
      </main>
      <EducationFooter />
    </>
  );
}
