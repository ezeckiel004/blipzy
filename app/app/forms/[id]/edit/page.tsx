"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
  Save,
} from "lucide-react";
import { formsApi, FormFieldDefinition, FormItem, getBaseUrl } from "@/lib/formsApi";
import { downloadStyledQr } from "@/lib/styledQrDownload";
import { useLanguage } from "@/lib/LanguageContext";

export default function EditFormPage(props: {
  params?: Promise<{ id: string }> | { id: string };
}) {
  const resolvedParams = props.params
    ? (typeof (props.params as any).then === "function"
      ? React.use(props.params as Promise<{ id: string }>)
      : (props.params as { id: string }))
    : null;
  const clientParams = useParams();
  const rawId = resolvedParams?.id || (clientParams?.id as string | string[] | undefined);
  const formId = (Array.isArray(rawId) ? rawId[0] : (rawId || "")).trim();
  const router = useRouter();
  const { language } = useLanguage();

  const [form, setForm] = useState<FormItem | null>(null);
  const [loading, setLoading] = useState(true);

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitButtonText, setSubmitButtonText] = useState(
    language === "fr" ? "Envoyer ma réponse" : "Submit my response"
  );
  const [successMessage, setSuccessMessage] = useState(
    language === "fr" ? "Merci pour votre réponse !" : "Thank you for your response!"
  );
  const [redirectUrl, setRedirectUrl] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [fields, setFields] = useState<FormFieldDefinition[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  useEffect(() => {
    async function loadForm() {
      if (!formId) return;
      try {
        setLoading(true);
        const res = await formsApi.getOne(formId);
        const f = res.form;
        setForm(f);
        setTitle(f.title || "");
        setDescription(f.description || "");
        setSubmitButtonText(
          f.submitButtonText ||
            (language === "fr" ? "Envoyer ma réponse" : "Submit my response")
        );
        setSuccessMessage(
          f.successMessage ||
            (language === "fr"
              ? "Merci pour votre réponse !"
              : "Thank you for your response!")
        );
        setRedirectUrl(f.redirectUrl || "");
        setIsPublished(f.isPublished !== false);

        let parsedFields: FormFieldDefinition[] = [];
        if (typeof f.fieldsConfig === "string") {
          try {
            parsedFields = JSON.parse(f.fieldsConfig);
          } catch {
            parsedFields = [];
          }
        } else if (Array.isArray(f.fieldsConfig)) {
          parsedFields = f.fieldsConfig;
        }
        setFields(parsedFields);
      } catch (err: any) {
        setErrorMessage(
          err.message ||
            (language === "fr"
              ? "Impossible de charger le formulaire."
              : "Failed to load form.")
        );
      } finally {
        setLoading(false);
      }
    }

    loadForm();
  }, [formId, language]);

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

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
      const updated = await formsApi.update(formId, {
        title: title.trim(),
        description: description.trim() || undefined,
        fieldsConfig: fields,
        submitButtonText:
          submitButtonText.trim() ||
          (language === "fr" ? "Envoyer ma réponse" : "Submit my response"),
        successMessage:
          successMessage.trim() ||
          (language === "fr" ? "Merci pour votre réponse !" : "Thank you for your response!"),
        redirectUrl: redirectUrl.trim() || undefined,
        isPublished,
      });

      setForm(updated);
      showToast(
        language === "fr"
          ? "Formulaire mis à jour avec succès !"
          : "Form updated successfully!"
      );
    } catch (err: any) {
      setErrorMessage(
        err.message ||
          (language === "fr"
            ? "Erreur lors de la mise à jour du formulaire."
            : "Error updating form.")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-16 text-center space-y-3">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-neon-lime" />
        <p className="text-xs text-[#94A3B8]">
          {language === "fr" ? "Chargement du formulaire..." : "Loading form..."}
        </p>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="max-w-xl mx-auto p-12 text-center rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
        <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">
          {language === "fr" ? "Formulaire introuvable" : "Form not found"}
        </h2>
        <p className="text-xs text-[#94A3B8]">
          {errorMessage ||
            (language === "fr"
              ? "Ce formulaire n'existe pas ou a été supprimé."
              : "This form does not exist or has been deleted.")}
        </p>
        <Link
          href="/app/forms"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />{" "}
          {language === "fr" ? "Retour aux formulaires" : "Back to forms"}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Toast */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0D1320] border border-neon-lime/40 text-xs text-[#F5F7FA] shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-neon-lime shrink-0" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#1B2535]">
        <div className="flex items-center gap-3">
          <Link
            href="/app/forms"
            className="p-2 rounded-xl bg-[#0D1320] border border-[#263247] text-[#94A3B8] hover:text-[#F5F7FA] hover:border-[#3B4C68] transition-colors"
            title={language === "fr" ? "Retour à la liste" : "Back to list"}
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                {language === "fr" ? "Modifier le formulaire" : "Edit form"}
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#111827] text-neon-lime border border-[#263247]">
                /forms/{form.slug}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
              {language === "fr"
                ? "Éditez les questions, les options de soumission et les réglages de partage en temps réel."
                : "Edit questions, submission options and sharing settings in real time."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/forms/${form.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{language === "fr" ? "Aperçu public" : "Public preview"}</span>
          </Link>
          <Link
            href={`/app/forms/${form.id}/responses`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-neon-lime hover:border-neon-lime/40 transition-colors"
          >
            <span>
              {language === "fr" ? "Voir les réponses" : "View responses"} ({form.submissionsCount})
            </span>
          </Link>
        </div>
      </div>

      {/* Error alert */}
      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3 text-xs text-rose-400">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form Builder Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Informations Générales */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#1B2535]">
            <h2 className="font-heading font-bold text-sm text-[#F5F7FA] flex items-center gap-2">
              <Settings className="w-4 h-4 text-neon-lime" />
              <span>{language === "fr" ? "1. Informations générales" : "1. General information"}</span>
            </h2>
            <label className="flex items-center gap-2 text-xs text-[#94A3B8] cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 rounded bg-[#111827] border-[#263247] text-neon-lime focus:ring-0 cursor-pointer"
              />
              <span className={isPublished ? "text-emerald-400 font-semibold" : "text-[#64748B]"}>
                {isPublished
                  ? (language === "fr" ? "Formulaire ouvert aux réponses" : "Form open to responses")
                  : (language === "fr" ? "Formulaire suspendu (brouillon)" : "Form paused (draft)")}
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-semibold text-[#94A3B8] flex items-center justify-between">
                <span>
                  {language === "fr" ? "Titre du formulaire" : "Form title"}{" "}
                  <span className="text-neon-lime">*</span>
                </span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  language === "fr"
                    ? "ex: Sondage de satisfaction clients 2026"
                    : "e.g. 2026 Customer Satisfaction Survey"
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-semibold text-[#94A3B8]">
                {language === "fr"
                  ? "Description ou consignes d'introduction (optionnel)"
                  : "Description or introductory guidelines (optional)"}
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  language === "fr"
                    ? "Expliquez à vos répondants l'objectif de ce formulaire..."
                    : "Explain the objective of this form to your respondents..."
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Champs du Formulaire */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#1B2535]">
            <h2 className="font-heading font-bold text-sm text-[#F5F7FA] flex items-center gap-2">
              <List className="w-4 h-4 text-neon-lime" />
              <span>
                {language === "fr"
                  ? `2. Champs et questions (${fields.length})`
                  : `2. Fields and questions (${fields.length})`}
              </span>
            </h2>
            <span className="text-xs text-[#64748B]">
              {language === "fr"
                ? "Glissez ou utilisez les flèches pour réordonner"
                : "Use arrows to reorder questions"}
            </span>
          </div>

          {/* Field List */}
          <div className="space-y-3">
            {fields.map((field, index) => {
              const hasOptions = ["select", "radio", "checkbox"].includes(field.type);

              return (
                <div
                  key={field.id}
                  className="p-4 rounded-2xl bg-[#111827] border border-[#263247] hover:border-[#3B4C68] transition-all space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <span className="w-6 h-6 rounded-lg bg-[#0D1320] text-neon-lime font-mono font-bold text-[11px] flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <input
                        type="text"
                        value={field.label}
                        onChange={(e) => updateField(field.id, { label: e.target.value })}
                        className="w-full bg-transparent font-semibold text-xs text-[#F5F7FA] border-b border-transparent hover:border-[#263247] focus:border-neon-lime focus:outline-none px-1 py-0.5"
                        placeholder={
                          language === "fr" ? "Intitulé de la question..." : "Question title..."
                        }
                      />
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveField(index, "up")}
                        disabled={index === 0}
                        className="p-1 rounded-lg text-[#64748B] hover:text-[#F5F7FA] hover:bg-[#1B2535] disabled:opacity-20 transition-colors"
                        title={language === "fr" ? "Monter" : "Move up"}
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveField(index, "down")}
                        disabled={index === fields.length - 1}
                        className="p-1 rounded-lg text-[#64748B] hover:text-[#F5F7FA] hover:bg-[#1B2535] disabled:opacity-20 transition-colors"
                        title={language === "fr" ? "Descendre" : "Move down"}
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeField(field.id)}
                        className="p-1 rounded-lg text-[#64748B] hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title={language === "fr" ? "Supprimer ce champ" : "Delete this field"}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Field Settings row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
                    <div>
                      <label className="text-[10px] text-[#64748B] block mb-1">
                        {language === "fr" ? "Type de champ" : "Field type"}
                      </label>
                      <select
                        value={field.type}
                        onChange={(e) =>
                          updateField(field.id, {
                            type: e.target.value as any,
                            options: ["select", "radio", "checkbox"].includes(e.target.value)
                              ? field.options || ["Option 1", "Option 2", "Option 3"]
                              : undefined,
                          })
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                      >
                        <option value="text">{language === "fr" ? "Texte court" : "Short text"}</option>
                        <option value="textarea">{language === "fr" ? "Paragraphe long" : "Long text"}</option>
                        <option value="email">{language === "fr" ? "Adresse Email" : "Email"}</option>
                        <option value="phone">{language === "fr" ? "Téléphone" : "Phone"}</option>
                        <option value="number">{language === "fr" ? "Nombre / Chiffre" : "Number"}</option>
                        <option value="date">{language === "fr" ? "Date" : "Date"}</option>
                        <option value="url">{language === "fr" ? "URL de site Web" : "Website URL"}</option>
                        <option value="select">{language === "fr" ? "Menu déroulant (Select)" : "Dropdown (Select)"}</option>
                        <option value="radio">{language === "fr" ? "Choix unique (Radio)" : "Single choice (Radio)"}</option>
                        <option value="checkbox">{language === "fr" ? "Choix multiple (Cases)" : "Multiple choice (Checkboxes)"}</option>
                        <option value="file">{language === "fr" ? "Téléversement de fichier" : "File upload"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] text-[#64748B] block mb-1">
                        {language === "fr" ? "Placeholder (texte indicatif)" : "Placeholder (hint text)"}
                      </label>
                      <input
                        type="text"
                        value={field.placeholder || ""}
                        onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                        placeholder={language === "fr" ? "ex: Votre réponse ici..." : "e.g. Your response here..."}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
                      />
                    </div>

                    <div className="flex items-center pt-4 sm:pt-5">
                      <label className="flex items-center gap-2 cursor-pointer text-xs text-[#94A3B8]">
                        <input
                          type="checkbox"
                          checked={field.required || false}
                          onChange={(e) => updateField(field.id, { required: e.target.checked })}
                          className="w-3.5 h-3.5 rounded bg-[#0D1320] border-[#263247] text-neon-lime focus:ring-0 cursor-pointer"
                        />
                        <span>{language === "fr" ? "Réponse obligatoire" : "Required question"}</span>
                      </label>
                    </div>
                  </div>

                  {/* Options editor for choice fields */}
                  {hasOptions && (
                    <div className="pt-2 pl-4 border-l-2 border-neon-lime/30 space-y-2">
                      <label className="text-[10px] text-[#94A3B8] font-semibold uppercase tracking-wider block">
                        {language === "fr" ? "Options de choix :" : "Choice options:"}
                      </label>
                      <div className="space-y-1.5">
                        {(field.options || []).map((opt, optIdx) => (
                          <div key={optIdx} className="flex items-center gap-2">
                            <span className="text-[10px] text-[#64748B] font-mono w-4">{optIdx + 1}.</span>
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) => updateOptionInField(field.id, optIdx, e.target.value)}
                              className="flex-1 px-2.5 py-1 rounded-lg bg-[#0D1320] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime/40"
                              placeholder={`Option ${optIdx + 1}`}
                            />
                            {(field.options || []).length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeOptionFromField(field.id, optIdx)}
                                className="p-1 text-[#64748B] hover:text-rose-400 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => addOptionToField(field.id)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neon-lime hover:underline mt-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{language === "fr" ? "Ajouter une option" : "Add an option"}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Add Field Bar */}
          <div className="pt-3 border-t border-[#1B2535]">
            <span className="text-[11px] text-[#64748B] block mb-2">
              {language === "fr" ? "Ajouter un nouveau type de champ :" : "Add a new field type:"}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => addField("text")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <Type className="w-3.5 h-3.5" />
                <span>{language === "fr" ? "Texte court" : "Short text"}</span>
              </button>
              <button
                type="button"
                onClick={() => addField("textarea")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <AlignLeft className="w-3.5 h-3.5" />
                <span>{language === "fr" ? "Paragraphe" : "Paragraph"}</span>
              </button>
              <button
                type="button"
                onClick={() => addField("email")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </button>
              <button
                type="button"
                onClick={() => addField("phone")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{language === "fr" ? "Téléphone" : "Phone"}</span>
              </button>
              <button
                type="button"
                onClick={() => addField("select")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <List className="w-3.5 h-3.5" />
                <span>{language === "fr" ? "Liste déroulante" : "Dropdown"}</span>
              </button>
              <button
                type="button"
                onClick={() => addField("checkbox")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>{language === "fr" ? "Cases à cocher" : "Checkboxes"}</span>
              </button>
              <button
                type="button"
                onClick={() => addField("file")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>{language === "fr" ? "Fichier / Pièce jointe" : "Attachment"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Section 3: Comportement après soumission */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <h2 className="font-heading font-bold text-sm text-[#F5F7FA] flex items-center gap-2 pb-3 border-b border-[#1B2535]">
            <Sparkles className="w-4 h-4 text-neon-lime" />
            <span>
              {language === "fr"
                ? "3. Options de soumission et message de remerciement"
                : "3. Submission options and thank-you message"}
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#94A3B8]">
                {language === "fr" ? "Texte du bouton d'envoi" : "Submit button text"}
              </label>
              <input
                type="text"
                value={submitButtonText}
                onChange={(e) => setSubmitButtonText(e.target.value)}
                placeholder={language === "fr" ? "Envoyer ma réponse" : "Submit my response"}
                className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#94A3B8]">
                {language === "fr"
                  ? "URL de redirection après envoi (optionnel)"
                  : "Redirect URL after submission (optional)"}
              </label>
              <input
                type="url"
                value={redirectUrl}
                onChange={(e) => setRedirectUrl(e.target.value)}
                placeholder={language === "fr" ? "https://monsite.com/merci" : "https://mysite.com/thank-you"}
                className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-semibold text-[#94A3B8]">
                {language === "fr"
                  ? "Message de confirmation affiché à l'écran"
                  : "Confirmation message displayed on screen"}
              </label>
              <textarea
                rows={2}
                value={successMessage}
                onChange={(e) => setSuccessMessage(e.target.value)}
                placeholder={
                  language === "fr"
                    ? "Merci pour votre participation !"
                    : "Thank you for your participation!"
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-between gap-4 pt-2">
          <Link
            href="/app/forms"
            className="px-5 py-2.5 rounded-xl bg-[#111827] hover:bg-[#151C2B] text-xs font-semibold text-[#94A3B8] hover:text-[#F5F7FA] transition-colors"
          >
            {language === "fr" ? "Annuler" : "Cancel"}
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)] cursor-pointer"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4 stroke-[2.5]" />
            )}
            <span>
              {isSubmitting
                ? (language === "fr" ? "Enregistrement..." : "Saving...")
                : (language === "fr" ? "Enregistrer les modifications" : "Save Changes")}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
