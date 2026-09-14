"use client";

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
} from "lucide-react";
import { formsApi, FormFieldDefinition, getBaseUrl, UserFormQuotas } from "@/lib/formsApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";
import { useLanguage } from "@/lib/LanguageContext";

export default function NewFormPage() {
  const router = useRouter();
  const { language } = useLanguage();

  const [quotas, setQuotas] = useState<UserFormQuotas | null>(null);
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
    const newId = `field-${Date.now()}`;
    const defaultLabels: Record<FormFieldDefinition["type"], string> = {
      text: language === "fr" ? "Nouveau champ texte" : "New text field",
      textarea: language === "fr" ? "Zone de texte détaillée" : "Detailed text area",
      email: language === "fr" ? "Adresse email" : "Email address",
      phone: language === "fr" ? "Numéro de téléphone" : "Phone number",
      number: language === "fr" ? "Nombre / Chiffre" : "Number",
      date: language === "fr" ? "Date" : "Date",
      url: language === "fr" ? "Lien URL" : "URL link",
      select: language === "fr" ? "Sélectionnez une option" : "Select an option",
      radio: language === "fr" ? "Choisissez une réponse" : "Choose an answer",
      checkbox: language === "fr" ? "Sélectionnez vos options" : "Select your options",
      file: language === "fr" ? "Pièce jointe / Fichier" : "Attachment / File",
    };

    const newField: FormFieldDefinition = {
      id: newId,
      label: defaultLabels[type],
      type,
      required: false,
      placeholder: "",
      options: ["select", "radio", "checkbox"].includes(type)
        ? ["Option 1", "Option 2", "Option 3"]
        : undefined,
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
      });

      setCreatedForm({
        id: res.id,
        slug: res.slug,
        title: res.form.title,
      });
    } catch (err: any) {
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
                  Your form <strong className="text-[#F5F7FA]">"{createdForm.title}"</strong> is now live and ready to receive responses.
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
                className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3 transition-all group"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-[#151C2B] border border-[#263247] text-[11px] font-mono text-[#94A3B8] flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-[11px] uppercase font-semibold text-neon-lime tracking-wide">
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
                      {language === "fr" ? "Intitulé de la question" : "Question label"}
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
                      {language === "fr" ? "Texte indicatif (Placeholder)" : "Placeholder text"}
                    </label>
                    <input
                      type="text"
                      value={field.placeholder || ""}
                      onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                      placeholder={
                        language === "fr"
                          ? "Texte affiché en gris dans le champ..."
                          : "Gray hint text inside input..."
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                    />
                  </div>
                </div>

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
              </div>
            ))}
          </div>

          {/* Add Field Toolbar */}
          <div className="p-4 rounded-2xl bg-[#111827] border border-dashed border-[#263247] space-y-2">
            <span className="text-xs font-semibold text-[#F5F7FA] block">
              {language === "fr" ? "Ajouter un type de champ :" : "Add a field type:"}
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
                onClick={() => addField("file")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1320] hover:bg-[#151C2B] border border-[#263247] text-xs text-[#F5F7FA] transition-colors"
              >
                <UploadCloud className="w-3.5 h-3.5 text-pink-400" />
                <span>{language === "fr" ? "Pièce jointe" : "Attachment"}</span>
              </button>
            </div>
          </div>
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
    </div>
  );
}
