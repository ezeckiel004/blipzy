"use client";

import { asCaughtError } from "@/lib/errors";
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
  Clock,
  Gift,
  PhoneCall,
  ExternalLink,
  AlertCircle,
  RefreshCw,
  Calendar,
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
  const [syncing, setSyncing] = useState(false);

  const handleSyncPayment = async () => {
    setSyncing(true);
    try {
      const res = await billingApi.syncLatestPayment();
      alert(res.message);
      if (res.transactionStatus === "APPROVED") {
        window.location.reload();
      }
    } catch (rawError) {
   const err = asCaughtError(rawError);
      alert(err.message || "Impossible de synchroniser le dernier paiement.");
    } finally {
      setSyncing(false);
    }
  };

  // Upgrade & Payment Modal State
  const [selectedPlan, setSelectedPlan] = useState<PlanDetails | null>(null);
  const [paymentMode, setPaymentMode] = useState<"SEBPAY" | "SUPPORT">("SEBPAY");
  
  // SebPay Form State
  const [country, setCountry] = useState("BJ");
  const [operator, setOperator] = useState("mtn");
  const [phone, setPhone] = useState("");
  const [paymentPendingRef, setPaymentPendingRef] = useState<string | null>(null);
  const [providerLink, setProviderLink] = useState<string | null>(null);
  
  // Support Form State
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [note, setNote] = useState("");

  // Common Modal State
  const [submitting, setSubmitting] = useState(false);
  const [trialSubmitting, setTrialSubmitting] = useState<string | null>(null);
  const [downgrading, setDowngrading] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState<string | null>(null);
  const [requestError, setRequestError] = useState<string | null>(null);

  const currentPlanKey = (user?.plan?.toUpperCase() || "FREE") as "FREE" | "STARTER" | "PRO" | "BUSINESS";
  const activePlan = BLIPZY_PLANS[currentPlanKey] || BLIPZY_PLANS.FREE;

  // Pré-sélection via query param (?plan=starter|pro|business)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const planParam = new URLSearchParams(window.location.search).get("plan")?.toUpperCase();
    if (planParam === "STARTER" || planParam === "PRO" || planParam === "BUSINESS") {
      if (planParam !== currentPlanKey) {
        setSelectedPlan(BLIPZY_PLANS[planParam]);
      }
    }
  }, [currentPlanKey]);

  // Calcul des jours d'essai restants et de l'abonnement
  const trialEndsDate = user?.trialEndsAt ? new Date(user.trialEndsAt) : null;
  const subEndsDate = user?.subscriptionEndsAt ? new Date(user.subscriptionEndsAt) : null;
  const now = new Date();
  const trialDaysRemaining = trialEndsDate
    ? Math.max(0, Math.ceil((trialEndsDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)))
    : 0;
  const subDaysRemaining = subEndsDate
    ? Math.max(0, Math.ceil((subEndsDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)))
    : 0;

  useEffect(() => {
    analyticsApi
      .getOverview("30d")
      .then((data) => setStats(data))
      .catch((err) => console.error("Erreur quotas:", err))
      .finally(() => setLoadingStats(false));
  }, []);

  // Polling du statut du paiement SebPay si une référence est active
  useEffect(() => {
    if (!paymentPendingRef) return;

    const interval = setInterval(async () => {
      try {
        const res = await billingApi.checkPaymentStatus(paymentPendingRef);
        if (res.status === "APPROVED") {
          setRequestSuccess("Félicitations ! Votre paiement SebPay a été validé. Votre abonnement est activé !");
          setPaymentPendingRef(null);
          setTimeout(() => {
            window.location.reload();
          }, 2000);
        } else if (res.status === "REJECTED" || res.status === "FAILED") {
          setRequestError("La transaction a été déclinée ou annulée sur votre téléphone. Veuillez réessayer.");
          setPaymentPendingRef(null);
        }
      } catch (err) {
        console.error("Erreur polling SebPay:", err);
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [paymentPendingRef]);

  const handleOpenPlanModal = (plan: PlanDetails) => {
    setSelectedPlan(plan);
    setRequestSuccess(null);
    setRequestError(null);
    setPaymentPendingRef(null);
    setProviderLink(null);
    setPhone("");
    setWhatsappNumber("");
    setNote("");
  };

  // Activation de la période d'essai de 30 jours
  const handleActivateTrial = async (plan: PlanDetails) => {
    setTrialSubmitting(plan.name);
    try {
      const res = await billingApi.activateTrial(plan.name);
      alert(res.message || `Votre période d'essai gratuit de 30 jours pour le plan ${plan.label} est activée !`);
      window.location.reload();
    } catch (rawError) {
   const err = asCaughtError(rawError);
      alert(err.message || "Erreur lors de l'activation de l'essai gratuit.");
    } finally {
      setTrialSubmitting(null);
    }
  };

  // Rétrogradation en 1 clic vers Gratuit
  const handleDowngradeToFree = async () => {
    if (!window.confirm("Voulez-vous vraiment repasser sur le forfait Gratuit ? Vos ressources existantes resteront intactes, mais les limites Gratuit s'appliqueront.")) {
      return;
    }
    setDowngrading(true);
    try {
      const res = await billingApi.downgradeToFree();
      alert(res.message || "Votre compte est désormais sur le forfait Gratuit.");
      window.location.reload();
    } catch (rawError) {
      const err = asCaughtError(rawError);
      alert(err.message || "Erreur lors de la rétrogradation vers le forfait Gratuit.");
    } finally {
      setDowngrading(false);
    }
  };

  // Traitement du paiement SebPay ou demande manuelle
  const handleConfirmModalAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setSubmitting(true);
    setRequestError(null);

    if (paymentMode === "SEBPAY") {
      if (!phone.trim()) {
        setRequestError("Veuillez saisir votre numéro de téléphone Mobile Money.");
        setSubmitting(false);
        return;
      }

      try {
        const res = await billingApi.initiatePayment({
          plan: selectedPlan.name,
          phone: phone.trim(),
          operator,
          country,
        });

        if (res.status === "APPROVED") {
          setRequestSuccess("Paiement validé avec succès ! Votre abonnement est actif.");
          setTimeout(() => window.location.reload(), 1500);
        } else {
          setPaymentPendingRef(res.externalReference);
          if (res.providerLink) {
            setProviderLink(res.providerLink);
          }
          setRequestSuccess(res.message);
        }
      } catch (rawError) {
   const err = asCaughtError(rawError);
        setRequestError(err.message || "Erreur lors de l'initialisation du paiement SebPay.");
      } finally {
        setSubmitting(false);
      }
    } else {
      // Mode Support / Virement / Devis
      try {
        const res = await billingApi.requestPlanChange({
          requestedPlan: selectedPlan.name,
          paymentMethod: "Demande directe / Support",
          whatsappNumber: whatsappNumber.trim() || undefined,
          note: note.trim() || undefined,
        });

        setRequestSuccess(res.message || b.requestSuccess(selectedPlan.label));
      } catch (rawError) {
   const err = asCaughtError(rawError);
        setRequestError(err.message || b.requestError);
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Banner Trial actif */}
      {user?.planStatus === "TRIAL" && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-neon-lime/20 via-signal-cyan/20 to-purple-500/20 border border-neon-lime/40 text-[#F5F7FA] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-neon-lime text-obsidian font-bold">
              <Gift className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <p className="font-heading font-bold text-sm sm:text-base text-[#F5F7FA]">
                🎉 Période d’essai gratuite de 30 jours active (Plan {activePlan.label})
              </p>
              <p className="text-xs text-[#94A3B8]">
                Profitez de toutes les fonctionnalités avancées pendant encore{" "}
                <span className="text-neon-lime font-bold font-mono">{trialDaysRemaining} jour(s)</span>.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleOpenPlanModal(activePlan)}
            className="py-2 px-4 rounded-xl bg-neon-lime text-obsidian text-xs font-bold hover:bg-lime-hover transition-colors shrink-0 shadow-md"
          >
            Souscrire maintenant
          </button>
        </div>
      )}

      {/* Banner Abonnement ou Essai Expiré */}
      {user?.planStatus === "EXPIRED" && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-[#F5F7FA] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 font-bold shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="font-heading font-bold text-sm sm:text-base text-amber-300">
                Votre période d&apos;essai ou abonnement est arrivé à échéance
              </p>
              <p className="text-xs text-[#94A3B8]">
                Votre compte est actuellement sur le forfait Gratuit. Vos données et ressources existantes restent intactes, mais l&apos;ajout de nouvelles ressources est limité aux quotas Gratuits.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleOpenPlanModal(BLIPZY_PLANS.STARTER)}
            className="py-2 px-4 rounded-xl bg-amber-400 text-obsidian text-xs font-bold hover:bg-amber-300 transition-colors shrink-0 shadow-md cursor-pointer"
          >
            Souscrire un abonnement
          </button>
        </div>
      )}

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
          <button
            onClick={handleSyncPayment}
            disabled={syncing}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neon-lime/10 hover:bg-neon-lime/20 border border-neon-lime/30 text-xs font-semibold text-neon-lime transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
            <span>{syncing ? 'Vérification...' : 'Synchroniser mon paiement'}</span>
          </button>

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
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                user?.planStatus === "TRIAL"
                  ? "bg-purple-500/10 text-purple-300 border border-purple-500/30"
                  : user?.planStatus === "EXPIRED"
                  ? "bg-amber-500/10 text-amber-300 border border-amber-500/30"
                  : "bg-neon-lime/10 text-neon-lime border border-neon-lime/20"
              }`}>
                <ShieldCheck className="w-3.5 h-3.5" />
                {user?.planStatus === "TRIAL"
                  ? "Essai 30j gratuit"
                  : user?.planStatus === "EXPIRED"
                  ? "Expiré (Forfait Gratuit)"
                  : b.activeBadge}
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              {activePlan.description}
            </p>

            {user?.planStatus === "ACTIVE" && subEndsDate && (
              <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 rounded-xl bg-neon-lime/10 border border-neon-lime/20 text-xs text-[#F5F7FA]">
                <Calendar className="w-3.5 h-3.5 text-neon-lime shrink-0" />
                <span>
                  Abonnement actif jusqu&apos;au{" "}
                  <strong className="font-semibold text-neon-lime">
                    {subEndsDate.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                  </strong>{" "}
                  ({subDaysRemaining} jour{subDaysRemaining > 1 ? "s" : ""} restant{subDaysRemaining > 1 ? "s" : ""})
                </span>
              </div>
            )}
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
            Profitez de <span className="text-neon-lime font-bold">30 jours d’essai gratuit</span> sans engagement sur tous nos plans payants !
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          {Object.values(BLIPZY_PLANS).map((plan) => {
            const isCurrent = plan.name === currentPlanKey;
            const canStartTrial = !user?.hasUsedTrial && plan.name !== "FREE" && user?.planStatus !== "ACTIVE";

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

                  <p className="text-xs text-[#94A3B8] mb-4 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Badge 30j essai gratuit */}
                  {plan.name !== "FREE" && (
                    <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-neon-lime/10 border border-neon-lime/30 text-neon-lime text-[11px] font-bold">
                      <Gift className="w-3.5 h-3.5 shrink-0" />
                      <span>30 jours d’essai gratuit inclus</span>
                    </div>
                  )}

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

                <div className="mt-8 pt-4 space-y-2">
                  {canStartTrial && (
                    <button
                      onClick={() => handleActivateTrial(plan)}
                      disabled={trialSubmitting === plan.name}
                      className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-neon-lime to-emerald-400 text-obsidian text-xs font-heading font-bold hover:brightness-110 transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                    >
                      {trialSubmitting === plan.name ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Activation...</span>
                        </>
                      ) : (
                        <>
                          <Gift className="w-3.5 h-3.5" />
                          <span>Tester 30 jours (0 F CFA)</span>
                        </>
                      )}
                    </button>
                  )}

                  {isCurrent ? (
                    <button
                      disabled
                      className="w-full py-2.5 px-4 rounded-xl bg-[#111827] text-[#94A3B8] text-xs font-semibold border border-[#263247] cursor-default"
                    >
                      {b.currentPlanBtn}
                    </button>
                  ) : plan.name === "FREE" ? (
                    <button
                      onClick={handleDowngradeToFree}
                      disabled={downgrading}
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-heading font-semibold transition-all cursor-pointer shadow-md bg-[#1B2535] text-[#F5F7FA] hover:bg-[#263247] disabled:opacity-50"
                    >
                      {downgrading ? "Rétrogradation..." : "Rétrograder vers Gratuit"}
                    </button>
                  ) : (
                    <button
                      onClick={() => handleOpenPlanModal(plan)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-heading font-semibold transition-all cursor-pointer shadow-md ${
                        plan.popular
                          ? "bg-signal-cyan text-obsidian hover:bg-cyan-300"
                          : "bg-[#1B2535] text-[#F5F7FA] hover:bg-[#263247]"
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

      {/* Upgrade & SebPay Payment Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in overflow-y-auto">
          <div className="w-full max-w-lg rounded-3xl bg-[#0D1320] border border-[#263247] shadow-2xl p-6 sm:p-8 space-y-6 animate-in zoom-in-95 my-8">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono text-neon-lime font-bold uppercase tracking-wider">
                  Passerelle de paiement sécurisée
                </span>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F5F7FA] mt-0.5">
                  Abonnement {selectedPlan.label}
                </h3>
                <p className="text-xs text-[#94A3B8] mt-1">
                  Payez par Mobile Money (MTN, Moov, Wave, Celtiis, Orange) ou demandez un virement/devis
                </p>
              </div>
              <button
                onClick={() => setSelectedPlan(null)}
                className="p-1.5 rounded-xl bg-[#111827] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Plan Price recap */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between">
              <div>
                <p className="text-xs text-[#94A3B8]">Montant de la souscription :</p>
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

            {/* Mode selection tabs */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#111827] border border-[#263247] text-xs">
              <button
                type="button"
                onClick={() => setPaymentMode("SEBPAY")}
                className={`py-2 rounded-lg font-semibold transition-all cursor-pointer ${
                  paymentMode === "SEBPAY"
                    ? "bg-neon-lime text-obsidian shadow-sm"
                    : "text-[#94A3B8] hover:text-[#F5F7FA]"
                }`}
              >
                Mobile Money (SebPay)
              </button>
              <button
                type="button"
                onClick={() => setPaymentMode("SUPPORT")}
                className={`py-2 rounded-lg font-semibold transition-all cursor-pointer ${
                  paymentMode === "SUPPORT"
                    ? "bg-neon-lime text-obsidian shadow-sm"
                    : "text-[#94A3B8] hover:text-[#F5F7FA]"
                }`}
              >
                Devis / Virement Support
              </button>
            </div>

            {requestSuccess ? (
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 space-y-4 text-center">
                <CheckCircle2 className="w-10 h-10 mx-auto" />
                <p className="text-xs font-medium leading-relaxed">{requestSuccess}</p>
                {providerLink && (
                  <a
                    href={providerLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl bg-signal-cyan text-obsidian text-xs font-bold hover:bg-cyan-300 transition-colors"
                  >
                    <span>Ouvrir le lien de paiement (Wave)</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {paymentPendingRef && (
                  <div className="p-3 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#94A3B8] space-y-2">
                    <Loader2 className="w-5 h-5 mx-auto animate-spin text-neon-lime" />
                    <p>En attente de votre confirmation USSD sur mobile...</p>
                    <p className="text-[10px] font-mono text-[#64748B]">Réf: {paymentPendingRef}</p>
                  </div>
                )}
                <button
                  onClick={() => setSelectedPlan(null)}
                  className="mt-2 py-2 px-6 rounded-xl bg-[#1B2535] text-[#F5F7FA] text-xs font-bold hover:bg-[#263247] transition-colors cursor-pointer"
                >
                  {b.close}
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmModalAction} className="space-y-4">
                {requestError && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{requestError}</span>
                  </div>
                )}

                {paymentMode === "SEBPAY" ? (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                          Pays :
                        </label>
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                        >
                          <option value="BJ">🇧🇯 Bénin</option>
                          <option value="CI">🇨🇮 Côte d&apos;Ivoire</option>
                          <option value="SN">🇸🇳 Sénégal</option>
                          <option value="TG">🇹🇬 Togo</option>
                          <option value="BF">🇧🇫 Burkina Faso</option>
                          <option value="ML">🇲🇱 Mali</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                          Opérateur :
                        </label>
                        <select
                          value={operator}
                          onChange={(e) => setOperator(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                        >
                          <option value="mtn">MTN Mobile Money</option>
                          <option value="moov">Moov Money</option>
                          <option value="celtiis">Celtiis Cash</option>
                          <option value="wave">Wave</option>
                          <option value="orange">Orange Money</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                        Numéro de téléphone Mobile Money :
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ex: 97000000 ou 22997000000"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime font-mono"
                      />
                    </div>
                  </>
                ) : (
                  <>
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
                  </>
                )}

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
                        Traitement...
                      </>
                    ) : paymentMode === "SEBPAY" ? (
                      "Payer maintenant via SebPay"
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
