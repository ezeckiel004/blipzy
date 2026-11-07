import { Navbar } from "@/components/marketing/Navbar";
import { Hero } from "@/components/marketing/Hero";
import { FeaturesPillars } from "@/components/marketing/FeaturesPillars";
import { WorkflowSection } from "@/components/marketing/WorkflowSection";
import { PricingSection } from "@/components/marketing/PricingSection";
import { FinalCta } from "@/components/marketing/FinalCta";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#0F172A] selection:bg-[#0066FF] selection:text-white">
      {/* Signature Fluid Neon Waves Background */}
      <NeonWavesBackground />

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
