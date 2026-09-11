import { Navbar } from "@/components/marketing/Navbar";
import { PricingSection } from "@/components/marketing/PricingSection";
import { Footer } from "@/components/marketing/Footer";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "Pourquoi les prix sont-ils en FCFA ?",
    a: "Blipzy est conçu pour faciliter le travail des créateurs, entreprises et organisations en Afrique francophone avec une tarification transparente et adaptée, tout en acceptant les cartes bancaires internationales.",
  },
  {
    q: "Qu'est-ce qu'un QR code dynamique ?",
    a: "Contrairement à un QR code statique dont le contenu est figé lors de l'impression, un QR code dynamique Blipzy vous permet de modifier l'adresse ou le fichier de destination à tout moment sans réimprimer vos supports.",
  },
  {
    q: "Puis-je changer de formule à tout moment ?",
    a: "Oui, vous pouvez passer d'un forfait Free à un forfait Starter ou Pro à tout instant, ou annuler votre abonnement sans condition.",
  },
  {
    q: "Que se passe-t-il si un fichier expire ?",
    a: "Sur le plan gratuit, les fichiers sont conservés 7 jours avant suppression automatique pour optimiser le stockage. Sur les plans Pro et Business, les durées de rétention sont considérablement étendues.",
  },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080B12] text-[#F5F7FA]">
      <Navbar />
      <main className="flex-1">
        <PricingSection />

        {/* FAQ Section */}
        <section className="py-16 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 border-t border-[#1B2535]">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] text-neon-lime text-[11px] font-semibold uppercase tracking-widest mb-4">
              Questions fréquentes
            </span>
            <h2 className="text-3xl font-heading font-bold tracking-tight text-[#F5F7FA] mt-2">
              Tout ce que vous devez savoir
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-[#0D1320] border border-[#263247] hover:border-[#344158] transition-colors rounded-2xl p-6 space-y-2 shadow-sm"
              >
                <h3 className="font-heading font-semibold text-[#F5F7FA] text-sm flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-neon-lime shrink-0 mt-0.5" />
                  {faq.q}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
