import { Navbar } from "@/components/marketing/Navbar";
import { Hero } from "@/components/marketing/Hero";
import { BrandMarquee } from "@/components/marketing/BrandMarquee";
import { ProductShowcaseInteractive } from "@/components/marketing/ProductShowcaseInteractive";
import { CoreCapabilitiesAsymmetric } from "@/components/marketing/CoreCapabilitiesAsymmetric";
import { TrustCredibilitySection } from "@/components/marketing/TrustCredibilitySection";
import { WhyBlipzySection } from "@/components/marketing/WhyBlipzySection";
import { InteractiveWorkflowSection } from "@/components/marketing/InteractiveWorkflowSection";
import { PricingPreviewSection } from "@/components/marketing/PricingPreviewSection";
import { FinalCta } from "@/components/marketing/FinalCta";
import { Footer } from "@/components/marketing/Footer";
import { NeonWavesBackground } from "@/components/marketing/NeonWavesBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white [html.light_&]:text-[#071426] selection:bg-[#2563EB] selection:text-white">
      {/* Signal Flow Background */}
      <NeonWavesBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          {/* Section 01: Hero */}
          <Hero />

          {/* Section 02: Animated Brand Marquee */}
          <BrandMarquee />

          {/* Section 03: Product Showcase / How It Works (Interactive) */}
          <ProductShowcaseInteractive />

          {/* Section 04: Four Core Capabilities (Asymmetrical Bento) */}
          <CoreCapabilitiesAsymmetric />

          {/* Section 05: Trust & Credibility (Electric Blue Block) */}
          <TrustCredibilitySection />

          {/* Section 06: Why Blipzy (1 Plan Replacing 4) */}
          <WhyBlipzySection />

          {/* Section 07: Interactive Workflow (CREATE -> SHARE -> COLLECT -> TRACK) */}
          <InteractiveWorkflowSection />

          {/* Section 08: Pricing (Honest, elevated tiers + 30-day trial) */}
          <PricingPreviewSection />

          {/* Section 09: Final CTA */}
          <FinalCta />
        </main>

        {/* Section 10: Footer */}
        <Footer />
      </div>
    </div>
  );
}
