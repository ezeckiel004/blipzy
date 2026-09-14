"use client";

import React, { useState, useEffect } from "react";
import {
  CreditCard,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Check,
  Loader2,
  X,
  MessageCircle,
  Link2,
  QrCode,
  Files,
  FileSpreadsheet,
} from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useLanguage } from "@/lib/LanguageContext";
import { BLIPZY_PLANS, billingApi, PlanDetails } from "@/lib/billingApi";
import { analyticsApi, OverviewAnalyticsData } from "@/lib/analyticsApi";

export default function BillingPage() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const b = t.dashboardBilling;

  const [stats, setStats] = useState<OverviewAnalyticsData | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  // Upgrade Modal state
  const [selectedPlan, setSelectedPlan] = useState<PlanDetails | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("Credit / Debit Card (Visa, Mastercard)");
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
        res.message || b.requestSuccess(selectedPlan.label)
      );
    } catch (err: any) {
      setRequestError(err.message || b.requestError);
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
            {b.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {b.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/22900000000?text=Hello%2C%20I%20would%20like%20to%20activate%20a%20Blipzy%20plan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>{b.whatsappSupport}</span>
          </a>
        </div>
      </div>

      {/* Current Subscription Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-neon-lime/5 blur-3xl pointer-events-none -z-10" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neon-lime font-bold">
              {b.activeFormula}
            </span>
            <div className="flex items-center gap-3 mt-1">
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#F5F7FA]">
                {b.planPrefix} {activePlan.label}
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-neon-lime/10 text-neon-lime border border-neon-lime/20 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                {b.activeBadge}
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
            {b.realTimeQuotas} :
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Liens */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#94A3B8] flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-neon-lime" /> Liens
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
                  <Files className="w-3.5 h-3.5 text-purple-400" /> Fichiers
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

      {/* Plans Comparison & Upgrade Selection */}
      <div className="space-y-4">
        <div>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#F5F7FA]">
            {b.availablePlans}
          </h2>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            {b.availablePlansSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          {Object.values(BLIPZY_PLANS).map((plan) => {
            const isCurrent = plan.name === currentPlanKey;

            return (
              <div
                key={plan.name}
                className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  isCurrent
                    ? "bg-[#0D1320] border-2 border-neon-lime shadow-[0_0_30px_rgba(199,255,0,0.15)] scale-[1.01]"
                    : plan.popular
                    ? "bg-[#0D1320] border-2 border-signal-cyan/50 hover:border-signal-cyan hover:-translate-y-1"
                    : "bg-[#0D1320] border border-[#263247] hover:border-[#344158] hover:-translate-y-1"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-signal-cyan text-obsidian text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    {b.popularBadge}
                  </div>
                )}
                {plan.badge && !plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-neon-lime text-obsidian text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    {b.recommendedBadge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-heading font-bold text-[#F5F7FA]">
                      {plan.label}
                    </h3>
                  </div>

                  <div className="mb-4">
                    <span className="text-3xl font-heading font-bold text-[#F5F7FA]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#64748B] block mt-0.5">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-xs text-[#94A3B8] mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Feature list */}
                  <div className="space-y-2.5 pt-4 border-t border-[#1B2535] text-xs">
                    {plan.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-neon-lime shrink-0 mt-0.5" />
                        <span className="text-[#94A3B8]">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  {isCurrent ? (
                    <button
                      disabled
                      className="w-full py-2.5 px-4 rounded-xl bg-[#111827] text-[#94A3B8] text-xs font-semibold border border-[#263247] cursor-default"
                    >
                      {b.currentPlanBtn}
                    </button>
                  ) : (
                    <button
                      onClick={() => handleOpenPlanModal(plan)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-heading font-semibold transition-all cursor-pointer shadow-md ${
                        plan.popular
                          ? "bg-signal-cyan text-obsidian hover:bg-cyan-300"
                          : "bg-neon-lime text-obsidian hover:bg-lime-hover"
                      }`}
                    >
                      {b.choosePlanBtn}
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
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-[#0D1320] border border-[#263247] shadow-2xl p-6 sm:p-8 space-y-6 animate-in zoom-in-95">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono text-neon-lime font-bold uppercase tracking-wider">
                  Mise à niveau
                </span>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F5F7FA] mt-0.5">
                  {b.upgradeModalTitle(selectedPlan.label)}
                </h3>
                <p className="text-xs text-[#94A3B8] mt-1">
                  {b.upgradeModalDesc}
                </p>
              </div>
              <button
                onClick={() => setSelectedPlan(null)}
                className="p-1.5 rounded-xl bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Price recap pill */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between">
              <div>
                <p className="text-xs text-[#94A3B8]">Montant de l'abonnement :</p>
                <p className="font-heading font-bold text-xl text-[#F5F7FA]">
                  {selectedPlan.price}{" "}
                  <span className="text-xs font-normal text-[#64748B]">
                    {selectedPlan.period}
                  </span>
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-neon-lime/10 text-neon-lime border border-neon-lime/30 text-xs font-semibold">
                {selectedPlan.name}
              </span>
            </div>

            {requestSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 space-y-3 text-center">
                <CheckCircle2 className="w-8 h-8 mx-auto" />
                <p className="text-xs font-medium">{requestSuccess}</p>
                <button
                  onClick={() => setSelectedPlan(null)}
                  className="mt-2 py-2 px-6 rounded-xl bg-neon-lime text-obsidian text-xs font-bold hover:bg-lime-hover transition-colors cursor-pointer"
                >
                  {b.close}
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmRequest} className="space-y-4">
                {requestError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                    {requestError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                    {b.paymentMethodLabel}
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                  >
                    <option value="Credit / Debit Card (Visa, Mastercard, Amex)">
                      Carte bancaire internationale (Visa, Mastercard, Amex)
                    </option>
                    <option value="Mobile Money (MTN MoMo, Moov Money, Wave, Orange)">
                      Mobile Money (MTN, Moov, Wave, Orange Money)
                    </option>
                    <option value="PayPal / Stripe">
                      PayPal / Stripe Direct
                    </option>
                    <option value="Virement Bancaire / Facture Proforma">
                      Virement Bancaire (Sociétés &amp; Écoles)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                    {b.whatsappLabel}
                  </label>
                  <input
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder={b.whatsappPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                    {b.noteLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={b.notePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(null)}
                    className="py-2.5 px-4 rounded-xl text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA] transition-colors cursor-pointer"
                  >
                    {b.close}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="py-2.5 px-5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.25)] flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        {b.submittingRequest}
                      </>
                    ) : (
                      b.submitRequest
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
