"use client";

import React, { useState, useEffect, use } from "react";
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
  RefreshCw,
  X,
  Lock,
  Star,
  Check,
  RotateCcw,
  PenTool,
  Clock,
  Calendar,
  Globe,
  Hash,
} from "lucide-react";
import { formsApi, PublicFormInfo, FormFieldDefinition } from "@/lib/formsApi";

// Interactive Signature Canvas Component
function SignaturePad({
  value,
  onChange,
}: {
  value?: string;
  onChange: (val: string) => void;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = React.useState(false);
  const [hasDrawn, setHasDrawn] = React.useState(Boolean(value));

  const startDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = "#C7FF00";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    setHasDrawn(true);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      const dataUrl = canvas.toDataURL("image/png");
      onChange(dataUrl);
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    onChange("");
  };

  return (
    <div className="space-y-2">
      <div className="relative rounded-2xl border border-[#263247] bg-[#0D1320] overflow-hidden group">
        <canvas
          ref={canvasRef}
          width={500}
          height={160}
          onPointerDown={startDrawing}
          onPointerMove={draw}
          onPointerUp={stopDrawing}
          onPointerCancel={stopDrawing}
          className="w-full h-40 touch-none cursor-crosshair block"
        />
        {!hasDrawn && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-xs text-[#64748B] gap-2">
            <PenTool className="w-4 h-4 text-[#64748B]" />
            <span>Signez ici avec votre doigt ou la souris</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-[#64748B]">
        <span className="text-[11px]">Tracé manuscrit sécurisé</span>
        <button
          type="button"
          onClick={clearCanvas}
          className="inline-flex items-center gap-1 text-[11px] text-[#94A3B8] hover:text-rose-400 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Effacer</span>
        </button>
      </div>
    </div>
  );
}

export default function PublicFormSubmissionPage(props: {
  params?: Promise<{ slug: string }>;
}) {
  // Support both Next.js 16 Promise params and useParams client hook
  const resolvedParams = props.params ? use(props.params) : null;
  const clientParams = useParams();
  const rawSlug = resolvedParams?.slug || (clientParams?.slug as string | string[] | undefined);
  const slug = (Array.isArray(rawSlug) ? rawSlug[0] : (rawSlug || "")).trim();

  const [form, setForm] = useState<PublicFormInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [slowLoading, setSlowLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  // Form values state
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    message: string;
    redirectUrl?: string | null;
  } | null>(null);

  // Timer for server spin-up indicator (Render cold start)
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (loading) {
      timer = setTimeout(() => {
        setSlowLoading(true);
      }, 3500);
    } else {
      setSlowLoading(false);
    }
    return () => clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    if (!slug) return;

    setLoading(true);
    setError(null);

    formsApi
      .getPublic(slug)
      .then((data) => {
        setForm(data);
      })
      .catch((err) => {
        console.error("Erreur de récupération du formulaire:", err);
        setError(err.message || "Formulaire introuvable ou fermé.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug, retryKey]);

  // Safely extract and sanitize fieldsConfig as a guaranteed array with valid labels
  const fields: FormFieldDefinition[] = React.useMemo(() => {
    if (!form) return [];
    let rawList: any[] = [];
    if (Array.isArray(form.fieldsConfig)) {
      rawList = form.fieldsConfig;
    } else if (typeof (form as any).fieldsConfig === "string") {
      try {
        const parsed = JSON.parse((form as any).fieldsConfig);
        if (Array.isArray(parsed)) rawList = parsed;
      } catch {
        rawList = [];
      }
    } else if (Array.isArray((form as any).fields)) {
      rawList = (form as any).fields;
    }

    // Filter out invalid items (such as empty arrays []) and guarantee complete objects
    return rawList
      .filter((item) => item && typeof item === "object" && !Array.isArray(item))
      .map((item, idx) => ({
        id: String(item.id || `field-${idx + 1}`),
        label: String(item.label || item.title || item.name || item.question || `Question ${idx + 1}`).trim(),
        type: (item.type || "text") as FormFieldDefinition["type"],
        required: item.type === "section" ? false : Boolean(item.required),
        placeholder: item.placeholder ? String(item.placeholder) : "",
        options: Array.isArray(item.options) ? item.options.map(String) : undefined,
        helpText: item.helpText ? String(item.helpText) : undefined,
        min: typeof item.min === "number" ? item.min : undefined,
        max: typeof item.max === "number" ? item.max : undefined,
        accept: item.accept ? String(item.accept) : undefined,
      }));
  }, [form]);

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

    // Validate required fields (ignoring visual sections)
    for (const field of fields) {
      if (field.type === "section") continue;
      if (field.required) {
        const val = formData[field.id];
        if (
          val === undefined ||
          val === null ||
          (typeof val === "string" && !val.trim()) ||
          (Array.isArray(val) && val.length === 0)
        ) {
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
        }, 2500);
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
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-4 shadow-2xl">
          <div className="relative w-12 h-12 mx-auto flex items-center justify-center">
            <Loader2 className="w-10 h-10 text-neon-lime animate-spin" />
          </div>
          <div>
            <h2 className="text-base font-heading font-semibold text-[#F5F7FA]">
              Chargement du formulaire...
            </h2>
            <p className="text-xs text-[#94A3B8] mt-1">
              Connexion sécurisée en cours
            </p>
          </div>

          {slowLoading && (
            <div className="p-3 rounded-xl bg-[#111827] border border-[#263247]/80 text-[11px] text-[#94A3B8] space-y-1 animate-in fade-in duration-500">
              <span className="font-semibold text-neon-lime block">
                Démarrage du service...
              </span>
              <span>
                Le serveur sécurisé s'initialise. Vos questions s'afficheront dans quelques secondes.
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ERROR / NOT FOUND STATE
  if (error || !form) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-6 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-lg font-heading font-bold text-[#F5F7FA]">
              Formulaire indisponible
            </h1>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {error || "Ce formulaire a été clôturé ou n'existe pas."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
            <button
              onClick={() => setRetryKey((k) => k + 1)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs font-semibold text-[#F5F7FA] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 text-neon-lime" />
              <span>Réessayer</span>
            </button>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-neon-lime text-white text-xs font-heading font-semibold hover:bg-lime-hover transition-colors shadow-[0_0_20px_rgba(47,111,255,0.25)]"
            >
              Découvrir Blipzy
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // SUBMITTED SUCCESS STATE
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
        <div />
        <div className="max-w-lg w-full mx-auto p-8 rounded-3xl bg-[#0D1320] border border-[#263247] text-center space-y-6 shadow-2xl animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-heading font-bold text-[#F5F7FA]">
              Réponse enregistrée !
            </h1>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              {submitted.message}
            </p>
          </div>

          {submitted.redirectUrl && (
            <div className="p-3 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#94A3B8] flex items-center justify-center gap-2">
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
          Propulsé par{" "}
          <Link href="/" className="text-neon-lime hover:underline font-semibold">
            Blipzy
          </Link>{" "}
          • Formulaires sans code
        </footer>
      </div>
    );
  }

  // FORM FILLING SCREEN
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
      {/* Top Header */}
      <header className="max-w-2xl mx-auto w-full flex items-center justify-between pb-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime group-hover:scale-105 transition-transform">
            <FileSpreadsheet className="w-4 h-4" />
          </div>
          <span className="font-heading font-bold text-base text-[#F5F7FA]">
            Blipzy <span className="text-neon-lime">Forms</span>
          </span>
        </Link>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111827] border border-[#263247] text-[11px] text-[#64748B] font-mono">
          <Lock className="w-3 h-3 text-emerald-400" />
          <span>Formulaire sécurisé</span>
        </span>
      </header>

      {/* Main Form Box */}
      <main className="max-w-2xl w-full mx-auto my-auto">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-[#263247] shadow-[0_20px_60px_rgba(0,0,0,0.6)] space-y-6">
          {/* Header Info */}
          <div className="space-y-2 pb-5 border-b border-[#1B2535]">
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
                {form.title}
              </h1>
              {form.creatorName && (
                <span className="text-[10px] text-[#64748B] px-2 py-0.5 rounded-md bg-[#111827] border border-[#263247] shrink-0">
                  par {form.creatorName}
                </span>
              )}
            </div>

            {form.description && (
              <p className="text-xs sm:text-sm text-[#94A3B8] whitespace-pre-line leading-relaxed">
                {form.description}
              </p>
            )}
          </div>

          {submissionError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-center gap-2.5 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{submissionError}</span>
            </div>
          )}

          {/* Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {fields.length === 0 ? (
              <div className="p-8 text-center text-[#64748B] text-xs bg-[#111827] rounded-2xl border border-[#263247]">
                Ce formulaire ne contient aucune question pour le moment.
              </div>
            ) : (
              fields.map((field) => {
                // RENDER SECTION DIVIDER
                if (field.type === "section") {
                  return (
                    <div
                      key={field.id}
                      className="pt-6 pb-2 border-b border-[#263247] space-y-1 text-left"
                    >
                      <h3 className="text-base sm:text-lg font-heading font-bold text-[#F5F7FA] tracking-tight">
                        {field.label}
                      </h3>
                      {field.placeholder && (
                        <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                          {field.placeholder}
                        </p>
                      )}
                      {field.helpText && (
                        <p className="text-xs text-[#64748B]">{field.helpText}</p>
                      )}
                    </div>
                  );
                }

                // STANDARD QUESTION CARD
                return (
                  <div key={field.id} className="space-y-2 text-left">
                    <label className="block text-xs font-semibold text-[#F5F7FA]">
                      {field.label}{" "}
                      {field.required && (
                        <span className="text-neon-lime" title="Obligatoire">
                          *
                        </span>
                      )}
                    </label>

                    {field.helpText && (
                      <p className="text-[11px] text-[#94A3B8]">{field.helpText}</p>
                    )}

                    {/* Standard Text Inputs */}
                    {(field.type === "text" || field.type === "url" || field.type === "date" || field.type === "time") && (
                      <input
                        type={field.type === "time" ? "time" : field.type === "date" ? "date" : field.type === "url" ? "url" : "text"}
                        required={field.required}
                        placeholder={field.placeholder || "Votre réponse..."}
                        value={formData[field.id] || ""}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime transition-colors"
                      />
                    )}

                    {/* Number input */}
                    {field.type === "number" && (
                      <input
                        type="number"
                        min={field.min}
                        max={field.max}
                        required={field.required}
                        placeholder={field.placeholder || "0"}
                        value={formData[field.id] || ""}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime transition-colors font-mono"
                      />
                    )}

                    {/* Textarea */}
                    {field.type === "textarea" && (
                      <textarea
                        rows={3}
                        required={field.required}
                        placeholder={field.placeholder || "Votre message..."}
                        value={formData[field.id] || ""}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime leading-relaxed transition-colors"
                      />
                    )}

                    {/* Email */}
                    {field.type === "email" && (
                      <input
                        type="email"
                        required={field.required}
                        placeholder={field.placeholder || "exemple@domaine.com"}
                        value={formData[field.id] || ""}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime transition-colors"
                      />
                    )}

                    {/* Phone */}
                    {field.type === "phone" && (
                      <input
                        type="tel"
                        required={field.required}
                        placeholder={field.placeholder || "+229 97 00 00 00"}
                        value={formData[field.id] || ""}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] placeholder-[#64748B] focus:outline-none focus:border-neon-lime font-mono transition-colors"
                      />
                    )}

                    {/* Star Rating (1 to 5) */}
                    {field.type === "rating" && (
                      <div className="flex items-center gap-2 pt-1">
                        {[1, 2, 3, 4, 5].map((starValue) => {
                          const currentVal = Number(formData[field.id]) || 0;
                          const isFilled = starValue <= currentVal;

                          return (
                            <button
                              key={starValue}
                              type="button"
                              onClick={() => handleInputChange(field.id, starValue)}
                              className="p-1 rounded-lg hover:scale-110 transition-transform focus:outline-none"
                              title={`${starValue} / 5`}
                            >
                              <Star
                                className={`w-7 h-7 transition-colors ${
                                  isFilled
                                    ? "text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]"
                                    : "text-[#334155] hover:text-amber-400/60"
                                }`}
                              />
                            </button>
                          );
                        })}
                        {formData[field.id] && (
                          <span className="text-xs font-semibold text-amber-400 ml-2">
                            {formData[field.id]} / 5
                          </span>
                        )}
                      </div>
                    )}

                    {/* Opinion Scale (0 to 10 NPS style) */}
                    {field.type === "opinion_scale" && (
                      <div className="space-y-2 pt-1">
                        <div className="grid grid-cols-11 gap-1 sm:gap-1.5">
                          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                            const isSelected = formData[field.id] === num;
                            return (
                              <button
                                key={num}
                                type="button"
                                onClick={() => handleInputChange(field.id, num)}
                                className={`h-10 rounded-xl font-mono text-xs font-semibold border transition-all ${
                                  isSelected
                                    ? "bg-neon-lime text-obsidian border-neon-lime shadow-[0_0_15px_rgba(199,255,0,0.3)] scale-105"
                                    : "bg-[#111827] border-[#263247] text-[#F5F7FA] hover:border-neon-lime/40"
                                }`}
                              >
                                {num}
                              </button>
                            );
                          })}
                        </div>
                        <div className="flex justify-between text-[10px] text-[#64748B] px-1">
                          <span>0 = Pas du tout probable</span>
                          <span>10 = Très probable</span>
                        </div>
                      </div>
                    )}

                    {/* Yes / No Buttons */}
                    {field.type === "yes_no" && (
                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => handleInputChange(field.id, "Oui")}
                          className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-semibold transition-all ${
                            formData[field.id] === "Oui"
                              ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                              : "bg-[#111827] border-[#263247] text-[#94A3B8] hover:border-emerald-500/40"
                          }`}
                        >
                          <Check className="w-4 h-4 text-emerald-400" />
                          <span>Oui</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleInputChange(field.id, "Non")}
                          className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-semibold transition-all ${
                            formData[field.id] === "Non"
                              ? "bg-rose-500/20 border-rose-400 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.2)]"
                              : "bg-[#111827] border-[#263247] text-[#94A3B8] hover:border-rose-500/40"
                          }`}
                        >
                          <X className="w-4 h-4 text-rose-400" />
                          <span>Non</span>
                        </button>
                      </div>
                    )}

                    {/* Select Dropdown */}
                    {field.type === "select" && (
                      <select
                        required={field.required}
                        value={formData[field.id] || ""}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#263247] text-xs text-[#F5F7FA] focus:outline-none focus:border-neon-lime transition-colors"
                      >
                        <option value="">Sélectionnez une option...</option>
                        {field.options?.map((opt, i) => (
                          <option key={i} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}

                    {/* Single Choice Radio */}
                    {field.type === "radio" && (
                      <div className="space-y-2 pt-1">
                        {field.options?.map((opt, i) => {
                          const isSelected = formData[field.id] === opt;
                          return (
                            <label
                              key={i}
                              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                                isSelected
                                  ? "bg-neon-lime/10 border-neon-lime text-[#F5F7FA]"
                                  : "bg-[#111827] border-[#263247] hover:border-neon-lime/40 text-[#94A3B8]"
                              }`}
                            >
                              <input
                                type="radio"
                                name={field.id}
                                value={opt}
                                required={field.required}
                                checked={isSelected}
                                onChange={(e) => handleInputChange(field.id, e.target.value)}
                                className="w-4 h-4 text-neon-lime border-[#263247] bg-[#0D1320] focus:ring-0"
                              />
                              <span className="text-xs">{opt}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}

                    {/* Multiple Choice Checkbox */}
                    {field.type === "checkbox" && (
                      <div className="space-y-2 pt-1">
                        {field.options?.map((opt, i) => {
                          const isChecked = Array.isArray(formData[field.id])
                            ? formData[field.id].includes(opt)
                            : false;

                          return (
                            <label
                              key={i}
                              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                                isChecked
                                  ? "bg-neon-lime/10 border-neon-lime text-[#F5F7FA]"
                                  : "bg-[#111827] border-[#263247] hover:border-neon-lime/40 text-[#94A3B8]"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) =>
                                  handleCheckboxChange(field.id, opt, e.target.checked)
                                }
                                className="w-4 h-4 text-neon-lime rounded border-[#263247] bg-[#0D1320] focus:ring-0"
                              />
                              <span className="text-xs">{opt}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}

                    {/* File Attachment */}
                    {field.type === "file" && (
                      <div className="p-4 rounded-xl bg-[#111827] border border-dashed border-[#263247] text-center space-y-2">
                        {formData[field.id] ? (
                          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#0D1320] border border-[#263247]">
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText className="w-4 h-4 text-neon-lime shrink-0" />
                              <span className="text-xs text-[#F5F7FA] truncate">
                                {formData[field.id]}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleInputChange(field.id, "")}
                              className="p-1 rounded text-[#64748B] hover:text-rose-400 transition-colors"
                              title="Supprimer le fichier"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <UploadCloud className="w-6 h-6 text-neon-lime mx-auto" />
                            <input
                              type="file"
                              accept={field.accept}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  handleInputChange(field.id, file.name);
                                }
                              }}
                              className="text-xs text-[#94A3B8] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-neon-lime file:text-white hover:file:bg-lime-hover cursor-pointer"
                            />
                          </>
                        )}
                      </div>
                    )}

                    {/* Handwritten Signature Pad */}
                    {field.type === "signature" && (
                      <SignaturePad
                        value={formData[field.id]}
                        onChange={(val) => handleInputChange(field.id, val)}
                      />
                    )}
                  </div>
                );
              })
            )}

            {/* Submit Button */}
            {fields.length > 0 && (
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-2xl bg-neon-lime text-white font-heading font-bold text-sm hover:bg-lime-hover transition-all shadow-[0_0_30px_rgba(47,111,255,0.25)] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Envoi de votre réponse...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{form.submitButtonText || "Envoyer ma réponse"}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-2xl mx-auto w-full pt-8 text-center text-xs text-[#64748B]">
        Propulsé par{" "}
        <Link href="/" className="text-neon-lime font-semibold hover:underline">
          Blipzy
        </Link>{" "}
        • Formulaires sans code pour WhatsApp et le web
      </footer>
    </div>
  );
}
