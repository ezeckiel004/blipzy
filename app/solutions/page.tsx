import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import Link from "next/link";
import { Store, Calendar, Building2, GraduationCap, ArrowRight } from "lucide-react";

const solutions = [
  {
    title: "Commerces & Restaurants",
    desc: "Partagez votre menu via un QR code élégant sans réimpression, recevez des commandes WhatsApp et lancez des offres éphémères.",
    icon: Store,
    badge: "Commerce local",
  },
  {
    title: "Événements & Communautés",
    desc: "Générez des badges d'accès QR, distribuez le programme PDF et collectez les inscriptions en ligne en quelques minutes.",
    icon: Calendar,
    badge: "Événementiel",
  },
  {
    title: "Agences & Créateurs",
    desc: "Suivez précisément les clics de vos campagnes multi-canaux et offrez des redirections ultrarapides à vos clients.",
    icon: Building2,
    badge: "Marketing",
  },
  {
    title: "Écoles, Formations & ONG",
    desc: "Partagez les cours et supports de formation, recueillez les signatures de présence et organisez vos sondages sans friction.",
    icon: GraduationCap,
    badge: "Éducation & Associatif",
  },
];

export default function SolutionsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080B12] text-[#F5F7FA]">
      <Navbar />
      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0D1320] border border-[#263247] text-xs font-semibold text-[#94A3B8] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-lime" />
              Cas d&apos;usage
            </span>
            <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight text-[#F5F7FA] mt-2">
              Conçu pour votre activité, <br />
              <span className="text-[#64748B]">quelle que soit votre échelle.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#94A3B8]">
              Découvrez comment des organisations de toutes tailles utilisent Blipzy pour simplifier leurs partages quotidiens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {solutions.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#111827] rounded-3xl p-8 border border-[#263247] hover:border-[#344158] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#0D1320] border border-[#263247] flex items-center justify-center text-neon-lime">
                        <Icon className="w-5 h-5 stroke-[2.2]" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0D1320] border border-[#263247] text-[#94A3B8]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-[#F5F7FA] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#1B2535] flex items-center justify-between">
                    <Link
                      href="/register"
                      className="text-xs font-semibold text-[#F5F7FA] hover:text-neon-lime flex items-center gap-1 group transition-colors"
                    >
                      Démarrer avec ce cas d&apos;usage
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
