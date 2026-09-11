import Link from "next/link";
import Image from "next/image";
import {
  Link2,
  QrCode,
  FileText,
  FormInput,
  Search,
} from "lucide-react";
import { DotsMorphButton } from "@/components/ui/DotsMorphButton";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      {/* Dashboard Topbar */}
      <header className="bg-[#0D1320] border-b border-[#1B2535] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-9 h-9 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(59,130,246,0.35)]">
                <Image
                  src="/blipzy-icon.png"
                  alt="Blipzy"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-[#F5F7FA]">
                Blipzy
              </span>
            </Link>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-md bg-[#111827] border border-[#263247] text-[#94A3B8] text-xs font-medium">
              Espace Personnel
            </span>
          </div>

          <div className="flex items-center gap-3">
            <DotsMorphButton
              size="sm"
              variant="primary"
            >
              Nouveau
            </DotsMorphButton>
            <div className="w-8 h-8 rounded-full bg-[#111827] border border-[#263247] flex items-center justify-center text-xs font-bold text-neon-lime">
              U
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
              Tableau de bord
            </h1>
            <p className="text-sm text-[#94A3B8]">
              Gérez vos liens, QR codes, fichiers et formulaires en un seul endroit.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-md bg-[#111827] border border-[#22C55E]/30 text-[#22C55E] text-xs font-semibold">
              Plan Gratuit (10/10 restants)
            </span>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <div className="bg-[#111827] p-5 rounded-2xl border border-[#263247] shadow-sm">
            <div className="flex items-center justify-between text-[#64748B] text-xs font-semibold uppercase mb-2">
              <span>Liens Créés</span>
              <Link2 className="w-4 h-4 text-neon-lime" />
            </div>
            <p className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">4</p>
            <span className="text-[11px] text-[#64748B]">Total clics : 842</span>
          </div>

          <div className="bg-[#111827] p-5 rounded-2xl border border-[#263247] shadow-sm">
            <div className="flex items-center justify-between text-[#64748B] text-xs font-semibold uppercase mb-2">
              <span>QR Scans</span>
              <QrCode className="w-4 h-4 text-[#8B5CF6]" />
            </div>
            <p className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">1,230</p>
            <span className="text-[11px] text-[#22C55E] font-medium">+18% cette semaine</span>
          </div>

          <div className="bg-[#111827] p-5 rounded-2xl border border-[#263247] shadow-sm">
            <div className="flex items-center justify-between text-[#64748B] text-xs font-semibold uppercase mb-2">
              <span>Téléchargements</span>
              <FileText className="w-4 h-4 text-[#38BDF8]" />
            </div>
            <p className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">312</p>
            <span className="text-[11px] text-[#64748B]">2 fichiers actifs</span>
          </div>

          <div className="bg-[#111827] p-5 rounded-2xl border border-[#263247] shadow-sm">
            <div className="flex items-center justify-between text-[#64748B] text-xs font-semibold uppercase mb-2">
              <span>Formulaires</span>
              <FormInput className="w-4 h-4 text-neon-lime" />
            </div>
            <p className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">189</p>
            <span className="text-[11px] text-[#64748B]">Réponses collectées</span>
          </div>
        </div>

        {/* Recent Resources Table */}
        <div className="bg-[#111827] rounded-2xl border border-[#263247] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#1B2535] flex items-center justify-between">
            <div>
              <h2 className="text-base font-heading font-semibold text-[#F5F7FA]">
                Ressources récentes
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Vos derniers liens, fichiers et formulaires partagés
              </p>
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher..."
                className="pl-8 pr-4 py-1.5 rounded-full bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
              />
              <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-2" />
            </div>
          </div>

          <div className="divide-y divide-[#1B2535]">
            <div className="p-4 sm:px-6 flex items-center justify-between hover:bg-[#172033]/50 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0D1320] border border-[#263247] text-neon-lime flex items-center justify-center">
                  <Link2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F5F7FA]">Lien Campagne WhatsApp</h4>
                  <p className="text-xs text-[#64748B] font-mono">blipzy.co/promo-ete</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="font-medium text-[#94A3B8]">412 clics</span>
                <span className="px-2.5 py-1 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] text-[11px] font-semibold">
                  Actif
                </span>
              </div>
            </div>

            <div className="p-4 sm:px-6 flex items-center justify-between hover:bg-[#172033]/50 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0D1320] border border-[#263247] text-[#8B5CF6] flex items-center justify-center">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F5F7FA]">Menu Restaurant Midi</h4>
                  <p className="text-xs text-[#64748B] font-mono">blipzy.co/menu-terroir</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="font-medium text-[#94A3B8]">620 scans</span>
                <span className="px-2.5 py-1 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] text-[11px] font-semibold">
                  Actif
                </span>
              </div>
            </div>

            <div className="p-4 sm:px-6 flex items-center justify-between hover:bg-[#172033]/50 transition">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0D1320] border border-[#263247] text-neon-lime flex items-center justify-center">
                  <FormInput className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F5F7FA]">Inscriptions Soirée Networking</h4>
                  <p className="text-xs text-[#64748B] font-mono">blipzy.co/f/networking-2026</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="font-medium text-[#94A3B8]">89 inscrits</span>
                <span className="px-2.5 py-1 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] text-[11px] font-semibold">
                  Actif
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
