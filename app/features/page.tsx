import { Navbar } from "@/components/marketing/Navbar";
import { FeaturesPillars } from "@/components/marketing/FeaturesPillars";
import { WorkflowSection } from "@/components/marketing/WorkflowSection";
import { Footer } from "@/components/marketing/Footer";
import { DotsMorphButton } from "@/components/ui/DotsMorphButton";

export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080B12] text-[#F5F7FA]">
      <Navbar />
      <main className="flex-1">
        {/* Features Hero */}
        <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] text-xs font-semibold text-[#94A3B8] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-lime" />
            Fonctionnalités complètes
          </div>
          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-[#F5F7FA] leading-tight">
            Quatre outils essentiels. <br />
            <span className="text-[#64748B]">Une seule interface fluide.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            Découvrez en détail comment Blipzy remplace vos multiples abonnements pour partager, collecter et analyser vos contenus.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <DotsMorphButton
              href="/register"
              size="md"
              variant="primary"
            >
              Créer un compte gratuit
            </DotsMorphButton>
          </div>
        </section>

        <FeaturesPillars />
        <WorkflowSection />
      </main>
      <Footer />
    </div>
  );
}
