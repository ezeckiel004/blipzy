import { Navbar } from "@/components/marketing/Navbar";
import { Hero } from "@/components/marketing/Hero";
import { ProductOverviewSection } from "@/components/marketing/ProductOverviewSection";
import { HowItWorksSection } from "@/components/marketing/HowItWorksSection";
import { SolutionsPreviewSection } from "@/components/marketing/SolutionsPreviewSection";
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
          {/* Section 1: Hero */}
          <Hero />

          {/* Section 2: Product Overview */}
          <ProductOverviewSection />

          {/* Section 3: How It Works */}
          <HowItWorksSection />

          {/* Section 4: Solutions Preview */}
          <SolutionsPreviewSection />

          {/* Section 5: Pricing Preview */}
          <PricingPreviewSection />

          {/* Section 6: Final CTA */}
          <FinalCta />
        </main>
        <Footer />
      </div>
    </div>
  );
}
