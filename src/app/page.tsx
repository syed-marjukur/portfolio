import { Navbar } from "@/components/layout/Navbar";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { HeroSection } from "@/components/hero/HeroSection";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SecuritySandbox } from "@/components/sections/SecuritySandbox";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { EducationFooter } from "@/components/sections/EducationFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <CommandPalette />
      <main>
        <HeroSection />
        <ProofStrip />
        <ProjectsSection />
        <SecuritySandbox />
        <CapabilitiesSection />
      </main>
      <EducationFooter />
    </>
  );
}
