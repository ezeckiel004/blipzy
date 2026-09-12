"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HelpCircle,
  BookOpen,
  MessageCircle,
  Mail,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
  Search,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { billingApi } from "@/lib/billingApi";

export default function HelpCenterPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Support message form state
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("Assistance technique");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [ticketSuccess, setTicketSuccess] = useState<string | null>(null);
  const [ticketError, setTicketError] = useState<string | null>(null);

  const categories = [
    { id: "all", label: "Toutes les questions" },
    { id: "links", label: "Liens courts" },
    { id: "qrcodes", label: "QR Codes dynamiques" },
    { id: "files", label: "Partage de fichiers" },
    { id: "forms", label: "Formulaires" },
    { id: "billing", label: "Forfaits & Facturation" },
  ];

  const faqs = [
    {
      category: "qrcodes",
      q: "Comment fonctionne la modification de destination d'un QR code dynamique ?",
      a: "Un QR code dynamique pointe vers un lien court intermédiaire Blipzy. Lorsque vous mettez à jour l'URL ou le fichier de destination dans votre tableau de bord, la redirection s'adapte instantanément sans nécessiter de réimprimer votre support physique (menus, affiches, cartes de visite).",
    },
    {
      category: "billing",
      q: "Comment passer à un forfait supérieur (Starter ou Pro) sans carte bancaire ?",
      a: "Vous pouvez demander un changement de plan directement depuis la page Facturation. Les règlements par Mobile Money (MTN MoMo, Moov Money, Wave) ou virement sont acceptés. L'administrateur active votre compte dès validation.",
    },
    {
      category: "files",
      q: "Les données de mes fichiers partagés sont-elles chiffrées et sécurisées ?",
      a: "Oui, tous vos fichiers téléversés bénéficient d'un stockage sécurisé Cloudflare R2 chiffré AES-256 avec la possibilité d'ajouter un mot de passe de protection, un quota maximal de téléchargements et une date d'expiration automatique.",
    },
    {
      category: "forms",
      q: "Puis-je exporter les réponses collectées par mes formulaires ?",
      a: "Absolument. Sur la page de gestion de chaque formulaire, vous disposez d'un bouton « Exporter CSV » qui génère instantanément une feuille de calcul compatible avec Microsoft Excel, Google Sheets et vos outils CRM.",
    },
    {
      category: "links",
      q: "Comment ajouter des tags de tracking UTM à mes liens courts ?",
      a: "Lors de la création ou modification d'un lien court, vous pouvez renseigner la source UTM (ex: whatsapp), le média (ex: status) et la campagne (ex: promo_rentree). Blipzy concatène proprement ces balises pour votre suivi Google Analytics.",
    },
    {
      category: "billing",
      q: "Quelles sont les limites du plan Gratuit ?",
      a: "Le forfait Gratuit à vie inclut 10 liens courts, 10 QR codes dynamiques, 1 formulaire actif et 5 fichiers partagés jusqu'à 25 Mo par fichier, avec 7 jours de rétention et d'historique statistique.",
    },
    {
      category: "qrcodes",
      q: "Puis-je personnaliser les couleurs et ajouter un logo sur mes QR codes ?",
      a: "Oui ! Le générateur de QR codes Blipzy vous permet de choisir les couleurs d'arrière-plan et des motifs, de sélectionner la forme des coins et des points, et d'intégrer votre logo personnalisé au centre.",
    },
    {
      category: "files",
      q: "Que se passe-t-il lorsqu'un fichier atteint sa date d'expiration ?",
      a: "Lorsqu'un fichier expire ou atteint son plafond de téléchargements, il est automatiquement désactivé. Toute personne ouvrant le lien verra une page indiquant que le fichier n'est plus accessible.",
    },
  ];

  const filteredFaqs = faqs.filter((f) => {
    const matchesCategory = activeCategory === "all" || f.category === activeCategory;
    const matchesSearch =
      !search ||
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSendTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    setSubmitting(true);
    setTicketError(null);

    try {
      const res = await billingApi.submitSupportTicket({
        subject: subject.trim(),
        message: message.trim(),
        category,
      });

      setTicketSuccess(res.message);
      setSubject("");
      setMessage("");
    } catch (err: any) {
      setTicketError(err.message || "Erreur lors de l'envoi de votre message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
            Centre d&apos;Aide &amp; Support
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Foire aux questions, guides pratiques et assistance directe avec notre équipe.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/22900000000?text=Bonjour%2C%20j%27ai%20besoin%20d%27aide%20sur%20Blipzy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-xs font-semibold text-emerald-400 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat WhatsApp direct</span>
          </a>
        </div>
      </div>

      {/* Search Input Box */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4 shadow-xl">
        <div className="max-w-xl mx-auto text-center space-y-2">
          <span className="text-[11px] font-mono text-neon-lime uppercase tracking-wider font-bold">
            Recherche de solutions
          </span>
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
            Comment pouvons-nous vous aider ?
          </h2>
        </div>

        <div className="max-w-2xl mx-auto relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher une question (QR code, fichiers, forfait, formulaires)..."
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime transition-colors"
          />
        </div>

        {/* Categories Chips */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                activeCategory === c.id
                  ? "bg-neon-lime text-white shadow-sm"
                  : "bg-[#111827] text-[#94A3B8] hover:text-[#F5F7FA] border border-[#263247]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Feature Pillars Fast Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Liens Courts", desc: "Redirections & UTMs", icon: Link2, href: "/app/links" },
          { title: "QR Codes", desc: "Design & QR Dynamiques", icon: QrCode, href: "/app/qr-codes" },
          { title: "Fichiers R2", desc: "Partage sécurisé & mots de passe", icon: Files, href: "/app/files" },
          { title: "Formulaires", desc: "Collecte & Export CSV", icon: FileSpreadsheet, href: "/app/forms" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] hover:border-neon-lime/40 transition-all group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center text-neon-lime mb-2 group-hover:scale-105 transition-transform">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-semibold text-xs text-[#F5F7FA]">{item.title}</h3>
              <p className="text-[11px] text-[#64748B] mt-0.5">{item.desc}</p>
            </Link>
          );
        })}
      </div>

      {/* FAQs List Section */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#1B2535]">
          <h2 className="text-base font-heading font-bold text-[#F5F7FA] flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-neon-lime" />
            <span>Foire aux questions ({filteredFaqs.length})</span>
          </h2>
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-xs text-neon-lime hover:underline"
            >
              Effacer la recherche
            </button>
          )}
        </div>

        {filteredFaqs.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#64748B]">
            Aucune question ne correspond à votre recherche. Utilisez le formulaire ci-dessous pour nous écrire !
          </div>
        ) : (
          <div className="divide-y divide-[#1B2535]">
            {filteredFaqs.map((faq, idx) => (
              <div key={idx} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full text-left flex items-center justify-between text-xs font-semibold text-[#F5F7FA] hover:text-neon-lime transition-colors"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      activeFaq === idx ? "rotate-90 text-neon-lime" : "text-[#64748B]"
                    }`}
                  />
                </button>
                {activeFaq === idx && (
                  <p className="mt-2.5 text-xs text-[#94A3B8] leading-relaxed pr-4 animate-in fade-in duration-200">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contact Support Form Section */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1B2535]">
          <div>
            <span className="text-[11px] font-mono text-signal-cyan font-bold uppercase tracking-wider">
              Assistance personnalisée
            </span>
            <h2 className="text-lg sm:text-xl font-heading font-bold text-[#F5F7FA] mt-0.5">
              Envoyer un message à l'équipe support
            </h2>
            <p className="text-xs text-[#94A3B8] mt-1">
              Votre message sera transmis instantanément à l'administrateur (<strong>kantchiezeckiel@gmail.com</strong>).
            </p>
          </div>

          <span className="text-xs text-[#64748B] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Réponse garantie sous 24h
          </span>
        </div>

        {ticketSuccess ? (
          <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3 animate-in fade-in">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
              Message envoyé avec succès !
            </h3>
            <p className="text-xs text-[#94A3B8] max-w-md mx-auto leading-relaxed">
              {ticketSuccess}
            </p>
            <button
              onClick={() => setTicketSuccess(null)}
              className="mt-2 px-4 py-2 rounded-xl bg-[#111827] text-xs font-semibold text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
            >
              Envoyer un autre message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendTicket} className="space-y-4">
            {ticketError && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{ticketError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Catégorie de la demande
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                >
                  <option value="Assistance technique">Assistance technique</option>
                  <option value="Facturation & changement de forfait">
                    Facturation &amp; changement de forfait
                  </option>
                  <option value="QR Codes & Liens">QR Codes &amp; Liens</option>
                  <option value="Fichiers & Formulaires">Fichiers &amp; Formulaires</option>
                  <option value="Suggestion ou partenariat">Suggestion ou partenariat</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  Sujet de votre message
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="ex: Question sur l'activation du plan Starter..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                Détail de votre message
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Décrivez votre question ou votre problème en détail..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime leading-relaxed"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[11px] text-[#64748B]">
                Connecté en tant que <strong>{user?.email}</strong>
              </span>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-neon-lime text-white text-xs font-heading font-bold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(47,111,255,0.25)] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Envoyer mon message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
