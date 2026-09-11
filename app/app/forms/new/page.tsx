"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Plus,
  Trash2,
  FileSpreadsheet,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useDashboard } from "@/lib/DashboardContext";
import { FormField } from "@/lib/mockData";

export default function NewFormPage() {
  const router = useRouter();
  const { addForm } = useDashboard();

  const [title, setTitle] = useState("");
  const [fields, setFields] = useState<FormField[]>([
    { id: "1", label: "Nom complet", type: "text", required: true, placeholder: "Jean Dupont" },
    { id: "2", label: "Email professionnel", type: "email", required: true, placeholder: "jean@entreprise.com" },
    { id: "3", label: "Votre message", type: "textarea", required: false, placeholder: "Expliquez votre besoin..." },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addField = () => {
    const newField: FormField = {
      id: Date.now().toString(),
      label: `Champ ${fields.length + 1}`,
      type: "text",
      required: false,
      placeholder: "Votre réponse...",
    };
    setFields([...fields, newField]);
  };

  const removeField = (id: string) => {
    if (fields.length <= 1) return;
    setFields(fields.filter((f) => f.id !== id));
  };

  const updateField = (id: string, key: keyof FormField, value: any) => {
    setFields(
      fields.map((f) => (f.id === id ? { ...f, [key]: value } : f))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addForm({
        title: title.trim(),
        fieldsCount: fields.length,
        status: "published",
        fields,
      });
      setIsSubmitting(false);
      router.push("/app/forms");
    }, 400);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Link
        href="/app/forms"
        className="inline-flex items-center gap-2 text-xs font-medium text-[#98A2B3] hover:text-[#F5F7F2] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Retour aux formulaires
      </Link>

      <div>
        <h1 className="text-2xl font-heading font-bold text-[#F5F7F2]">
          Créateur de formulaire interactif
        </h1>
        <p className="text-xs sm:text-sm text-[#98A2B3] mt-1">
          Ajoutez des champs personnalisés et visualisez le rendu instantanément.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 7 Cols: Builder Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-3xl bg-[#0D1321] border border-[#202938] space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#F5F7F2] mb-1.5">
                Titre du formulaire <span className="text-neon-lime">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="ex: Enquête Feedback Utilisateurs"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111827] border border-[#202938] text-xs text-[#F5F7F2] placeholder-[#667085] focus:outline-none focus:border-neon-lime"
              />
            </div>

            <div className="pt-3 border-t border-[#18202E]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#F5F7F2]">
                  Champs du formulaire ({fields.length})
                </span>
                <button
                  type="button"
                  onClick={addField}
                  className="flex items-center gap-1 text-xs text-neon-lime hover:underline"
                >
                  <Plus className="w-3 h-3" /> Ajouter un champ
                </button>
              </div>

              <div className="space-y-3">
                {fields.map((field, idx) => (
                  <div
                    key={field.id}
                    className="p-3.5 rounded-2xl bg-[#111827] border border-[#202938] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-[#667085]">
                        #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeField(field.id)}
                        className="text-[#667085] hover:text-[#EF4444] transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-[#98A2B3] mb-1">
                          Label
                        </label>
                        <input
                          type="text"
                          value={field.label}
                          onChange={(e) => updateField(field.id, "label", e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-[#0D1321] border border-[#202938] text-xs text-[#F5F7F2] focus:outline-none focus:border-neon-lime"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-[#98A2B3] mb-1">
                          Type
                        </label>
                        <select
                          value={field.type}
                          onChange={(e) => updateField(field.id, "type", e.target.value)}
                          className="w-full px-2 py-1.5 rounded-lg bg-[#0D1321] border border-[#202938] text-xs text-[#F5F7F2] focus:outline-none focus:border-neon-lime"
                        >
                          <option value="text">Texte court</option>
                          <option value="email">Email</option>
                          <option value="number">Nombre</option>
                          <option value="textarea">Texte long</option>
                        </select>
                      </div>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={field.required}
                        onChange={(e) => updateField(field.id, "required", e.target.checked)}
                        className="rounded border-[#202938] bg-[#0D1321] text-neon-lime focus:ring-0"
                      />
                      <span className="text-[11px] text-[#98A2B3]">
                        Champ obligatoire
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link
              href="/app/forms"
              className="px-4 py-2.5 rounded-xl border border-[#202938] text-xs font-medium text-[#98A2B3] hover:text-[#F5F7F2] hover:bg-[#111827] transition-colors"
            >
              Annuler
            </Link>
            <button
              type="submit"
              disabled={isSubmitting || !title.trim()}
              className="px-5 py-2.5 rounded-xl bg-neon-lime text-obsidian text-xs font-heading font-semibold hover:bg-lime-hover transition-colors disabled:opacity-50 shadow-[0_0_20px_rgba(199,255,0,0.2)]"
            >
              {isSubmitting ? "Publication..." : "Publier le formulaire"}
            </button>
          </div>
        </form>

        {/* Right 5 Cols: Live Form Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-3xl bg-[#0D1321] border border-[#202938]">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#667085] mb-3 font-mono">
              Aperçu public
            </p>

            <div className="p-5 rounded-2xl bg-[#111827] border border-[#202938] space-y-4">
              <h4 className="font-heading font-bold text-base text-[#F5F7F2]">
                {title.trim() || "Titre de votre formulaire"}
              </h4>

              <div className="space-y-3">
                {fields.map((f) => (
                  <div key={f.id}>
                    <label className="block text-xs font-medium text-[#F5F7F2] mb-1">
                      {f.label}{" "}
                      {f.required && <span className="text-neon-lime">*</span>}
                    </label>
                    {f.type === "textarea" ? (
                      <textarea
                        disabled
                        rows={2}
                        placeholder={f.placeholder || "Zone de texte..."}
                        className="w-full px-3 py-2 rounded-xl bg-[#0D1321] border border-[#202938] text-xs text-[#98A2B3] placeholder-[#667085] resize-none"
                      />
                    ) : (
                      <input
                        type={f.type}
                        disabled
                        placeholder={f.placeholder || "Votre saisie..."}
                        className="w-full px-3 py-2 rounded-xl bg-[#0D1321] border border-[#202938] text-xs text-[#98A2B3] placeholder-[#667085]"
                      />
                    )}
                  </div>
                ))}
              </div>

              <button
                type="button"
                disabled
                className="w-full py-2 rounded-xl bg-neon-lime/30 text-obsidian text-xs font-semibold"
              >
                Envoyer ma réponse
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
