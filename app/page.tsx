import { Navbar } from "@/components/marketing/Navbar";
import { Hero } from "@/components/marketing/Hero";
import { FeaturesPillars } from "@/components/marketing/FeaturesPillars";
import { WorkflowSection } from "@/components/marketing/WorkflowSection";
import { PricingSection } from "@/components/marketing/PricingSection";
import { FinalCta } from "@/components/marketing/FinalCta";
import { Footer } from "@/components/marketing/Footer";
import { MotionGrid } from "@/components/ui/MotionGrid";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#080B12] text-[#F5F7FA]">
      {/* Motion Lamp: fixé sur le background indépendamment des contenus */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <MotionGrid />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <FeaturesPillars />
          <WorkflowSection />
          <PricingSection />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </div>
  );
}
