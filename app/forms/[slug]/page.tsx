"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Send,
  UploadCloud,
  FileText,
  ExternalLink,
} from "lucide-react";
import { formsApi, PublicFormInfo, FormFieldDefinition } from "@/lib/formsApi";

export default function PublicFormSubmissionPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [form, setForm] = useState<PublicFormInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form values state
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    message: string;
    redirectUrl?: string | null;
  } | null>(null);

  useEffect(() => {
    if (!slug) return;

    formsApi
      .getPublic(slug)
      .then((data) => {
        setForm(data);
      })
      .catch((err) => {
        setError(err.message || "Formulaire introuvable ou fermé.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  const handleInputChange = (fieldId: string, value: any) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  };

  const handleCheckboxChange = (fieldId: string, option: string, isChecked: boolean) => {
    const currentValues: string[] = Array.isArray(formData[fieldId]) ? formData[fieldId] : [];
    const newValues = isChecked
      ? [...currentValues, option]
      : currentValues.filter((v) => v !== option);
    setFormData((prev) => ({ ...prev, [fieldId]: newValues }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;

    // Validate required fields
    for (const field of form.fieldsConfig) {
      if (field.required) {
        const val = formData[field.id];
        if (val === undefined || val === null || (typeof val === "string" && !val.trim())) {
          setSubmissionError(`Le champ « ${field.label} » est obligatoire.`);
          return;
        }
      }
    }

    setSubmissionError(null);
    setSubmitting(true);

    try {
      const res = await formsApi.submit(slug, formData);
      setSubmitted({
        message: res.message || "Votre réponse a été enregistrée avec succès !",
        redirectUrl: res.redirectUrl,
      });

      if (res.redirectUrl) {
        setTimeout(() => {
          window.location.href = res.redirectUrl!;
        }, 2000);
      }
    } catch (err: any) {
      setSubmissionError(err.message || "Erreur lors de l'envoi de votre réponse.");
      setSubmitting(false);
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-3">
          <Loader2 className="w-10 h-10 text-neon-lime animate-spin mx-auto" />
          <p className="text-xs text-[#94A3B8] font-heading tracking-wide">
            Chargement du formulaire...
          </p>
        </div>
      </div>
    );
  }

  // ERROR / NOT FOUND
  if (error || !form) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-[#F5F7FA]">
              Formulaire indisponible
            </h1>
            <p className="text-xs text-[#94A3B8] mt-1.5">
              {error || "Ce formulaire a été clôturé ou n'existe pas."}
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(199,255,0,0.2)]"
          >
            Découvrir Blipzy
          </Link>
        </div>
      </div>
    );
  }

  // SUBMITTED SUCCESS STATE
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
        <div />
        <div className="max-w-lg w-full mx-auto p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-heading font-bold text-[#F5F7FA]">
              Réponse bien envoyée !
            </h1>
            <p className="text-xs sm:text-sm text-[#94A3B8]">
              {submitted.message}
            </p>
          </div>

          {submitted.redirectUrl && (
            <div className="p-3 rounded-xl bg-[#111827] text-xs text-[#64748B] flex items-center justify-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-neon-lime" />
              <span>Redirection automatique en cours...</span>
            </div>
          )}

          <div className="pt-4 border-t border-[#1B2535]">
            <button
              onClick={() => {
                setSubmitted(null);
                setFormData({});
              }}
              className="text-xs text-[#94A3B8] hover:text-neon-lime transition-colors"
            >
              Envoyer une autre réponse
            </button>
          </div>
        </div>

        <footer className="text-center text-xs text-[#64748B] py-4">
          Propulsé par <Link href="/" className="text-neon-lime hover:underline">Blipzy</Link> • Formulaires sans code
        </footer>
      </div>
    );
  }

  // FORM FILLING SCREEN
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
      {/* Top Bar */}
      <header className="max-w-2xl mx-auto w-full flex items-center justify-between pb-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime">
            <FileSpreadsheet className="w-4 h-4" />
          </div>
          <span className="font-heading font-bold text-base text-[#F5F7FA]">
            Blipzy <span className="text-neon-lime">Forms</span>
          </span>
        </Link>

        <span className="text-[11px] text-[#64748B] font-mono">
          Formulaire sécurisé
        </span>
      </header>

      {/* Main Form Container */}
      <main className="max-w-2xl w-full mx-auto">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-[0_20px_60px_rgba(0,0,0,0.6)] space-y-6">
          {/* Header info */}
          <div className="space-y-2 pb-5 border-b border-[#1B2535]">
            <h1 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
              {form.title}
            </h1>
            {form.description && (
              <p className="text-xs sm:text-sm text-[#94A3B8] whitespace-pre-line leading-relaxed">
                {form.description}
              </p>
            )}
          </div>

          {submissionError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{submissionError}</span>
            </div>
          )}

          {/* Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {form.fieldsConfig.map((field) => {
              return (
                <div key={field.id} className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#F5F7FA]">
                    {field.label} {field.required && <span className="text-neon-lime">*</span>}
                  </label>

                  {/* Field Rendering by Type */}
                  {field.type === "text" && (
                    <input
                      type="text"
                      required={field.required}
                      placeholder={field.placeholder || "Votre réponse..."}
                      value={formData[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  )}

                  {field.type === "textarea" && (
                    <textarea
                      rows={3}
                      required={field.required}
                      placeholder={field.placeholder || "Votre message..."}
                      value={formData[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime leading-relaxed"
                    />
                  )}

                  {field.type === "email" && (
                    <input
                      type="email"
                      required={field.required}
                      placeholder={field.placeholder || "exemple@domaine.com"}
                      value={formData[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime"
                    />
                  )}

                  {field.type === "phone" && (
                    <input
                      type="tel"
                      required={field.required}
                      placeholder={field.placeholder || "+229 97 00 00 00"}
                      value={formData[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime font-mono"
                    />
                  )}

                  {field.type === "select" && (
                    <select
                      required={field.required}
                      value={formData[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime"
                    >
                      <option value="">Sélectionnez une option...</option>
                      {field.options?.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}

                  {field.type === "radio" && (
                    <div className="space-y-2 pt-1">
                      {field.options?.map((opt, i) => (
                        <label
                          key={i}
                          className="flex items-center gap-3 p-3 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 cursor-pointer transition-colors"
                        >
                          <input
                            type="radio"
                            name={field.id}
                            value={opt}
                            required={field.required}
                            checked={formData[field.id] === opt}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                            className="w-4 h-4 text-neon-lime border-[#263247] bg-[#0D1320] focus:ring-0"
                          />
                          <span className="text-xs text-[#F5F7FA]">{opt}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {field.type === "checkbox" && (
                    <div className="space-y-2 pt-1">
                      {field.options?.map((opt, i) => {
                        const isChecked = Array.isArray(formData[field.id])
                          ? formData[field.id].includes(opt)
                          : false;

                        return (
                          <label
                            key={i}
                            className="flex items-center gap-3 p-3 rounded-xl bg-[#111827] border border-[#263247] hover:border-neon-lime/40 cursor-pointer transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) =>
                                handleCheckboxChange(field.id, opt, e.target.checked)
                              }
                              className="w-4 h-4 text-neon-lime rounded border-[#263247] bg-[#0D1320] focus:ring-0"
                            />
                            <span className="text-xs text-[#F5F7FA]">{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {field.type === "file" && (
                    <div className="p-4 rounded-xl bg-[#111827] border border-dashed border-[#263247] text-center space-y-2">
                      <UploadCloud className="w-6 h-6 text-neon-lime mx-auto" />
                      <input
                        type="file"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleInputChange(field.id, file.name);
                          }
                        }}
                        className="text-xs text-[#94A3B8] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-neon-lime file:text-obsidian hover:file:bg-lime-hover"
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-2xl bg-neon-lime text-obsidian font-heading font-bold text-sm hover:bg-lime-hover transition-all shadow-[0_0_30px_rgba(199,255,0,0.25)] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Envoi de votre réponse...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{form.submitButtonText || "Envoyer"}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-2xl mx-auto w-full pt-8 text-center text-xs text-[#64748B]">
        Propulsé par <Link href="/" className="text-neon-lime font-semibold hover:underline">Blipzy</Link> • Formulaires sans code pour WhatsApp et le web
      </footer>
    </div>
  );
}
