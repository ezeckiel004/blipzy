"use client";

import { asCaughtError } from "@/lib/errors";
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
import { useLanguage } from "@/lib/LanguageContext";
import { billingApi } from "@/lib/billingApi";

export default function HelpCenterPage() {
  const { user } = useAuth();
  const { language } = useLanguage();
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
    { id: "all", label: language === "fr" ? "Toutes les questions" : "All Questions" },
    { id: "links", label: language === "fr" ? "Liens courts" : "Short Links" },
    { id: "qrcodes", label: language === "fr" ? "QR Codes dynamiques" : "Dynamic QR Codes" },
    { id: "files", label: language === "fr" ? "Partage de fichiers" : "File Sharing" },
    { id: "forms", label: language === "fr" ? "Formulaires" : "Forms" },
    { id: "billing", label: language === "fr" ? "Forfaits & Facturation" : "Plans & Billing" },
  ];

  const faqs = [
    {
      category: "qrcodes",
      q: language === "fr"
        ? "Comment fonctionne la modification de destination d'un QR code dynamique ?"
        : "How does changing the destination of a dynamic QR code work?",
      a: language === "fr"
        ? "Un QR code dynamique pointe vers un lien court intermédiaire Blipzy. Lorsque vous mettez à jour l'URL ou le fichier de destination dans votre tableau de bord, la redirection s'adapte instantanément sans nécessiter de réimprimer votre support physique (menus, affiches, cartes de visite)."
        : "A dynamic QR code points to an intermediate Blipzy short link. When you update the destination URL or file in your dashboard, the redirection updates instantly without needing to reprint your physical materials (menus, flyers, business cards).",
    },
    {
      category: "billing",
      q: language === "fr"
        ? "Comment passer à un forfait supérieur (Starter ou Pro) ?"
        : "How do I upgrade to a higher plan (Starter or Pro)?",
      a: language === "fr"
        ? "Vous pouvez souscrire ou changer de forfait directement depuis la page Facturation. Les règlements par Mobile Money (MTN, Moov, Wave, Orange, Celtiis) en Francs CFA (XOF) ainsi que les demandes de virement/devis sont pris en charge."
        : "You can subscribe or upgrade directly from the Billing page. Payments via Mobile Money (MTN, Moov, Wave, Orange, Celtiis) in CFA Francs (XOF) as well as bank transfer quotes are supported.",
    },
    {
      category: "files",
      q: language === "fr"
        ? "Les données de mes fichiers partagés sont-elles chiffrées et sécurisées ?"
        : "Is my shared file data encrypted and secure?",
      a: language === "fr"
        ? "Oui, tous vos fichiers téléversés bénéficient d'un stockage sécurisé Cloudflare R2 chiffré AES-256 avec la possibilité d'ajouter un mot de passe de protection, un quota maximal de téléchargements et une date d'expiration automatique."
        : "Yes, all uploaded files benefit from secure Cloudflare R2 storage with AES-256 encryption, along with optional password protection, maximum download limits, and automatic expiration dates.",
    },
    {
      category: "forms",
      q: language === "fr"
        ? "Puis-je exporter les réponses collectées par mes formulaires ?"
        : "Can I export responses collected by my forms?",
      a: language === "fr"
        ? "Absolument. Sur la page de gestion de chaque formulaire, vous disposez d'un bouton « Exporter CSV » qui génère instantanément une feuille de calcul compatible avec Microsoft Excel, Google Sheets et vos outils CRM."
        : "Absolutely. On each form's management page, an 'Export CSV' button instantly generates a spreadsheet compatible with Microsoft Excel, Google Sheets, and CRM tools.",
    },
    {
      category: "links",
      q: language === "fr"
        ? "Comment ajouter des tags de tracking UTM à mes liens courts ?"
        : "How do I add UTM tracking tags to my short links?",
      a: language === "fr"
        ? "Lors de la création ou modification d'un lien court, vous pouvez renseigner la source UTM (ex: newsletter), le média (ex: email) et la campagne (ex: promo_rentree). Blipzy concatène proprement ces balises pour votre suivi Google Analytics."
        : "When creating or editing a short link, you can specify the UTM source (e.g. newsletter), medium (e.g. email), and campaign (e.g. spring_launch). Blipzy appends these tags cleanly for your Google Analytics tracking.",
    },
    {
      category: "billing",
      q: language === "fr"
        ? "Quelles sont les limites du plan Gratuit ?"
        : "What are the limits of the Free plan?",
      a: language === "fr"
        ? "Le forfait Gratuit à vie (0 F CFA) inclut 10 liens courts, 10 QR codes dynamiques, 1 formulaire actif et 5 fichiers partagés jusqu'à 25 Mo par fichier, avec 7 jours de rétention et d'historique statistique."
        : "The lifetime Free plan (0 F CFA) includes 10 short links, 10 dynamic QR codes, 1 active form, and 5 shared files up to 25 MB each, with 7 days of retention and analytics history.",
    },
    {
      category: "qrcodes",
      q: language === "fr"
        ? "Puis-je personnaliser les couleurs et ajouter un logo sur mes QR codes ?"
        : "Can I customize colors and add a logo to my QR codes?",
      a: language === "fr"
        ? "Oui ! Le générateur de QR codes Blipzy vous permet de choisir les couleurs d'arrière-plan et des motifs, de sélectionner la forme des coins et des points, et d'intégrer votre logo personnalisé au centre."
        : "Yes! The Blipzy QR code generator lets you choose background and pattern colors, select corner and dot styles, and embed your custom logo in the center.",
    },
    {
      category: "files",
      q: language === "fr"
        ? "Que se passe-t-il lorsqu'un fichier atteint sa date d'expiration ?"
        : "What happens when a file reaches its expiration date?",
      a: language === "fr"
        ? "Lorsqu'un fichier expire ou atteint son plafond de téléchargements, il est automatiquement désactivé. Toute personne ouvrant le lien verra une page indiquant que le fichier n'est plus accessible."
        : "When a file expires or reaches its download limit, it is automatically deactivated. Anyone accessing the link will see a page indicating that the file is no longer available.",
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

      setTicketSuccess(
        res.message ||
          (language === "fr"
            ? "Votre message a été envoyé avec succès !"
            : "Your message has been sent successfully!")
      );
      setSubject("");
      setMessage("");
    } catch (rawError) {
   const err = asCaughtError(rawError);
      setTicketError(
        err.message ||
          (language === "fr"
            ? "Erreur lors de l'envoi de votre message."
            : "Error sending your message.")
      );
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
            {language === "fr" ? "Centre d'Aide & Support" : "Help & Support Center"}
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? "Foire aux questions, guides pratiques et assistance directe avec notre équipe."
              : "Frequently asked questions, guides, and direct assistance with our team."}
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
            <span>{language === "fr" ? "Chat WhatsApp direct" : "Direct WhatsApp Chat"}</span>
          </a>
        </div>
      </div>

      {/* Search Input Box */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4 shadow-xl">
        <div className="max-w-xl mx-auto text-center space-y-2">
          <span className="text-[11px] font-mono text-neon-lime uppercase tracking-wider font-bold">
            {language === "fr" ? "Recherche de solutions" : "Search Solutions"}
          </span>
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
            {language === "fr" ? "Comment pouvons-nous vous aider ?" : "How can we help you today?"}
          </h2>
        </div>

        <div className="max-w-2xl mx-auto relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              language === "fr"
                ? "Rechercher une question (QR code, fichiers, forfait, formulaires)..."
                : "Search a question (QR codes, files, pricing, forms)..."
            }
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
                  ? "bg-neon-lime text-obsidian font-semibold shadow-sm"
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
          {
            title: language === "fr" ? "Liens Courts" : "Short Links",
            desc: language === "fr" ? "Redirections & UTMs" : "Redirects & UTMs",
            icon: Link2,
            href: "/app/links",
          },
          {
            title: "QR Codes",
            desc: language === "fr" ? "Design & QR Dynamiques" : "Design & Dynamic QR",
            icon: QrCode,
            href: "/app/qr-codes",
          },
          {
            title: language === "fr" ? "Fichiers R2" : "R2 Files",
            desc: language === "fr" ? "Partage sécurisé & mots de passe" : "Secure sharing & passwords",
            icon: Files,
            href: "/app/files",
          },
          {
            title: language === "fr" ? "Formulaires" : "Forms",
            desc: language === "fr" ? "Collecte & Export CSV" : "Data collection & CSV export",
            icon: FileSpreadsheet,
            href: "/app/forms",
          },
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
            <span>
              {language === "fr"
                ? `Foire aux questions (${filteredFaqs.length})`
                : `Frequently Asked Questions (${filteredFaqs.length})`}
            </span>
          </h2>
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-xs text-neon-lime hover:underline"
            >
              {language === "fr" ? "Effacer la recherche" : "Clear search"}
            </button>
          )}
        </div>

        {filteredFaqs.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#64748B]">
            {language === "fr"
              ? "Aucune question ne correspond à votre recherche. Utilisez le formulaire ci-dessous pour nous écrire !"
              : "No questions match your search. Use the contact form below to write to us!"}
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
              {language === "fr" ? "Assistance personnalisée" : "Dedicated Support"}
            </span>
            <h2 className="text-lg sm:text-xl font-heading font-bold text-[#F5F7FA] mt-0.5">
              {language === "fr" ? "Envoyer un message à l'équipe support" : "Send a message to the support team"}
            </h2>
            <p className="text-xs text-[#94A3B8] mt-1">
              {language === "fr"
                ? "Votre message sera transmis instantanément à notre équipe d'assistance technique."
                : "Your message will be sent directly to our technical support team."}
            </p>
          </div>

          <span className="text-xs text-[#64748B] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            {language === "fr" ? "Réponse garantie sous 24h" : "Guaranteed reply within 24h"}
          </span>
        </div>

        {ticketSuccess ? (
          <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3 animate-in fade-in">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-[#F5F7FA]">
              {language === "fr" ? "Message envoyé avec succès !" : "Message sent successfully!"}
            </h3>
            <p className="text-xs text-[#94A3B8] max-w-md mx-auto leading-relaxed">
              {ticketSuccess}
            </p>
            <button
              onClick={() => setTicketSuccess(null)}
              className="mt-2 px-4 py-2 rounded-xl bg-[#111827] text-xs font-semibold text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
            >
              {language === "fr" ? "Envoyer un autre message" : "Send another message"}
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
                  {language === "fr" ? "Catégorie de la demande" : "Request Category"}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                >
                  <option value="Assistance technique">
                    {language === "fr" ? "Assistance technique" : "Technical Support"}
                  </option>
                  <option value="Facturation & changement de forfait">
                    {language === "fr" ? "Facturation & changement de forfait" : "Billing & Plan Upgrades"}
                  </option>
                  <option value="QR Codes & Liens">
                    {language === "fr" ? "QR Codes & Liens" : "QR Codes & Short Links"}
                  </option>
                  <option value="Fichiers & Formulaires">
                    {language === "fr" ? "Fichiers & Formulaires" : "Files & Forms"}
                  </option>
                  <option value="Suggestion ou partenariat">
                    {language === "fr" ? "Suggestion ou partenariat" : "Feedback & Partnerships"}
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                  {language === "fr" ? "Sujet de votre message" : "Subject"}
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={
                    language === "fr"
                      ? "ex: Question sur l'activation du plan Starter..."
                      : "e.g. Question regarding Starter plan activation..."
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {language === "fr" ? "Détail de votre message" : "Message details"}
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  language === "fr"
                    ? "Décrivez votre question ou votre problème en détail..."
                    : "Describe your question or issue in detail..."
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime leading-relaxed"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[11px] text-[#64748B]">
                {language === "fr" ? "Connecté en tant que" : "Signed in as"}{" "}
                <strong>{user?.email}</strong>
              </span>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-bold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.25)] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>{language === "fr" ? "Envoi en cours..." : "Sending..."}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>{language === "fr" ? "Envoyer mon message" : "Send my message"}</span>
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
