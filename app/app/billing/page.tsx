"use client";

import React, { useState, useEffect } from "react";
import {
  CreditCard,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Check,
  Loader2,
  X,
  MessageCircle,
  Mail,
  Send,
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { BLIPZY_PLANS, billingApi, PlanDetails } from "@/lib/billingApi";
import { analyticsApi, OverviewAnalyticsData } from "@/lib/analyticsApi";

export default function BillingPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<OverviewAnalyticsData | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  // Upgrade Modal state
  const [selectedPlan, setSelectedPlan] = useState<PlanDetails | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("Mobile Money (MTN MoMo, Moov Money, Wave)");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState<string | null>(null);
  const [requestError, setRequestError] = useState<string | null>(null);

  const currentPlanKey = (user?.plan?.toUpperCase() || "FREE") as "FREE" | "STARTER" | "PRO" | "BUSINESS";
  const activePlan = BLIPZY_PLANS[currentPlanKey] || BLIPZY_PLANS.FREE;

  useEffect(() => {
    analyticsApi
      .getOverview("30d")
      .then((data) => setStats(data))
      .catch((err) => console.error("Erreur quotas:", err))
      .finally(() => setLoadingStats(false));
  }, []);

  const handleOpenPlanModal = (plan: PlanDetails) => {
    setSelectedPlan(plan);
    setRequestSuccess(null);
    setRequestError(null);
    setWhatsappNumber("");
    setNote("");
  };

  const handleConfirmRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setSubmitting(true);
    setRequestError(null);

    try {
      const res = await billingApi.requestPlanChange({
        requestedPlan: selectedPlan.name,
        paymentMethod,
        whatsappNumber: whatsappNumber.trim() || undefined,
        note: note.trim() || undefined,
      });

      setRequestSuccess(
        res.message ||
          `Votre demande pour le plan ${selectedPlan.label} a bien été envoyée à l'administrateur ! Vous serez contacté très rapidement.`
      );
    } catch (err: any) {
      setRequestError(err.message || "Erreur lors de l'envoi de votre demande. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="pb-6 border-b border-[#1B2535] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
            Facturation &amp; Forfaits
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Gérez votre abonnement, consultez vos quotas réels et passez au forfait supérieur en toute simplicité.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/22900000000?text=Bonjour%2C%20je%20souhaite%20activer%20un%20abonnement%20Blipzy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Assistance WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Current Subscription Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-neon-lime/5 blur-3xl pointer-events-none -z-10" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neon-lime font-bold">
              Votre formule active
            </span>
            <div className="flex items-center gap-3 mt-1">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#F5F7FA]">
                Plan {activePlan.label}
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-neon-lime/10 text-neon-lime border border-neon-lime/20 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Actif
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              {activePlan.description}
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA] block">
              {activePlan.price}
            </span>
            <span className="text-xs text-[#64748B]">{activePlan.period}</span>
          </div>
        </div>

        {/* Real Resource Usage Gauges */}
        <div className="pt-4 border-t border-[#1B2535]">
          <span className="text-xs font-semibold text-[#94A3B8] block mb-3">
            Utilisation de vos quotas pour le forfait {activePlan.label} :
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Liens */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#94A3B8] flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-neon-lime" /> Liens actifs
                </span>
                <span className="font-mono text-[#F5F7FA] font-semibold">
                  {stats?.summary.totalLinks || 0} / {activePlan.limits.links}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#1B2535] overflow-hidden">
                <div
                  className="h-full bg-neon-lime rounded-full"
                  style={{
                    width:
                      typeof activePlan.limits.links === "number"
                        ? `${Math.min(
                            ((stats?.summary.totalLinks || 0) / activePlan.limits.links) * 100,
                            100
                          )}%`
                        : "8%",
                  }}
                />
              </div>
            </div>

            {/* QR Codes */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#94A3B8] flex items-center gap-1.5">
                  <QrCode className="w-3.5 h-3.5 text-signal-cyan" /> QR Codes
                </span>
                <span className="font-mono text-[#F5F7FA] font-semibold">
                  {stats?.summary.totalQrs || 0} / {activePlan.limits.qrCodes}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#1B2535] overflow-hidden">
                <div
                  className="h-full bg-signal-cyan rounded-full"
                  style={{
                    width:
                      typeof activePlan.limits.qrCodes === "number"
                        ? `${Math.min(
                            ((stats?.summary.totalQrs || 0) / activePlan.limits.qrCodes) * 100,
                            100
                          )}%`
                        : "12%",
                  }}
                />
              </div>
            </div>

            {/* Fichiers */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#94A3B8] flex items-center gap-1.5">
                  <Files className="w-3.5 h-3.5 text-purple-400" /> Fichiers stockés
                </span>
                <span className="font-mono text-[#F5F7FA] font-semibold">
                  {stats?.summary.totalFiles || 0} / {activePlan.limits.files}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#1B2535] overflow-hidden">
                <div
                  className="h-full bg-purple-400 rounded-full"
                  style={{
                    width:
                      typeof activePlan.limits.files === "number"
                        ? `${Math.min(
                            ((stats?.summary.totalFiles || 0) / activePlan.limits.files) * 100,
                            100
                          )}%`
                        : "15%",
                  }}
                />
              </div>
            </div>

            {/* Formulaires */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#94A3B8] flex items-center gap-1.5">
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> Formulaires
                </span>
                <span className="font-mono text-[#F5F7FA] font-semibold">
                  {stats?.summary.totalForms || 0} / {activePlan.limits.forms}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#1B2535] overflow-hidden">
                <div
                  className="h-full bg-emerald-400 rounded-full"
                  style={{
                    width:
                      typeof activePlan.limits.forms === "number"
                        ? `${Math.min(
                            ((stats?.summary.totalForms || 0) / activePlan.limits.forms) * 100,
                            100
                          )}%`
                        : "10%",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Available Plans Comparison */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-[#F5F7FA]">
            Choisissez votre forfait Blipzy
          </h2>
          <p className="text-xs text-[#94A3B8] mt-1">
            Sélectionnez le plan adapté à vos besoins. Dès validation, notre équipe active instantanément vos nouveaux quotas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {Object.values(BLIPZY_PLANS).map((plan) => {
            const isCurrent = plan.name === currentPlanKey;

            return (
              <div
                key={plan.name}
                className={`p-6 rounded-3xl bg-[#0D1320] border transition-all flex flex-col justify-between relative ${
                  plan.popular
                    ? "border-neon-lime/60 shadow-[0_0_30px_rgba(47,111,255,0.12)] ring-1 ring-neon-lime/30"
                    : isCurrent
                    ? "border-emerald-500/40"
                    : "border-[#263247] hover:border-[#344158]"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-6 px-2.5 py-0.5 rounded-full bg-neon-lime text-white text-[10px] font-heading font-bold tracking-wide uppercase shadow-sm">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-lg text-[#F5F7FA]">
                      {plan.label}
                    </h3>
                    {isCurrent && (
                      <span className="text-[10px] text-emerald-400 font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                        Actuel
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed min-h-[36px]">
                    {plan.description}
                  </p>

                  <div className="mt-4 pb-4 border-b border-[#1B2535]">
                    <span className="font-heading font-bold text-2xl text-[#F5F7FA]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#64748B] block mt-0.5">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-xs text-[#94A3B8]">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-neon-lime shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  {isCurrent ? (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-xl bg-[#151C2B] text-[#64748B] font-semibold text-xs border border-[#263247] cursor-default"
                    >
                      Forfait actuel
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenPlanModal(plan)}
                      className={`w-full py-2.5 rounded-xl font-heading font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        plan.popular
                          ? "bg-neon-lime text-white hover:bg-lime-hover shadow-[0_0_20px_rgba(47,111,255,0.25)]"
                          : "bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-[#F5F7FA]"
                      }`}
                    >
                      <span>Passer à {plan.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Upgrade Request Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="max-w-lg w-full rounded-3xl bg-[#0D1320] border border-[#263247] p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-[#64748B] hover:text-[#F5F7FA] hover:bg-[#111827] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {requestSuccess ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(16,185,129,0.2)]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#F5F7FA]">
                  Demande transmise avec succès !
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed max-w-sm mx-auto">
                  {requestSuccess}
                </p>
                <div className="p-3.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#94A3B8] space-y-1">
                  <span className="font-semibold text-[#F5F7FA] block">
                    Un email a été envoyé à l'administrateur
                  </span>
                  <span>
                    Votre forfait sera mis à jour dès réception. Vous pouvez également échanger directement sur WhatsApp.
                  </span>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                  <button
                    onClick={() => setSelectedPlan(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#151C2B] text-xs font-semibold text-[#F5F7FA] hover:bg-[#1B2535] transition-colors"
                  >
                    Fermer
                  </button>
                  <a
                    href={`https://wa.me/22900000000?text=Bonjour%2C%20je%20viens%20de%20demander%20le%20plan%20${selectedPlan.label}%20sur%20Blipzy%20(Email%3A%20${encodeURIComponent(
                      user?.email || ""
                    )})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-neon-lime text-white text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(47,111,255,0.25)] flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Administrateur</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmRequest} className="space-y-5">
                <div>
                  <span className="text-[11px] font-mono uppercase text-neon-lime font-bold tracking-wider">
                    Demande de changement de forfait
                  </span>
                  <h3 className="text-xl font-heading font-bold text-[#F5F7FA] mt-1">
                    Passer au plan {selectedPlan.label}
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Tarif : <strong>{selectedPlan.price}</strong> ({selectedPlan.period}). Votre demande sera immédiatement envoyée à l'administrateur.
                  </p>
                </div>

                {requestError && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300">
                    {requestError}
                  </div>
                )}

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-semibold text-[#F5F7FA] mb-1.5">
                      Numéro WhatsApp <span className="text-neon-lime">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="ex: +229 97 00 00 00"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime font-medium"
                    />
                    <p className="text-[11px] text-[#64748B] mt-1">
                      L'administrateur vous contactera sur ce numéro WhatsApp pour finaliser l'activation.
                    </p>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#F5F7FA] mb-1.5">
                      Mode de règlement souhaité
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                    >
                      <option value="Mobile Money (MTN MoMo, Moov Money, Wave)">
                        Mobile Money (MTN MoMo, Moov Money, Wave)
                      </option>
                      <option value="Carte bancaire (Visa / Mastercard)">
                        Carte bancaire (Visa / Mastercard)
                      </option>
                      <option value="Virement bancaire / Facture entreprise">
                        Virement bancaire / Facture entreprise
                      </option>
                      <option value="Autre arrangement">Autre arrangement</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#F5F7FA] mb-1.5">
                      Message ou instruction particulière (facultatif)
                    </label>
                    <textarea
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Précisez votre numéro pour le paiement ou toute question..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime leading-relaxed"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#111827] border border-[#263247] space-y-1 text-[11px] text-[#94A3B8]">
                    <span className="font-semibold text-[#F5F7FA] block">
                      Comment ça marche ?
                    </span>
                    <span>
                      En cliquant sur confirmer, un email complet est envoyé à l'administrateur <strong>kantchiezeckiel@gmail.com</strong> avec vos coordonnées ({user?.email}) pour vous activer votre nouveau plan.
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(null)}
                    className="px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
                  >
                    Annuler
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 rounded-xl bg-neon-lime text-white text-xs font-heading font-bold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(47,111,255,0.25)] flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Transmission...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Confirmer ma demande</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
