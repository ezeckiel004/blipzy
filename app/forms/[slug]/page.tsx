"use client";

import { asCaughtError } from "@/lib/errors";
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
  GraduationCap,
  ShieldAlert,
  ShieldCheck,
  Maximize2,
  AlertTriangle,
  Mic,
  Square,
  Volume2,
} from "lucide-react";
import { formsApi, PublicFormInfo, FormFieldDefinition, normalizeFieldType } from "@/lib/formsApi";

// Voice Recorder & Audio File Uploader Component for Forms (Cloudflare R2 Storage)
type FormValue =
  | string
  | number
  | boolean
  | string[]
  | { url: string; name?: string }
  | null;

function AudioRecorderInput({
  slug,
  fieldId,
  value,
  onChange,
}: {
  slug: string;
  fieldId: string;
  value?: string | { url: string; name?: string } | null;
  onChange: (val: string | { url: string; name?: string } | null) => void;
}) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(
    (typeof value === "object" ? value?.url : typeof value === "string" ? value : null) ?? null
  );

  const timerRef = React.useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startRecording = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunks, { type: "audio/webm" });
        const localUrl = URL.createObjectURL(blob);
        setAudioUrl(localUrl);
        await uploadAudioBlob(blob, `voice-recording-${Date.now()}.webm`);
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setRecordingSeconds(0);

      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch (rawError) {
   const err = asCaughtError(rawError);
      console.error("Microphone access error:", err);
      setError("Impossible d'accéder au microphone. Veuillez autoriser l'accès ou téléverser un fichier audio.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const uploadAudioBlob = async (blobOrFile: Blob | File, filename: string) => {
    setIsUploading(true);
    setError(null);
    try {
      const uploaded = await formsApi.uploadPublicMedia(slug, blobOrFile, filename);
      onChange(uploaded);
      setAudioUrl(uploaded.url);
    } catch (rawError) {
   const err = asCaughtError(rawError);
      console.error("Audio upload error:", err);
      setError(err.message || "Erreur lors du téléversement du fichier audio sur Cloudflare R2.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setAudioUrl(localUrl);
      await uploadAudioBlob(file, file.name);
    }
  };

  const clearAudio = () => {
    setAudioUrl(null);
    setRecordingSeconds(0);
    onChange(null);
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const uploadedData = typeof value === "object" && value ? value : null;

  return (
    <div className="p-4 rounded-2xl bg-[#0D1320] border border-[#263247] space-y-3">
      {error && (
        <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {audioUrl || uploadedData ? (
        <div className="p-3.5 rounded-xl bg-[#111827] border border-rose-500/30 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-rose-400">
              <Volume2 className="w-4 h-4 animate-pulse" />
              <span className="text-xs font-semibold text-[#F5F7FA] truncate">
                {uploadedData?.name || "Enregistrement vocal prêt"}
              </span>
            </div>
            {isUploading ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-neon-lime">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Cloudflare R2...</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                <Check className="w-3 h-3" />
                <span>Enregistré sur Cloudflare R2</span>
              </span>
            )}
          </div>

          <audio controls src={audioUrl || uploadedData?.url} className="w-full h-9 rounded-lg" />

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={clearAudio}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#151C2B] hover:bg-[#1B2535] border border-[#263247] text-xs text-rose-400 hover:text-rose-300 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Réenregistrer / Remplacer</span>
            </button>
          </div>
        </div>
      ) : isRecording ? (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-center space-y-3 animate-pulse">
          <div className="inline-flex items-center gap-2 text-rose-400 font-mono text-lg font-bold">
            <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
            <span>{formatTimer(recordingSeconds)}</span>
          </div>
          <p className="text-xs text-[#94A3B8]">Enregistrement vocal en cours... Parlez clairement dans votre microphone.</p>
          <button
            type="button"
            onClick={stopRecording}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-heading font-bold text-xs shadow-lg transition-all"
          >
            <Square className="w-4 h-4 fill-white" />
            <span>Terminer & Enregistrer</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={startRecording}
            disabled={isUploading}
            className="p-4 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] hover:border-rose-500/40 text-center space-y-2 group transition-all cursor-pointer"
          >
            <Mic className="w-6 h-6 text-rose-400 mx-auto group-hover:scale-110 transition-transform" />
            <div>
              <span className="block text-xs font-semibold text-[#F5F7FA]">Enregistrer avec Dictaphone</span>
              <span className="text-[11px] text-[#64748B]">Utiliser le microphone web</span>
            </div>
          </button>

          <label className="p-4 rounded-xl bg-[#111827] hover:bg-[#151C2B] border border-[#263247] hover:border-neon-lime/40 text-center space-y-2 group transition-all cursor-pointer block">
            <UploadCloud className="w-6 h-6 text-neon-lime mx-auto group-hover:scale-110 transition-transform" />
            <div>
              <span className="block text-xs font-semibold text-[#F5F7FA]">Choisir un fichier audio</span>
              <span className="text-[11px] text-[#64748B]">.mp3, .wav, .m4a, .ogg, .webm</span>
            </div>
            <input
              type="file"
              accept="audio/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      )}
    </div>
  );
}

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

export default function PublicFormSubmissionPage() {
  const clientParams = useParams();
  const rawSlug = clientParams?.slug as string | string[] | undefined;
  const slug = (Array.isArray(rawSlug) ? rawSlug[0] : (rawSlug || "")).trim();

  const [form, setForm] = useState<PublicFormInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [slowLoading, setSlowLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  // Form values state
  const [formData, setFormData] = useState<Record<string, FormValue>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    message: string;
    redirectUrl?: string | null;
  } | null>(null);

  // Exam Mode States
  const [examStarted, setExamStarted] = useState(false);
  const [examStartTime, setExamStartTime] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [violationsCount, setViolationsCount] = useState<number>(0);
  const [violationsLog, setViolationsLog] = useState<
    Array<{ type: string; timestamp: string; message: string }>
  >([]);
  const [showViolationModal, setShowViolationModal] = useState<boolean>(false);
  const [violationModalMessage, setViolationModalMessage] = useState<string>("");
  const [isDisqualified, setIsDisqualified] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Stale-closure safety refs
  const formDataRef = React.useRef(formData);
  useEffect(() => {
    formDataRef.current = formData;
  }, [formData]);

  const violationsCountRef = React.useRef(violationsCount);
  useEffect(() => {
    violationsCountRef.current = violationsCount;
  }, [violationsCount]);

  const violationsLogRef = React.useRef(violationsLog);
  useEffect(() => {
    violationsLogRef.current = violationsLog;
  }, [violationsLog]);

  const examStartTimeRef = React.useRef(examStartTime);
  useEffect(() => {
    examStartTimeRef.current = examStartTime;
  }, [examStartTime]);

  const showViolationModalRef = React.useRef(showViolationModal);
  useEffect(() => {
    showViolationModalRef.current = showViolationModal;
  }, [showViolationModal]);

  const lastViolationTimeRef = React.useRef(0);
  const submittingRef = React.useRef(false);

  // Timer for server spin-up indicator (Render cold start)
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => {
      setSlowLoading(true);
    }, 3500);
    return () => clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    if (!slug) return;

    formsApi
      .getPublic(slug)
      .then((data) => {
        setForm(data);
        if (data?.workspace?.brandColor && typeof document !== "undefined") {
          document.documentElement.style.setProperty("--workspace-accent", data.workspace.brandColor);
          document.documentElement.style.setProperty("--color-neon-lime", data.workspace.brandColor);
          document.documentElement.style.setProperty("--workspace-accent-hover", data.workspace.brandColor);
        }
      })
      .catch((err) => {
        console.error("Erreur de récupération du formulaire:", err);
        setError(err.message || "Formulaire introuvable ou fermé.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug, retryKey]);

  // Perform Final Submit (Standard or Auto-Submit on violation / time expired)
  const performFinalSubmit = async (disqualified = false, reason = "Soumission normale") => {
    if (submittingRef.current || submitted) return;
    submittingRef.current = true;
    setSubmitting(true);
    setSubmissionError(null);

    const now = Date.now();
    const duration = examStartTimeRef.current
      ? Math.round((now - examStartTimeRef.current) / 1000)
      : 0;

    const examMetrics = form?.isExamMode
      ? {
          tabSwitchCount: violationsCountRef.current,
          isDisqualified: disqualified,
          durationSeconds: duration,
          violations: violationsLogRef.current,
        }
      : undefined;

    try {
      if (typeof document !== "undefined" && document.fullscreenElement) {
        await document.exitFullscreen().catch(() => {});
      }
    } catch {}

    try {
      const res = await formsApi.submit(slug, formDataRef.current, examMetrics);
      setSubmitted({
        message: disqualified
          ? "Épreuve clôturée pour non-respect du règlement (dépassement des sorties d'écran autorisées). Votre composition a été transmise à votre enseignant."
          : (res.message || "Votre composition a été enregistrée avec succès !"),
        redirectUrl: res.redirectUrl,
      });

      if (res.redirectUrl) {
        setTimeout(() => {
          window.location.href = res.redirectUrl!;
        }, 3000);
      }
    } catch (rawError) {
   const err = asCaughtError(rawError);
      setSubmissionError(err.message || "Erreur lors de l'envoi de votre réponse.");
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  // Start Exam in Fullscreen
  const handleStartExam = async () => {
    try {
      if (typeof document !== "undefined" && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch (e) {
      console.warn("Fullscreen request failed:", e);
    }
    const now = Date.now();
    setExamStarted(true);
    setExamStartTime(now);
    examStartTimeRef.current = now;
    lastViolationTimeRef.current = now + 1500; // grace period upon starting
    if (form?.timeLimitMinutes) {
      setRemainingSeconds(form.timeLimitMinutes * 60);
    }
    setIsFullscreen(true);
  };

  // Resume Fullscreen from violation modal
  const resumeFullscreen = async () => {
    try {
      if (typeof document !== "undefined" && !document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {}
    setShowViolationModal(false);
    showViolationModalRef.current = false;
    lastViolationTimeRef.current = Date.now() + 1500; // grace period to refocus
  };

  // Live Timer Countdown Effect
  useEffect(() => {
    if (!examStarted || remainingSeconds === null || submitted) return;

    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          clearInterval(timer);
          performFinalSubmit(false, "Temps écoulé");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examStarted, remainingSeconds, submitted]);

  // Anti-Cheat Event Listeners Effect
  useEffect(() => {
    if (!examStarted || !form?.isExamMode || submitted) return;

    const maxV = form.maxViolations || 3;

    const handleViolation = (type: string, msg: string) => {
      if (submitted || submittingRef.current || showViolationModalRef.current) return;

      const nowMs = Date.now();
      if (nowMs < lastViolationTimeRef.current || nowMs - lastViolationTimeRef.current < 1200) {
        return;
      }
      lastViolationTimeRef.current = nowMs;

      const timestamp = new Date().toISOString();
      const newViolation = { type, timestamp, message: msg };
      const nextCount = violationsCountRef.current + 1;

      // Update refs synchronously so performFinalSubmit has exact data
      violationsCountRef.current = nextCount;
      const nextLog = [...violationsLogRef.current, newViolation];
      violationsLogRef.current = nextLog;

      setViolationsCount(nextCount);
      setViolationsLog(nextLog);

      if (nextCount >= maxV) {
        setIsDisqualified(true);
        setShowViolationModal(false);
        showViolationModalRef.current = false;
        performFinalSubmit(true, `Limite autorisée atteinte (${nextCount}/${maxV})`);
      } else {
        setViolationModalMessage(
          `Vous avez quitté l'environnement de l'épreuve ! Avertissement ${nextCount}/${maxV}. Veuillez vous recentrer immédiatement sur votre composition.`
        );
        setShowViolationModal(true);
        showViolationModalRef.current = true;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        handleViolation("tab_switch", "Changement d'onglet ou minimisation de la fenêtre.");
      }
    };

    const handleBlur = () => {
      handleViolation("window_blur", "Perte de focus de la fenêtre de composition.");
    };

    const handleFullscreenChange = () => {
      const isFs = Boolean(document.fullscreenElement);
      setIsFullscreen(isFs);
      if (!isFs && !submittingRef.current && !submitted) {
        handleViolation("fullscreen_exit", "Sortie du mode plein écran.");
      }
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "Attention : Si vous quittez cette page, vos réponses seront perdues.";
      return e.returnValue;
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Anti-Copy / Paste / Context Menu if enabled
    const preventCopy = (e: ClipboardEvent) => {
      if (form.blockCopyPaste) {
        e.preventDefault();
      }
    };
    const preventPaste = (e: ClipboardEvent) => {
      if (form.blockCopyPaste) {
        e.preventDefault();
      }
    };
    const preventContextMenu = (e: MouseEvent) => {
      if (form.blockCopyPaste) {
        e.preventDefault();
      }
    };
    const preventKeys = (e: KeyboardEvent) => {
      if (!form.blockCopyPaste) return;
      if (
        e.key === "F12" ||
        (e.ctrlKey && (e.key === "u" || e.key === "U")) ||
        (e.ctrlKey && e.shiftKey && (e.key === "i" || e.key === "I")) ||
        (e.ctrlKey && (e.key === "c" || e.key === "C")) ||
        (e.ctrlKey && (e.key === "v" || e.key === "V"))
      ) {
        e.preventDefault();
      }
    };

    if (form.blockCopyPaste) {
      document.addEventListener("copy", preventCopy);
      document.addEventListener("paste", preventPaste);
      document.addEventListener("contextmenu", preventContextMenu);
      document.addEventListener("keydown", preventKeys);
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      if (form.blockCopyPaste) {
        document.removeEventListener("copy", preventCopy);
        document.removeEventListener("paste", preventPaste);
        document.removeEventListener("contextmenu", preventContextMenu);
        document.removeEventListener("keydown", preventKeys);
      }
    };
  }, [examStarted, form, submitted]);

  // Safely extract and sanitize fieldsConfig as a guaranteed array with valid labels
  const fields: FormFieldDefinition[] = React.useMemo(() => {
    if (!form) return [];
    const source = form as unknown as Record<string, unknown>;
    let rawList: unknown[] = [];
    if (Array.isArray(source.fieldsConfig)) {
      rawList = source.fieldsConfig;
    } else if (typeof source.fieldsConfig === "string") {
      try {
        const parsed: unknown = JSON.parse(source.fieldsConfig);
        if (Array.isArray(parsed)) rawList = parsed;
      } catch {
        rawList = [];
      }
    } else if (Array.isArray(source.fields)) {
      rawList = source.fields;
    }

    // Filter out invalid items (such as empty arrays []) and guarantee complete objects
    return rawList
      .filter(
        (item): item is Record<string, unknown> =>
          Boolean(item) && typeof item === "object" && !Array.isArray(item)
      )
      .map((item, idx) => ({
        id: String(item.id || `field-${idx + 1}`),
        label: String(item.label || item.title || item.name || item.question || `Question ${idx + 1}`).trim(),
        type: normalizeFieldType(String(item.type || "text")),
        required: item.type === "section" ? false : Boolean(item.required),
        placeholder: item.placeholder ? String(item.placeholder) : "",
        options: Array.isArray(item.options) ? item.options.map(String) : undefined,
        helpText: item.helpText ? String(item.helpText) : undefined,
        min: typeof item.min === "number" ? item.min : undefined,
        max: typeof item.max === "number" ? item.max : undefined,
        accept: item.accept ? String(item.accept) : undefined,
      }));
  }, [form]);

  const handleInputChange = (fieldId: string, value: FormValue) => {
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

    await performFinalSubmit(false, "Soumission manuelle");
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

          {slowLoading && loading && (
            <div className="p-3 rounded-xl bg-[#111827] border border-[#263247]/80 text-[11px] text-[#94A3B8] space-y-1 animate-in fade-in duration-500">
              <span className="font-semibold text-neon-lime block">
                Démarrage du service...
              </span>
              <span>
                Le serveur sécurisé s&apos;initialise. Vos questions s&apos;afficheront dans quelques secondes.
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
              onClick={() => {
                setLoading(true);
                setError(null);
                setSlowLoading(false);
                setRetryKey((k) => k + 1);
              }}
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

  // PRE-EXAM LOBBY SCREEN (If Exam Mode and Not Yet Started)
  if (form.isExamMode && !examStarted) {
    return (
      <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
        <header className="max-w-xl mx-auto w-full flex items-center justify-between pb-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-signal-cyan/10 border border-signal-cyan/20 flex items-center justify-center text-signal-cyan group-hover:scale-105 transition-transform">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="font-heading font-bold text-base text-[#F5F7FA]">
              Blipzy <span className="text-signal-cyan">Exam</span>
            </span>
          </Link>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111827] border border-[#263247] text-[11px] text-signal-cyan font-mono">
            <ShieldCheck className="w-3 h-3 text-signal-cyan" />
            <span>Mode Verrouillé</span>
          </span>
        </header>

        <main className="max-w-xl w-full mx-auto my-auto">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1320] border border-signal-cyan/40 shadow-[0_0_50px_rgba(0,212,255,0.08)] space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-signal-cyan/10 border border-signal-cyan/30 text-signal-cyan flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(0,212,255,0.2)]">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-signal-cyan/10 border border-signal-cyan/25 text-[11px] font-semibold text-signal-cyan">
                <span>Épreuve Surveillée Anti-Triche</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FA]">
                {form.title}
              </h1>
              {form.creatorName && (
                <p className="text-xs text-[#64748B]">
                  Organisée par <span className="text-[#94A3B8] font-semibold">{form.creatorName}</span>
                </p>
              )}
              {form.description && (
                <p className="text-xs text-[#94A3B8] leading-relaxed pt-1">
                  {form.description}
                </p>
              )}
            </div>

            {/* Security Rules Card */}
            <div className="p-4 rounded-2xl bg-[#111827] border border-[#263247] space-y-3">
              <h3 className="text-xs font-heading font-bold text-[#F5F7FA] uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                <span>Règles strictes de l&apos;épreuve :</span>
              </h3>
              <ul className="text-xs text-[#94A3B8] space-y-2">
                <li className="flex items-start gap-2.5">
                  <span className="text-signal-cyan font-bold">•</span>
                  <span><strong>Plein écran obligatoire :</strong> Vous devez rester en plein écran tout au long de la composition.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-signal-cyan font-bold">•</span>
                  <span><strong>Surveillance des sorties :</strong> Tout changement d&apos;onglet ou de fenêtre est consigné. Au-delà de <strong>{form.maxViolations || 3} avertissements</strong>, votre copie sera automatiquement soumise.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-signal-cyan font-bold">•</span>
                  <span>
                    <strong>Chronomètre :</strong>{" "}
                    {form.timeLimitMinutes
                      ? `Durée maximale de ${form.timeLimitMinutes} minutes. À la fin du temps, vos réponses seront transmises d'office.`
                      : "Aucune limite de temps imposée."}
                  </span>
                </li>
                {form.blockCopyPaste && (
                  <li className="flex items-start gap-2.5">
                    <span className="text-signal-cyan font-bold">•</span>
                    <span><strong>Anti-ChatGPT :</strong> Le copier-coller et le clic droit sont strictement désactivés sur ce formulaire.</span>
                  </li>
                )}
              </ul>
            </div>

            <button
              onClick={handleStartExam}
              className="w-full py-3.5 px-6 rounded-2xl bg-signal-cyan text-obsidian font-heading font-bold text-xs sm:text-sm hover:brightness-110 transition-all shadow-[0_0_30px_rgba(0,212,255,0.3)] flex items-center justify-center gap-2"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Passer en plein écran et démarrer l&apos;épreuve</span>
            </button>
            <p className="text-[11px] text-center text-[#64748B]">
              En cliquant, vous acceptez la surveillance de l&apos;évaluation et l&apos;envoi du rapport d&apos;intégrité.
            </p>
          </div>
        </main>

        <footer className="text-center text-xs text-[#64748B] py-4">
          Propulsé par{" "}
          <Link href="/" className="text-signal-cyan hover:underline font-semibold">
            Blipzy
          </Link>{" "}
          • Mode Examen Sécurisé
        </footer>
      </div>
    );
  }

  // FORM FILLING SCREEN
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex flex-col justify-between p-4 sm:p-8">
      {/* VIOLATION MODAL ALERT */}
      {showViolationModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-[#0F172A] border-2 border-rose-500 shadow-[0_0_60px_rgba(244,63,94,0.3)] text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-400 flex items-center justify-center mx-auto animate-bounce">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-rose-500/20 text-rose-400 border border-rose-500/40">
                Avertissement {violationsCount} / {form.maxViolations || 3}
              </span>
              <h2 className="text-lg font-heading font-bold text-[#F5F7FA]">
                Sortie de l&apos;épreuve détectée !
              </h2>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {violationModalMessage}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#111827] border border-rose-500/20 text-[11px] text-rose-300 space-y-1 text-left">
              <span className="font-bold block text-rose-400">Rappel du règlement :</span>
              <span>
                Tout changement d&apos;application, d&apos;onglet ou sortie de plein écran est strictement surveillé. Au <strong>{form.maxViolations || 3}ᵉ avertissement</strong>, votre composition sera clôturée et transmise d&apos;office.
              </span>
            </div>

            <button
              onClick={resumeFullscreen}
              className="w-full py-3 px-5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-heading font-bold text-xs transition-colors shadow-[0_0_20px_rgba(244,63,94,0.3)] flex items-center justify-center gap-2"
            >
              <Maximize2 className="w-4 h-4" />
              <span>Réactiver le plein écran et continuer</span>
            </button>
          </div>
        </div>
      )}

      {/* Exam Active Floating Bar */}
      {form.isExamMode && (
        <div className="sticky top-0 z-40 bg-[#080B12]/95 backdrop-blur-md border-b border-[#1B2535] py-2.5 px-4 sm:px-8 mb-6 -mx-4 sm:-mx-8">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
              </span>
              <span className="text-xs font-bold text-[#F5F7FA] uppercase tracking-wider hidden sm:inline">
                Épreuve en cours
              </span>
            </div>

            {/* Timer */}
            {remainingSeconds !== null && (
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold ${
                remainingSeconds <= 300
                  ? "bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse"
                  : remainingSeconds <= 600
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                  : "bg-signal-cyan/15 text-signal-cyan border border-signal-cyan/30"
              }`}>
                <Clock className="w-3.5 h-3.5" />
                <span>{Math.floor(remainingSeconds / 60)}:{(remainingSeconds % 60).toString().padStart(2, "0")}</span>
              </div>
            )}

            {/* Violations badge */}
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                violationsCount === 0
                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                  : violationsCount >= (form.maxViolations || 3)
                  ? "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                  : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
              }`}>
                <ShieldAlert className="w-3 h-3" />
                <span>Sorties : {violationsCount} / {form.maxViolations || 3}</span>
              </span>

              {!isFullscreen && (
                <button
                  type="button"
                  onClick={resumeFullscreen}
                  className="px-2.5 py-1 rounded-lg bg-signal-cyan text-obsidian text-[11px] font-bold hover:brightness-110 flex items-center gap-1"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span className="hidden sm:inline">Plein écran</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="max-w-2xl mx-auto w-full flex items-center justify-between pb-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          {form.workspace?.logoUrl ? (
            <div className="w-8 h-8 rounded-xl bg-[#111827] border border-[#263247] flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
              <img src={form.workspace.logoUrl} alt={form.workspace.name} className="w-full h-full object-contain p-1" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-xl bg-neon-lime/10 border border-neon-lime/20 flex items-center justify-center text-neon-lime group-hover:scale-105 transition-transform">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
          )}
          <span className="font-heading font-bold text-base text-[#F5F7FA]">
            {form.workspace?.name || (
              <>
                Blipzy <span className="text-neon-lime">Forms</span>
              </>
            )}
          </span>
        </Link>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111827] border border-[#263247] text-[11px] text-[#64748B] font-mono">
          <Lock className="w-3 h-3 text-emerald-400" />
          <span>Formulaire sécurisé</span>
        </span>
      </header>

      {/* Main Form Box */}
      <main
        className="max-w-2xl w-full mx-auto my-auto"
        onCopy={form.blockCopyPaste ? (e) => e.preventDefault() : undefined}
        onPaste={form.blockCopyPaste ? (e) => e.preventDefault() : undefined}
        onCut={form.blockCopyPaste ? (e) => e.preventDefault() : undefined}
        onContextMenu={form.blockCopyPaste ? (e) => e.preventDefault() : undefined}
      >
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
                        value={String(formData[field.id] ?? "")}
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
                        value={String(formData[field.id] ?? "")}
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
                        value={String(formData[field.id] ?? "")}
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
                        value={String(formData[field.id] ?? "")}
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
                        value={String(formData[field.id] ?? "")}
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
                            {String(formData[field.id])} / 5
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
                        value={String(formData[field.id] ?? "")}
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
                            ? (formData[field.id] as string[]).includes(opt)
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
                                {String(formData[field.id])}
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

                    {/* Audio Voice Recording */}
                    {field.type === "audio" && (
                      <AudioRecorderInput
                        slug={slug}
                        fieldId={field.id}
                        value={
                          formData[field.id] as
                            | string
                            | { url: string; name?: string }
                            | null
                            | undefined
                        }
                        onChange={(val) => handleInputChange(field.id, val)}
                      />
                    )}

                    {/* Handwritten Signature Pad */}
                    {field.type === "signature" && (
                      <SignaturePad
                        value={formData[field.id] as string | undefined}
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
        {form.workspace?.hideBranding ? (
          <p>{form.workspace.footerText || form.workspace.name || ""}</p>
        ) : (
          <p>
            {form.workspace?.footerText ? `${form.workspace.footerText} • ` : ""}
            Propulsé par{" "}
            <Link href="/" className="text-neon-lime font-semibold hover:underline">
              Blipzy
            </Link>{" "}
            • Formulaires sans code pour WhatsApp et le web
          </p>
        )}
      </footer>
    </div>
  );
}
