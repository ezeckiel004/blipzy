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

export default function EditFormPage() {
  const params = useParams();
  const router = useRouter();
  const formId = params.id as string;

  const [form, setForm] = useState<FormItem | null>(null);
  const [loading, setLoading] = useState(true);

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitButtonText, setSubmitButtonText] = useState("Envoyer ma réponse");
  const [successMessage, setSuccessMessage] = useState("Merci pour votre réponse !");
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
        setSubmitButtonText(f.submitButtonText || "Envoyer ma réponse");
        setSuccessMessage(f.successMessage || "Merci pour votre réponse !");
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
        setErrorMessage(err.message || "Impossible de charger le formulaire.");
      } finally {
        setLoading(false);
      }
    }

    loadForm();
  }, [formId]);

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const addField = (type: FormFieldDefinition["type"]) => {
    const newId = `field-${Date.now()}`;
    const defaultLabels: Record<FormFieldDefinition["type"], string> = {
      text: "Nouveau champ texte",
      textarea: "Zone de texte détaillée",
      email: "Adresse email",
      phone: "Numéro de téléphone",
      number: "Nombre / Chiffre",
      date: "Date",
      url: "Lien URL",
      select: "Sélectionnez une option",
      radio: "Choisissez une réponse",
      checkbox: "Sélectionnez vos options",
      file: "Pièce jointe / Fichier",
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
      alert("Le formulaire doit contenir au moins un champ.");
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
      setErrorMessage("Veuillez renseigner un titre pour le formulaire.");
      return;
    }

    if (fields.length === 0) {
      setErrorMessage("Veuillez ajouter au moins un champ au formulaire.");
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const updated = await formsApi.update(formId, {
        title: title.trim(),
        description: description.trim() || undefined,
        fieldsConfig: fields,
        submitButtonText: submitButtonText.trim() || "Envoyer ma réponse",
        successMessage: successMessage.trim() || "Merci pour votre réponse !",
        redirectUrl: redirectUrl.trim() || undefined,
        isPublished,
      });

      setForm(updated);
      showToast("Formulaire mis à jour avec succès !");
    } catch (err: any) {
      setErrorMessage(err.message || "Erreur lors de la mise à jour du formulaire.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-16 text-center space-y-3">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-neon-lime" />
        <p className="text-xs text-[#94A3B8]">Chargement du formulaire...</p>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="max-w-xl mx-auto p-12 text-center rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
        <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">Formulaire introuvable</h2>
        <p className="text-xs text-[#94A3B8]">{errorMessage || "Ce formulaire n'existe pas ou a été supprimé."}</p>
        <Link
          href="/app/forms"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-[#F5F7FA] hover:bg-[#151C2B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Retour aux formulaires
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
            title="Retour à la liste"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F7FA]">
                Modifier le formulaire
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#111827] text-neon-lime border border-[#263247]">
                /forms/{form.slug}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
              Éditez les questions, les options de soumission et les réglages de partage en temps réel.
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
            <span>Aperçu public</span>
          </Link>
          <Link
            href={`/app/forms/${form.id}/responses`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#111827] border border-[#263247] text-xs font-semibold text-neon-lime hover:border-neon-lime/40 transition-colors"
          >
            <span>Voir les réponses ({form.submissionsCount})</span>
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
              <span>1. Informations générales</span>
            </h2>
            <label className="flex items-center gap-2 text-xs text-[#94A3B8] cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 rounded bg-[#111827] border-[#263247] text-neon-lime focus:ring-0 cursor-pointer"
              />
              <span className={isPublished ? "text-emerald-400 font-semibold" : "text-[#64748B]"}>
                {isPublished ? "Formulaire ouvert aux réponses" : "Formulaire suspendu (brouillon)"}
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-semibold text-[#94A3B8] flex items-center justify-between">
                <span>Titre du formulaire <span className="text-neon-lime">*</span></span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="ex: Sondage de satisfaction clients 2026"
                className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-semibold text-[#94A3B8]">
                Description ou consignes d'introduction (optionnel)
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Expliquez à vos répondants l'objectif de ce formulaire..."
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
              <span>2. Champs et questions ({fields.length})</span>
            </h2>
            <span className="text-xs text-[#64748B]">Glissez ou utilisez les flèches pour réordonner</span>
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
                        placeholder="Intitulé de la question..."
                      />
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveField(index, "up")}
                        disabled={index === 0}
                        className="p-1 rounded-lg text-[#64748B] hover:text-[#F5F7FA] hover:bg-[#1B2535] disabled:opacity-20 transition-colors"
                        title="Monter"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveField(index, "down")}
                        disabled={index === fields.length - 1}
                        className="p-1 rounded-lg text-[#64748B] hover:text-[#F5F7FA] hover:bg-[#1B2535] disabled:opacity-20 transition-colors"
                        title="Descendre"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeField(field.id)}
                        className="p-1 rounded-lg text-[#64748B] hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        title="Supprimer ce champ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Field Settings row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
                    <div>
                      <label className="text-[10px] text-[#64748B] block mb-1">Type de champ</label>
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
                        <option value="text">Texte court</option>
                        <option value="textarea">Paragraphe long</option>
                        <option value="email">Adresse Email</option>
                        <option value="phone">Téléphone</option>
                        <option value="number">Nombre / Chiffre</option>
                        <option value="date">Date</option>
                        <option value="url">URL de site Web</option>
                        <option value="select">Menu déroulant (Select)</option>
                        <option value="radio">Choix unique (Radio)</option>
                        <option value="checkbox">Choix multiple (Cases)</option>
                        <option value="file">Téléversement de fichier</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] text-[#64748B] block mb-1">Placeholder (texte indicatif)</label>
                      <input
                        type="text"
                        value={field.placeholder || ""}
                        onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                        placeholder="ex: Votre réponse ici..."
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
                        <span>Réponse obligatoire</span>
                      </label>
                    </div>
                  </div>

                  {/* Options editor for choice fields */}
                  {hasOptions && (
                    <div className="pt-2 pl-4 border-l-2 border-neon-lime/30 space-y-2">
                      <label className="text-[10px] text-[#94A3B8] font-semibold uppercase tracking-wider block">
                        Options de choix :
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
                                <Trash2 className="w-3 h-3" />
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
                        <Plus className="w-3 h-3" />
                        <span>Ajouter une option</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Add Field Bar */}
          <div className="pt-3 border-t border-[#1B2535]">
            <span className="text-[11px] text-[#64748B] block mb-2">Ajouter un nouveau type de champ :</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => addField("text")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <Type className="w-3.5 h-3.5" />
                <span>Texte court</span>
              </button>
              <button
                type="button"
                onClick={() => addField("textarea")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <AlignLeft className="w-3.5 h-3.5" />
                <span>Paragraphe</span>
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
                <span>Téléphone</span>
              </button>
              <button
                type="button"
                onClick={() => addField("select")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <List className="w-3.5 h-3.5" />
                <span>Liste déroulante</span>
              </button>
              <button
                type="button"
                onClick={() => addField("checkbox")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>Cases à cocher</span>
              </button>
              <button
                type="button"
                onClick={() => addField("file")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 text-xs text-[#F5F7FA] hover:text-neon-lime transition-colors"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Fichier / Pièce jointe</span>
              </button>
            </div>
          </div>
        </div>

        {/* Section 3: Comportement après soumission */}
        <div className="p-6 rounded-3xl bg-[#0D1320] border border-[#263247] space-y-4">
          <h2 className="font-heading font-bold text-sm text-[#F5F7FA] flex items-center gap-2 pb-3 border-b border-[#1B2535]">
            <Sparkles className="w-4 h-4 text-neon-lime" />
            <span>3. Options de soumission et message de remerciement</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#94A3B8]">
                Texte du bouton d'envoi
              </label>
              <input
                type="text"
                value={submitButtonText}
                onChange={(e) => setSubmitButtonText(e.target.value)}
                placeholder="Envoyer ma réponse"
                className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#94A3B8]">
                URL de redirection après envoi (optionnel)
              </label>
              <input
                type="url"
                value={redirectUrl}
                onChange={(e) => setRedirectUrl(e.target.value)}
                placeholder="https://monsite.com/merci"
                className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime/40"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-semibold text-[#94A3B8]">
                Message de confirmation affiché à l'écran
              </label>
              <textarea
                rows={2}
                value={successMessage}
                onChange={(e) => setSuccessMessage(e.target.value)}
                placeholder="Merci pour votre participation !"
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
            Annuler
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
            <span>{isSubmitting ? "Enregistrement..." : "Enregistrer les modifications"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
