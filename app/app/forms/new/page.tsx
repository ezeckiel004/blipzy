"use client";

import { asCaughtError } from "@/lib/errors";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Plus,
  Trash2,
  FileSpreadsheet,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Copy,
  ExternalLink,
  QrCode as QrIcon,
  ChevronUp,
  ChevronDown,
  Settings,
  Eye,
  Type,
  AlignLeft,
  Mail,
  Phone,
  List,
  CheckSquare,
  UploadCloud,
  FileText,
  Loader2,
  Star,
  BarChart3,
  ToggleLeft,
  Calendar,
  Clock,
  Globe,
  PenTool,
  SeparatorHorizontal,
  Hash,
  GraduationCap,
  ShieldAlert,
  Mic,
  Volume2,
  Lock,
} from "lucide-react";
import { formsApi, FormFieldDefinition, getBaseUrl, UserFormQuotas, normalizeFieldType } from "@/lib/formsApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";
import { useLanguage } from "@/lib/LanguageContext";
import { useAuth } from "@/lib/AuthContext";
import { useDashboard } from "@/lib/DashboardContext";
import { AiAssistantStudioModal } from "@/components/dashboard/AiAssistantStudioModal";
import { AiGeneratedForm } from "@/lib/aiAssistantApi";

const createFieldId = () => `field-${Date.now()}`;

export default function NewFormPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const { user } = useAuth();
  const { activeWorkspacePlan } = useDashboard();

  const [quotas, setQuotas] = useState<UserFormQuotas | null>(null);
  const effectivePlan = (quotas?.plan || activeWorkspacePlan || user?.plan || "FREE").toUpperCase();
  const canUseExamMode =
    effectivePlan === "PRO" ||
    effectivePlan === "BUSINESS" ||
    (user?.role || "").toUpperCase() === "ADMIN";
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [submitButtonText, setSubmitButtonText] = useState(
    language === "fr" ? "Envoyer ma réponse" : "Submit my response"
  );
  const [successMessage, setSuccessMessage] = useState(
    language === "fr"
      ? "Merci pour votre réponse ! Nous avons bien enregistré vos informations."
      : "Thank you for your response! We have recorded your information."
  );
  const [redirectUrl, setRedirectUrl] = useState("");

  // Exam Mode states
  const [isExamMode, setIsExamMode] = useState(false);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number | "">("");
  const [maxViolations, setMaxViolations] = useState<number>(3);
  const [blockCopyPaste, setBlockCopyPaste] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  const handleApplyAiForm = (data: AiGeneratedForm) => {
    if (data.title) setTitle(data.title);
    if (data.description) setDescription(data.description);
    if (data.slug) setSlug(data.slug);
    if (data.submitButtonText) setSubmitButtonText(data.submitButtonText);
    if (data.successMessage) setSuccessMessage(data.successMessage);
    if (typeof data.isExamMode === "boolean") setIsExamMode(canUseExamMode ? data.isExamMode : false);
    if (data.timeLimitMinutes) setTimeLimitMinutes(data.timeLimitMinutes);
    if (typeof data.blockCopyPaste === "boolean") setBlockCopyPaste(data.blockCopyPaste);
    if (Array.isArray(data.fieldsConfig) && data.fieldsConfig.length > 0) {
      setFields(data.fieldsConfig as FormFieldDefinition[]);
    }
  };

  const [fields, setFields] = useState<FormFieldDefinition[]>([
    {
      id: "field-1",
      label: language === "fr" ? "Nom & Prénom" : "Full Name",
      type: "text",
      required: true,
      placeholder: language === "fr" ? "ex: Jean Dupont" : "e.g. John Doe",
    },
    {
      id: "field-2",
      label: language === "fr" ? "Adresse email" : "Email Address",
      type: "email",
      required: true,
      placeholder: "john.doe@example.com",
    },
    {
      id: "field-3",
      label: language === "fr" ? "Numéro de téléphone (WhatsApp)" : "Phone Number (WhatsApp)",
      type: "phone",
      required: false,
      placeholder: "+1 234 567 8900",
    },
    {
      id: "field-4",
      label: language === "fr" ? "Votre message ou commentaire" : "Your message or comment",
      type: "textarea",
      required: false,
      placeholder: language === "fr" ? "Dites-nous en plus..." : "Tell us more...",
    },
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Success state
  const [createdForm, setCreatedForm] = useState<{
    id: string;
    slug: string;
    title: string;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    formsApi.getQuotas().then(setQuotas).catch(() => {});
  }, []);

  const addField = (type: FormFieldDefinition["type"]) => {
    const newId = createFieldId();
    const defaultLabels: Record<FormFieldDefinition["type"], string> = {
      text: language === "fr" ? "Texte court" : "Short text",
      textarea: language === "fr" ? "Message ou paragraphe détaillé" : "Detailed message or paragraph",
      email: language === "fr" ? "Adresse email" : "Email address",
      phone: language === "fr" ? "Numéro de téléphone / WhatsApp" : "Phone number / WhatsApp",
      number: language === "fr" ? "Nombre / Quantité" : "Number / Quantity",
      date: language === "fr" ? "Date" : "Date",
      time: language === "fr" ? "Heure" : "Time",
      url: language === "fr" ? "Site web / Lien URL" : "Website / URL link",
      select: language === "fr" ? "Liste déroulante" : "Dropdown menu",
      radio: language === "fr" ? "Choix unique" : "Single choice",
      checkbox: language === "fr" ? "Choix multiples" : "Multiple choices",
      rating: language === "fr" ? "Évaluation (Étoiles)" : "Rating (Stars)",
      opinion_scale: language === "fr" ? "Échelle de satisfaction (0 à 10)" : "Opinion Scale (0 to 10)",
      yes_no: language === "fr" ? "Question Oui / Non" : "Yes / No Question",
      file: language === "fr" ? "Pièce jointe / Document" : "Attachment / Document",
      audio: language === "fr" ? "Enregistrement Audio / Vocale" : "Voice / Audio Recording",
      signature: language === "fr" ? "Signature manuscrite" : "Handwritten signature",
      section: language === "fr" ? "Titre de section" : "Section Header",
    };

    const newField: FormFieldDefinition = {
      id: newId,
      label: defaultLabels[type],
      type,
      required: false,
      placeholder:
        type === "section"
          ? language === "fr"
            ? "Sous-titre ou consignes relatives à cette section..."
            : "Subtitle or instructions for this section..."
          : "",
      options: ["select", "radio", "checkbox"].includes(type)
        ? ["Option 1", "Option 2", "Option 3"]
        : undefined,
      min: type === "rating" ? 1 : type === "opinion_scale" ? 0 : undefined,
      max: type === "rating" ? 5 : type === "opinion_scale" ? 10 : undefined,
    };

    setFields([...fields, newField]);
  };

  const removeField = (id: string) => {
    if (fields.length <= 1) {
      alert(
        language === "fr"
          ? "Le formulaire doit contenir au moins un champ."
          : "The form must contain at least one field."
      );
      return;
    }
    setFields(fields.filter((f) => f.id !== id));
  };

  const updateField = (id: string, updates: Partial<FormFieldDefinition>) => {
    setFields(fields.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  };

  const moveField = (index: number, direction: "up" | "down") => {
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === fields.length - 1)
    ) {
      return;
    }
    const newFields = [...fields];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    const temp = newFields[index];
    newFields[index] = newFields[targetIndex];
    newFields[targetIndex] = temp;
    setFields(newFields);
  };

  const addOptionToField = (fieldId: string) => {
    setFields(
      fields.map((f) => {
        if (f.id === fieldId) {
          const currentOptions = f.options || [];
          return {
            ...f,
            options: [...currentOptions, `Option ${currentOptions.length + 1}`],
          };
        }
        return f;
      })
    );
  };

  const updateOptionInField = (fieldId: string, optIndex: number, value: string) => {
    setFields(
      fields.map((f) => {
        if (f.id === fieldId && f.options) {
          const newOpts = [...f.options];
          newOpts[optIndex] = value;
          return { ...f, options: newOpts };
        }
        return f;
      })
    );
  };

  const removeOptionFromField = (fieldId: string, optIndex: number) => {
    setFields(
      fields.map((f) => {
        if (f.id === fieldId && f.options) {
          if (f.options.length <= 1) return f;
          return { ...f, options: f.options.filter((_, i) => i !== optIndex) };
        }
        return f;
      })
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMessage(
        language === "fr"
          ? "Veuillez renseigner un titre pour le formulaire."
          : "Please provide a title for the form."
      );
      return;
    }

    if (fields.length === 0) {
      setErrorMessage(
        language === "fr"
          ? "Veuillez ajouter au moins un champ au formulaire."
          : "Please add at least one field to the form."
      );
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const res = await formsApi.create({
        title: title.trim(),
        description: description.trim() || undefined,
        slug: slug.trim() || undefined,
        fieldsConfig: fields,
        submitButtonText: submitButtonText.trim() || undefined,
        successMessage: successMessage.trim() || undefined,
        redirectUrl: redirectUrl.trim() || undefined,
        isPublished: true,
        isExamMode: canUseExamMode ? isExamMode : false,
        timeLimitMinutes: canUseExamMode && isExamMode && timeLimitMinutes ? Number(timeLimitMinutes) : null,
        maxViolations: canUseExamMode && isExamMode ? Number(maxViolations) : 3,
        blockCopyPaste: canUseExamMode && isExamMode ? blockCopyPaste : false,
      });

      setCreatedForm({
        id: res.id,
        slug: res.slug,
        title: res.form.title,
      });
    } catch (rawError) {
   const err = asCaughtError(rawError);
      setErrorMessage(
        err.message ||
          (language === "fr"
            ? "Erreur lors de la création du formulaire."
            : "Error creating form.")
      );
      setIsSubmitting(false);
    }
  };

  const copyShareLink = () => {
    if (!createdForm) return;
    const fullUrl = `${getBaseUrl()}/forms/${createdForm.slug}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleDownloadQr = async () => {
    if (!createdForm) return;
    const fullUrl = `${getBaseUrl()}/forms/${createdForm.slug}`;
    try {
      await downloadStyledQr({
        title: `blipzy-form-${createdForm.slug}`,
        data: fullUrl,
        foreground: "#080B12",
        background: "#FFFFFF",
        dotStyle: "rounded",
        cornerStyle: "extra-rounded",
        format: "png",
        size: 1024,
      });
    } catch (err) {
      console.error(err);
    }
  };

  // SUCCESS SCREEN
  if (createdForm) {
    const fullShareUrl = `${getBaseUrl()}/forms/${createdForm.slug}`;

    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-300">
        <div className="p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-heading font-bold text-[#F5F7FA]">
              {language === "fr"
                ? "Formulaire publié avec succès !"
                : "Form successfully published!"}
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 max-w-md mx-auto">
              {language === "fr" ? (
                <>
                  Votre formulaire <strong className="text-[#F5F7FA]">« {createdForm.title} »</strong> est maintenant en ligne et prêt à recevoir des réponses.
                </>
              ) : (
                <>
                  Your form <strong className="text-[#F5F7FA]">&quot;{createdForm.title}&quot;</strong> is now live and ready to receive responses.
                </>
              )}
            </p>
          </div>

          {/* Share Link Box */}
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between gap-3">
            <div className="min-w-0 text-left">
              <span className="text-[10px] uppercase font-semibold text-[#64748B] block tracking-wider">
                {language === "fr" ? "Lien public du formulaire" : "Public form link"}
              </span>
              <span className="font-mono text-xs sm:text-sm text-neon-lime truncate block mt-0.5">
                {fullShareUrl}
              </span>
            </div>

            <button
              onClick={copyShareLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-all shrink-0"
            >
              {copiedLink ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{language === "fr" ? "Copié !" : "Copied!"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{language === "fr" ? "Copier" : "Copy"}</span>
                </>
              )}
            </button>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleDownloadQr}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
            >
              <QrIcon className="w-4 h-4 text-neon-lime" />
              <span>{language === "fr" ? "Télécharger le QR Code" : "Download QR Code"}</span>
            </button>

            <Link
              href={`/forms/${createdForm.slug}`}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-signal-cyan" />
              <span>{language === "fr" ? "Voir le formulaire public" : "View public form"}</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-[#1B2535] flex items-center justify-center gap-4">
            <Link
              href={`/app/forms/${createdForm.id}/responses`}
              className="text-xs text-neon-lime hover:underline font-semibold"
            >
              {language === "fr" ? "Accéder au tableau des réponses" : "Go to responses dashboard"}
            </Link>
            <span className="text-[#64748B]">•</span>
            <Link
              href="/app/forms"
              className="text-xs text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
            >
              {language === "fr" ? "Tous mes formulaires" : "All my forms"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Link
        href="/app/forms"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />{" "}
        {language === "fr" ? "Retour aux formulaires" : "Back to forms"}
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-[#F5F7FA]">
            {language === "fr" ? "Créer un nouveau formulaire" : "Create a new form"}
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            {language === "fr"
              ? "Concevez vos questions, personnalisez le design et collectez vos réponses en quelques clics."
              : "Design questions, customize appearance and collect responses in just a few clicks."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAiModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#45B8F5] hover:from-[#1D4ED8] hover:to-[#38BDF8] text-white text-xs font-semibold shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all cursor-pointer active:scale-95 shrink-0 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 animate-spin-slow" />
          <span>{language === "fr" ? "Remplir avec l'IA" : "Auto-fill with AI"}</span>
          <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-[9px] font-mono font-bold tracking-wider">
            PRO
          </span>
        </button>
      </div>

      {/* Quota limit warnings */}
      {quotas && quotas.usedForms >= quotas.maxForms && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-xs text-rose-700 dark:text-rose-300">
          <AlertCircle className="w-5 h-5 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-rose-800 dark:text-rose-200">
              {language === "fr"
                ? `Limite de formulaires atteinte (${quotas.usedForms} / ${quotas.maxForms})`
                : `Forms limit reached (${quotas.usedForms} / ${quotas.maxForms})`}
            </p>
            <p className="text-rose-700/90 dark:text-rose-300/90">
              {language === "fr"
                ? `Vous avez atteint la limite de formulaires pour votre forfait ${quotas.plan}. Supprimez un formulaire ou passez à Starter ou Pro pour en créer davantage.`
                : `You have reached the form limit for your ${quotas.plan} plan. Delete a form or upgrade to Starter or Pro to create more.`}
            </p>
            <Link
              href="/app/billing"
              className="inline-flex items-center gap-1 font-semibold text-neon-lime hover:underline pt-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === "fr" ? "Augmenter mes quotas" : "Upgrade quotas"}</span>
            </Link>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <p>{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Informations Générales */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <h2 className="font-heading font-bold text-sm text-[#F5F7FA] flex items-center gap-2">
            <Settings className="w-4 h-4 text-neon-lime" />
            <span>{language === "fr" ? "Paramètres généraux" : "General settings"}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {language === "fr" ? "Titre du formulaire" : "Form title"}{" "}
                <span className="text-neon-lime">*</span>
              </label>
              <input
                type="text"
                required
                placeholder={
                  language === "fr"
                    ? "ex: Inscription Atelier Stratégie 2026"
                    : "e.g. 2026 Strategy Workshop Registration"
                }
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {language === "fr" ? "Lien court personnalisé (Optionnel)" : "Custom short link (Optional)"}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#64748B] font-mono">
                  /forms/
                </span>
                <input
                  type="text"
                  placeholder="workshop-2026"
                  value={slug}
                  onChange={(e) =>
                    setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))
                  }
                  className="w-full pl-16 pr-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] font-mono focus:outline-none focus:border-neon-lime"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              {language === "fr"
                ? "Description ou consignes pour les répondants"
                : "Description or instructions for respondents"}
            </label>
            <textarea
              rows={2}
              placeholder={
                language === "fr"
                  ? "Expliquez l'objectif de ce formulaire ou donnez des instructions claires..."
                  : "Explain the purpose of this form or provide clear instructions..."
              }
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
            />
          </div>
        </div>

        {/* Section 2: Form Builder (Champs) */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-[#1B2535]">
            <div>
              <h2 className="font-heading font-bold text-sm text-[#F5F7FA]">
                {language === "fr"
                  ? `Questions & Champs du formulaire (${fields.length})`
                  : `Form Questions & Fields (${fields.length})`}
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                {language === "fr"
                  ? "Personnalisez vos questions, leur ordre et leur niveau d'obligation."
                  : "Customize your questions, their order, and required status."}
              </p>
            </div>
          </div>

          {/* Fields list */}
          <div className="space-y-3">
            {fields.map((field, idx) => (
              <div
                key={field.id}
                className={`p-4 rounded-2xl border space-y-3 transition-all group ${
                  field.type === "section"
                    ? "bg-[#161F30]/80 border-signal-cyan/40 shadow-[0_0_15px_rgba(0,212,255,0.05)]"
                    : "bg-[#111827] border-[#263247]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#151C2B] border border-[#263247] text-[11px] font-mono text-[#94A3B8] flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span
                      className={`text-[11px] uppercase font-semibold tracking-wide px-2 py-0.5 rounded-md ${
                        field.type === "section"
                          ? "bg-signal-cyan/10 text-signal-cyan border border-signal-cyan/20"
                          : field.type === "rating" || field.type === "opinion_scale"
                          ? "bg-amber-400/10 text-amber-400 border border-amber-400/20"
                          : field.type === "yes_no"
                          ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
                          : field.type === "signature"
                          ? "bg-pink-400/10 text-pink-400 border border-pink-400/20"
                          : "bg-neon-lime/10 text-neon-lime border border-neon-lime/20"
                      }`}
                    >
                      {field.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveField(idx, "up")}
                      disabled={idx === 0}
                      className="p-1 rounded text-[#64748B] hover:text-[#F5F7FA] disabled:opacity-30"
                      title={language === "fr" ? "Monter" : "Move up"}
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveField(idx, "down")}
                      disabled={idx === fields.length - 1}
                      className="p-1 rounded text-[#64748B] hover:text-[#F5F7FA] disabled:opacity-30"
                      title={language === "fr" ? "Descendre" : "Move down"}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeField(field.id)}
                      className="p-1 rounded text-[#64748B] hover:text-rose-400 ml-1"
                      title={language === "fr" ? "Supprimer ce champ" : "Delete this field"}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-[#94A3B8] mb-1">
                      {field.type === "section"
                        ? (language === "fr" ? "Titre de la section" : "Section Title")
                        : (language === "fr" ? "Intitulé de la question" : "Question label")}
                    </label>
                    <input
                      type="text"
                      value={field.label}
                      onChange={(e) => updateField(field.id, { label: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#94A3B8] mb-1">
                      {field.type === "section"
                        ? (language === "fr" ? "Sous-titre / Explications" : "Subtitle / Explanation")
                        : (language === "fr" ? "Texte indicatif (Placeholder)" : "Placeholder text")}
                    </label>
                    <input
                      type="text"
                      value={field.placeholder || ""}
                      onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                      placeholder={
                        field.type === "section"
                          ? (language === "fr" ? "Explication courte pour guider le répondant..." : "Short guidance for the respondent...")
                          : (language === "fr" ? "Texte affiché en gris dans le champ..." : "Gray hint text inside input...")
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                </div>

                {/* Specific preview/configs per type */}
                {field.type === "rating" && (
                  <div className="p-3 rounded-xl bg-[#0D1320] border border-[#263247] flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-5 h-5 fill-amber-400 stroke-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#94A3B8]">
                      {language === "fr" ? "Échelle standard de 1 à 5 étoiles" : "Standard 1 to 5 stars scale"}
                    </span>
                  </div>
                )}

                {field.type === "opinion_scale" && (
                  <div className="p-3 rounded-xl bg-[#0D1320] border border-[#263247] space-y-2">
                    <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <span
                          key={num}
                          className="w-7 h-7 rounded-lg bg-[#151C2B] border border-[#263247] text-[11px] font-mono text-[#F5F7FA] flex items-center justify-center shrink-0"
                        >
                          {num}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between text-[10px] text-[#64748B]">
                      <span>{language === "fr" ? "0 = Pas du tout probable" : "0 = Not likely at all"}</span>
                      <span>{language === "fr" ? "10 = Très probable" : "10 = Extremely likely"}</span>
                    </div>
                  </div>
                )}

                {field.type === "yes_no" && (
                  <div className="p-3 rounded-xl bg-[#0D1320] border border-[#263247] flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                        {language === "fr" ? "✓ Oui" : "✓ Yes"}
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
                        {language === "fr" ? "✕ Non" : "✕ No"}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#94A3B8]">
                      {language === "fr" ? "Sélection instantanée en un clic" : "Instant one-click toggle"}
                    </span>
                  </div>
                )}

                {field.type === "signature" && (
                  <div className="p-3 rounded-xl bg-[#0D1320] border border-[#263247] flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 text-pink-400">
                      <PenTool className="w-4 h-4" />
                      <span className="text-xs font-medium text-[#F5F7FA]">
                        {language === "fr" ? "Pavé de signature tactile & souris" : "Touch & mouse signature pad"}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#94A3B8]">
                      {language === "fr" ? "Enregistré en haute fidélité" : "Saved in high fidelity"}
                    </span>
                  </div>
                )}

                {field.type === "file" && (
                  <div className="pt-2 border-t border-[#1B2535]">
                    <label className="block text-[11px] font-medium text-[#94A3B8] mb-1">
                      {language === "fr" ? "Extensions acceptées (ex: .pdf, .jpg, .png)" : "Accepted file extensions (e.g. .pdf, .jpg, .png)"}
                    </label>
                    <input
                      type="text"
                      value={field.accept || ""}
                      onChange={(e) => updateField(field.id, { accept: e.target.value })}
                      placeholder=".pdf, .png, .jpg, .docx"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime font-mono"
                    />
                  </div>
                )}

                {field.type === "audio" && (
                  <div className="p-3.5 rounded-xl bg-[#0D1320] border border-rose-500/30 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5 text-rose-400">
                      <Mic className="w-4 h-4 animate-pulse" />
                      <span className="text-xs font-medium text-[#F5F7FA]">
                        {language === "fr" ? "Dictaphone web & Enregistrement vocal direct" : "Web Voice Recorder & Live Audio Upload"}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#94A3B8]">
                      {language === "fr" ? "Stocké en HD sur Cloudflare R2" : "Stored in HD on Cloudflare R2"}
                    </span>
                  </div>
                )}

                {/* Options editor for choice fields */}
                {["select", "radio", "checkbox"].includes(field.type) && (
                  <div className="pt-2 border-t border-[#1B2535] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#94A3B8]">
                        {language === "fr" ? "Options de réponse :" : "Answer options:"}
                      </span>
                      <button
                        type="button"
                        onClick={() => addOptionToField(field.id)}
                        className="text-[11px] text-neon-lime hover:underline font-semibold"
                      >
                        {language === "fr" ? "+ Ajouter une option" : "+ Add an option"}
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      {field.options?.map((opt, optIdx) => (
                        <div key={optIdx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={opt}
                            onChange={(e) =>
                              updateOptionInField(field.id, optIdx, e.target.value)
                            }
                            className="flex-1 px-3 py-1.5 rounded-lg bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                          />
                          <button
                            type="button"
                            onClick={() => removeOptionFromField(field.id, optIdx)}
                            className="p-1.5 text-[#64748B] hover:text-rose-400"
                            title={language === "fr" ? "Supprimer cette option" : "Delete this option"}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Required toggle (only for interactive fields, not for section) */}
                {field.type !== "section" && (
                  <div className="flex items-center justify-between pt-2 border-t border-[#1B2535]">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={field.required || false}
                        onChange={(e) => updateField(field.id, { required: e.target.checked })}
                        className="w-4 h-4 rounded border-[#263247] bg-[#0D1320] text-neon-lime focus:ring-0"
                      />
                      <span className="text-xs text-[#94A3B8]">
                        {language === "fr" ? "Réponse obligatoire" : "Required question"}
                      </span>
                    </label>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Add Field Toolbar - Categorized 17 Types */}
          <div className="p-5 rounded-2xl bg-[#111827] border border-dashed border-[#263247] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-heading font-semibold text-[#F5F7FA] flex items-center gap-2">
                <Plus className="w-4 h-4 text-neon-lime" />
                <span>{language === "fr" ? "Ajouter un champ (17 types disponibles) :" : "Add a field (17 types available):"}</span>
              </span>
              <span className="text-[11px] text-[#64748B]">
                {language === "fr" ? "Inspiré de Typeform & Tally" : "Typeform & Tally inspired"}
              </span>
            </div>

            <div className="space-y-3">
              {/* Category 1: Textes & Contacts */}
              <div>
                <span className="text-[10px] uppercase font-semibold text-[#64748B] tracking-wider block mb-1.5">
                  {language === "fr" ? "Texte & Coordonnées" : "Text & Contact"}
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addField("text")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <Type className="w-3.5 h-3.5 text-neon-lime" />
                    <span>{language === "fr" ? "Texte court" : "Short text"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("textarea")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <AlignLeft className="w-3.5 h-3.5 text-signal-cyan" />
                    <span>{language === "fr" ? "Texte long" : "Long text"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("email")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-red-400" />
                    <span>Email</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("phone")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{language === "fr" ? "Téléphone" : "Phone"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("url")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 text-blue-400" />
                    <span>{language === "fr" ? "Site web / URL" : "Website / URL"}</span>
                  </button>
                </div>
              </div>

              {/* Category 2: Choix & Sélections */}
              <div>
                <span className="text-[10px] uppercase font-semibold text-[#64748B] tracking-wider block mb-1.5">
                  {language === "fr" ? "Choix & Réponses fermées" : "Choices & Selection"}
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addField("radio")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <CheckSquare className="w-3.5 h-3.5 text-amber-400" />
                    <span>{language === "fr" ? "Choix unique" : "Single choice"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("checkbox")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <List className="w-3.5 h-3.5 text-purple-400" />
                    <span>{language === "fr" ? "Choix multiple" : "Multiple choice"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("select")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <ChevronDown className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{language === "fr" ? "Liste déroulante" : "Dropdown"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("yes_no")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <ToggleLeft className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{language === "fr" ? "Oui / Non" : "Yes / No"}</span>
                  </button>
                </div>
              </div>

              {/* Category 3: Évaluations & Mesures */}
              <div>
                <span className="text-[10px] uppercase font-semibold text-[#64748B] tracking-wider block mb-1.5">
                  {language === "fr" ? "Évaluations, Avis & Chiffres" : "Ratings & Numbers"}
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addField("rating")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>{language === "fr" ? "Étoiles (1-5)" : "Stars (1-5)"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("opinion_scale")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <BarChart3 className="w-3.5 h-3.5 text-orange-400" />
                    <span>{language === "fr" ? "Échelle NPS (0-10)" : "NPS Scale (0-10)"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("number")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <Hash className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{language === "fr" ? "Nombre" : "Number"}</span>
                  </button>
                </div>
              </div>

              {/* Category 4: Date, Médias & Structure */}
              <div>
                <span className="text-[10px] uppercase font-semibold text-[#64748B] tracking-wider block mb-1.5">
                  {language === "fr" ? "Temps, Médias & Structure" : "Time, Media & Structure"}
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addField("date")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-teal-400" />
                    <span>{language === "fr" ? "Date" : "Date"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("time")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    <span>{language === "fr" ? "Heure" : "Time"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("audio")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <Mic className="w-3.5 h-3.5 text-rose-400" />
                    <span>{language === "fr" ? "Audio / Vocale" : "Audio / Voice"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("signature")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <PenTool className="w-3.5 h-3.5 text-pink-400" />
                    <span>{language === "fr" ? "Signature" : "Signature"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("file")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
                  >
                    <UploadCloud className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span>{language === "fr" ? "Pièce jointe" : "Attachment"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addField("section")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#161F30] hover:bg-[#1B2535] border border-signal-cyan/40 text-xs text-signal-cyan transition-colors"
                  >
                    <SeparatorHorizontal className="w-3.5 h-3.5" />
                    <span>{language === "fr" ? "Titre de section" : "Section Header"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Mode Examen & Composition (Anti-Triche) */}
        <div className={`p-6 rounded-3xl border transition-all space-y-5 ${
          isExamMode
            ? "bg-[#0B1528] border-signal-cyan/50 shadow-[0_0_30px_rgba(0,212,255,0.08)]"
            : "bg-[#0D1320] border-[#263247]"
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                isExamMode ? "bg-signal-cyan/20 text-signal-cyan border border-signal-cyan/40" : "bg-[#161F30] text-[#64748B] border border-[#263247]"
              }`}>
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-heading font-bold text-sm text-[#F5F7FA]">
                    {language === "fr" ? "Mode Examen & Composition (Anti-Triche)" : "Exam & Lockdown Mode (Anti-Cheat)"}
                  </h2>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-signal-cyan/15 text-signal-cyan border border-signal-cyan/30">
                    Pro & Business
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8] mt-1 max-w-xl">
                  {language === "fr"
                    ? "Force le plein écran, surveille les changements d'onglets (ChatGPT, Google), bloque le copier-coller et chronomètre l'épreuve avec soumission automatique."
                    : "Enforce fullscreen, monitor tab switching (ChatGPT, Google), block copy-paste, and timer with auto-submit."}
                </p>
                {!canUseExamMode && (
                  <div className="mt-2.5 flex items-center gap-2 text-xs text-amber-300">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {language === "fr"
                        ? "Réservé aux forfaits Pro et Business."
                        : "Reserved for Pro and Business plans."}
                    </span>
                    <Link
                      href="/app/billing?plan=pro"
                      className="text-neon-lime font-semibold underline hover:opacity-80"
                    >
                      {language === "fr" ? "Débloquer avec Pro →" : "Unlock with Pro →"}
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <label className={`relative inline-flex items-center shrink-0 ${canUseExamMode ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}>
              <input
                type="checkbox"
                disabled={!canUseExamMode}
                checked={canUseExamMode && isExamMode}
                onChange={(e) => {
                  if (!canUseExamMode) return;
                  setIsExamMode(e.target.checked);
                }}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#1B2535] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-signal-cyan"></div>
            </label>
          </div>

          {/* Exam Options (revealed when enabled) */}
          {canUseExamMode && isExamMode && (
            <div className="pt-4 border-t border-[#1B2535] space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Durée de l'épreuve */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#F5F7FA]">
                    {language === "fr" ? "Durée de l'épreuve (Chronomètre)" : "Exam Duration (Timer)"}
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="number"
                      min="1"
                      placeholder={language === "fr" ? "Ex: 60 (vide = illimité)" : "E.g. 60 (blank = unlimited)"}
                      value={timeLimitMinutes}
                      onChange={(e) => setTimeLimitMinutes(e.target.value === "" ? "" : Number(e.target.value))}
                      className="w-full pl-9 pr-16 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-signal-cyan"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#64748B]">
                      minutes
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B]">
                    {timeLimitMinutes
                      ? language === "fr"
                        ? `À l'expiration des ${timeLimitMinutes} min, la copie sera soumise automatiquement.`
                        : `At the end of ${timeLimitMinutes} min, answers will be submitted automatically.`
                      : language === "fr"
                      ? "Aucune limite de temps imposée."
                      : "No time limit enforced."}
                  </p>
                </div>

                {/* Seuil de tolérance sorties */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#F5F7FA]">
                    {language === "fr" ? "Sorties d'onglets tolérées avant soumission d'office" : "Allowed tab switches before auto-submit"}
                  </label>
                  <div className="relative">
                    <ShieldAlert className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={maxViolations}
                      onChange={(e) => setMaxViolations(Number(e.target.value))}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-signal-cyan"
                    >
                      <option value={1}>1 avertissement (Strict - dès la 1ère sortie)</option>
                      <option value={2}>2 avertissements</option>
                      <option value={3}>3 avertissements (Recommandé)</option>
                      <option value={5}>5 avertissements</option>
                      <option value={10}>10 avertissements (Souple)</option>
                    </select>
                  </div>
                  <p className="text-[11px] text-[#64748B]">
                    {language === "fr"
                      ? "Si l'élève quitte le plein écran ou change d'application au-delà de ce seuil, sa composition est immédiatement transmise."
                      : "If candidate leaves fullscreen or switches app past this limit, exam is closed."}
                  </p>
                </div>
              </div>

              {/* Anti-copier / coller toggle */}
              <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#263247] flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-[#F5F7FA] block">
                    {language === "fr" ? "Bloquer le Copier-Coller & Clic Droit (Anti-ChatGPT)" : "Block Copy-Paste & Right-Click (Anti-ChatGPT)"}
                  </span>
                  <span className="text-[11px] text-[#94A3B8] block">
                    {language === "fr"
                      ? "Interdit de coller du texte pré-généré par IA ou de copier les questions pour les chercher ailleurs."
                      : "Prevents pasting AI-generated text or copying exam questions."}
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={blockCopyPaste}
                  onChange={(e) => setBlockCopyPaste(e.target.checked)}
                  className="w-4 h-4 rounded border-[#263247] bg-[#0D1320] text-signal-cyan focus:ring-0 cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Messages & Soumission */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <h2 className="font-heading font-bold text-sm text-[#F5F7FA]">
            {language === "fr" ? "Expérience après soumission" : "Post-submission experience"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {language === "fr" ? "Texte du bouton d'envoi" : "Submit button label"}
              </label>
              <input
                type="text"
                value={submitButtonText}
                onChange={(e) => setSubmitButtonText(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
                {language === "fr"
                  ? "URL de redirection après envoi (Optionnel)"
                  : "Redirect URL after submission (Optional)"}
              </label>
              <input
                type="url"
                placeholder={
                  language === "fr"
                    ? "https://votre-site.com/merci"
                    : "https://your-site.com/thank-you"
                }
                value={redirectUrl}
                onChange={(e) => setRedirectUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#F5F7FA] mb-1.5">
              {language === "fr" ? "Message de confirmation" : "Confirmation message"}
            </label>
            <textarea
              rows={2}
              value={successMessage}
              onChange={(e) => setSuccessMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
            />
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-3">
          <Link
            href="/app/forms"
            className="px-4 py-2.5 rounded-xl border border-[#263247] text-xs font-medium text-[#94A3B8] hover:text-[#F5F7FA] hover:bg-[#111827] transition-colors"
          >
            {language === "fr" ? "Annuler" : "Cancel"}
          </Link>
          <button
            type="submit"
            disabled={isSubmitting || !title.trim() || (quotas ? quotas.usedForms >= quotas.maxForms : false)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{language === "fr" ? "Publication..." : "Publishing..."}</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{language === "fr" ? "Publier le formulaire" : "Publish Form"}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* In-page AI Assistant Studio Modal */}
      <AiAssistantStudioModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        defaultMode="form"
        onApplyToForm={handleApplyAiForm}
      />
    </div>
  );
}
