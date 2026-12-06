"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CaseCategory, CaseStatus, LegalCase } from "@prisma/client";
import {
  ArrowLeft,
  BookOpen,
  Eye,
  FileUp,
  PenLine,
  Plus,
  Save,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { createCaseAction, updateCaseAction } from "@/app/actions/cases";
import { TiptapEditor } from "@/components/admin/tiptap-editor";
import { ComparativeMatrix } from "@/components/cases/comparative-matrix";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { CATEGORY_ORDER, messages, type Locale } from "@/lib/i18n";
import { sanitizeHtml } from "@/lib/sanitize";
import { slugifyCaseTitle } from "@/lib/utils";

interface CaseEditorFormProps {
  locale: Locale;
  initialCase?: LegalCase | null;
}

interface DynamicListProps {
  label: string;
  placeholder: string;
  items: string[];
  onChange: (next: string[]) => void;
  addButtonText: string;
  accentColor?: "emerald" | "amber" | "navy" | "slate";
}

function DynamicStringList({
  label,
  placeholder,
  items,
  onChange,
  addButtonText,
  accentColor = "slate",
}: DynamicListProps) {
  const dotClass =
    accentColor === "emerald"
      ? "bg-[#10B981]"
      : accentColor === "amber"
      ? "bg-[#F59E0B]"
      : accentColor === "navy"
      ? "bg-[#1E3A8A]"
      : "bg-slate-400";

  const updateItem = (idx: number, value: string) => {
    const next = [...items];
    next[idx] = value;
    onChange(next);
  };

  const removeItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const addItem = () => {
    onChange([...items, ""]);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-700">
          {label}
        </label>
        <Button type="button" size="sm" variant="outline" onClick={addItem}>
          <Plus className="h-3.5 w-3.5" />
          {addButtonText}
        </Button>
      </div>

      <div className="space-y-2">
        {items.map((val, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClass}`} />
            <Input
              value={val}
              onChange={(e) => updateItem(idx, e.target.value)}
              placeholder={placeholder}
            />
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={() => removeItem(idx)}
              className="shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700"
              aria-label="Remove item"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-xs italic text-slate-400">
            Hozircha punkt qo&apos;shilmagan.
          </p>
        )}
      </div>
    </div>
  );
}

export function CaseEditorForm({ locale, initialCase }: CaseEditorFormProps) {
  const isEditing = Boolean(initialCase);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [previewMode, setPreviewMode] = useState(false);
  const [slugTouched, setSlugTouched] = useState(Boolean(initialCase));
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [title, setTitle] = useState(initialCase?.title ?? "");
  const [slug, setSlug] = useState(initialCase?.slug ?? "");
  const [citation, setCitation] = useState(initialCase?.citation ?? "");
  const [courtName, setCourtName] = useState(initialCase?.courtName ?? "");
  const [decisionYear, setDecisionYear] = useState<number>(
    initialCase?.decisionYear ?? new Date().getFullYear()
  );
  const [category, setCategory] = useState<CaseCategory>(
    initialCase?.category ?? "CIVIL"
  );
  const [summary, setSummary] = useState(initialCase?.summary ?? "");
  const [usAnalysis, setUsAnalysis] = useState(
    initialCase?.usAnalysis ??
      "<h3>Issue</h3><p></p><h3>Rule</h3><p></p><h3>Application &amp; Conclusion</h3><p></p>"
  );
  const [uzComparison, setUzComparison] = useState(
    initialCase?.uzComparison ?? "<p></p>"
  );
  const [similarities, setSimilarities] = useState<string[]>(
    initialCase?.similarities?.length ? initialCase.similarities : [""]
  );
  const [differences, setDifferences] = useState<string[]>(
    initialCase?.differences?.length ? initialCase.differences : [""]
  );
  const [uzLegalReferences, setUzLegalReferences] = useState<string[]>(
    initialCase?.uzLegalReferences?.length
      ? initialCase.uzLegalReferences
      : [""]
  );
  const [tags, setTags] = useState<string[]>(
    initialCase?.tags?.length ? initialCase.tags : [""]
  );
  const [attachments, setAttachments] = useState<string[]>(
    initialCase?.attachments ?? []
  );

  const t = messages[locale];

  const handleTitleChange = (nextTitle: string) => {
    setTitle(nextTitle);
    if (!slugTouched) {
      setSlug(slugifyCaseTitle(nextTitle, decisionYear));
    }
  };

  const handleYearChange = (nextYear: number) => {
    setDecisionYear(nextYear);
    if (!slugTouched && title) {
      setSlug(slugifyCaseTitle(title, nextYear));
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Upload failed");
      } else if (data.url) {
        setAttachments((prev) => [...prev, data.url]);
      }
    } catch {
      setError("File upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = (targetStatus: CaseStatus) => {
    setError(null);

    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      citation: citation.trim() || null,
      courtName: courtName.trim(),
      decisionYear: Number(decisionYear),
      category,
      summary: summary.trim(),
      usAnalysis,
      uzComparison,
      similarities: similarities.map((s) => s.trim()).filter(Boolean),
      differences: differences.map((s) => s.trim()).filter(Boolean),
      uzLegalReferences: uzLegalReferences
        .map((s) => s.trim())
        .filter(Boolean),
      tags: tags.map((s) => s.trim()).filter(Boolean),
      attachments: attachments.map((s) => s.trim()).filter(Boolean),
      status: targetStatus,
    };

    startTransition(async () => {
      const res = isEditing && initialCase
        ? await updateCaseAction(initialCase.id, payload)
        : await createCaseAction(payload);

      if (!res.ok) {
        setError(res.error ?? "Saqlashda xatolik yuz berdi.");
        return;
      }

      router.push("/admin");
      router.refresh();
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8">
      <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
        {/* Top Action Bar */}
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-[#0F172A]">
                {isEditing ? t.admin.editCase : t.admin.newCase}
              </h1>
              {initialCase && (
                <p className="font-mono text-xs text-slate-500">
                  /{initialCase.slug}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setPreviewMode((prev) => !prev)}
            >
              {previewMode ? (
                <>
                  <PenLine className="h-4 w-4" />
                  {t.admin.editorMode}
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  {t.admin.livePreview}
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="secondary"
              disabled={isPending}
              onClick={() => handleSubmit("DRAFT")}
            >
              <Save className="h-4 w-4" />
              {t.admin.saveDraft}
            </Button>

            <Button
              type="button"
              variant="navy"
              disabled={isPending}
              onClick={() => handleSubmit("PUBLISHED")}
            >
              <Send className="h-4 w-4" />
              {t.admin.publishNow}
            </Button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {previewMode ? (
          /* Live Preview Surface */
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-10 space-y-8">
            <div className="border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="navy">
                  {t.categories[category].label}
                </Badge>
                {citation && (
                  <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-600">
                    {citation}
                  </span>
                )}
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold text-[#0F172A]">
                {title || "Untitled Case"}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                {courtName || "Court"} &middot; {decisionYear}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                {t.casePage.factsTitle}
              </h3>
              <p className="font-serif text-base leading-relaxed text-slate-800">
                {summary || "..."}
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-lg font-bold text-[#0F172A]">
                {t.casePage.usAnalysisTitle}
              </h3>
              <div
                className="legal-prose"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(usAnalysis) }}
              />
            </div>

            <ComparativeMatrix
              similarities={similarities.filter(Boolean)}
              differences={differences.filter(Boolean)}
              locale={locale}
            />

            <div>
              <h3 className="mb-3 text-lg font-bold text-[#0F172A]">
                {t.casePage.uzComparisonTitle}
              </h3>
              <div
                className="legal-prose"
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(uzComparison),
                }}
              />
            </div>

            {uzLegalReferences.filter(Boolean).length > 0 && (
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <BookOpen className="h-4 w-4 text-[#1E3A8A]" />
                  {t.casePage.uzReferencesTitle}
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-800">
                  {uzLegalReferences.filter(Boolean).map((refItem, idx) => (
                    <li key={idx}>&bull; {refItem}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          /* Editor Form */
          <div className="space-y-6">
            {/* Core Metadata */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs space-y-5">
              <h2 className="text-base font-bold text-[#0F172A]">
                1. Asosiy ma&apos;lumotlar (Case Metadata)
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Keys sarlavhasi (Title) *
                  </label>
                  <Input
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Masalan: Palsgraf v. Long Island Railroad Co."
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700">
                      URL Slug *
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setSlugTouched(false);
                        setSlug(slugifyCaseTitle(title, decisionYear));
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E3A8A] hover:underline cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3" />
                      Auto-slug
                    </button>
                  </div>
                  <Input
                    value={slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setSlug(e.target.value);
                    }}
                    placeholder="palsgraf-v-long-island-railroad-co-1928"
                    className="font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    AQSH sud iqtibosi (Citation)
                  </label>
                  <Input
                    value={citation}
                    onChange={(e) => setCitation(e.target.value)}
                    placeholder="248 N.Y. 339, 162 N.E. 99 (1928)"
                    className="font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Sud nomi (Court Name) *
                  </label>
                  <Input
                    value={courtName}
                    onChange={(e) => setCourtName(e.target.value)}
                    placeholder="US Supreme Court"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Qaror yili *
                    </label>
                    <Input
                      type="number"
                      value={decisionYear}
                      onChange={(e) =>
                        handleYearChange(Number(e.target.value) || 2024)
                      }
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Kategoriya *
                    </label>
                    <Select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as CaseCategory)
                      }
                    >
                      {CATEGORY_ORDER.map((cat) => (
                        <option key={cat} value={cat}>
                          {t.categories[cat].label}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Qisqacha mazmuni / Faktlar (Summary) *
                  </label>
                  <Textarea
                    rows={4}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Keysning qisqacha faktik holatlarini bayon qiling..."
                  />
                </div>
              </div>
            </div>

            {/* Rich Text Analysis */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs space-y-6">
              <div>
                <h2 className="mb-2 text-base font-bold text-[#0F172A]">
                  2. AQSH huquqi bo&apos;yicha tahlil (IRAC) *
                </h2>
                <TiptapEditor
                  value={usAnalysis}
                  onChange={setUsAnalysis}
                  placeholder="Issue, Rule, Application, Conclusion..."
                />
              </div>

              <div>
                <h2 className="mb-2 text-base font-bold text-[#0F172A]">
                  3. O&apos;zbekiston qonunchiligi bilan qiyosiy tahlil *
                </h2>
                <TiptapEditor
                  value={uzComparison}
                  onChange={setUzComparison}
                  placeholder="O'zR Konstitutsiyasi va kodekslari bilan tahlil..."
                />
              </div>
            </div>

            {/* Similarities & Differences Dynamic Lists */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-white p-6 shadow-2xs">
                <DynamicStringList
                  label={t.casePage.similaritiesTitle}
                  placeholder="O'xshash huquqiy jihat..."
                  items={similarities}
                  onChange={setSimilarities}
                  addButtonText={t.admin.addPoint}
                  accentColor="emerald"
                />
              </div>

              <div className="rounded-xl border border-amber-200 bg-white p-6 shadow-2xs">
                <DynamicStringList
                  label={t.casePage.differencesTitle}
                  placeholder="Huquqiy yoki protsessual farq..."
                  items={differences}
                  onChange={setDifferences}
                  addButtonText={t.admin.addPoint}
                  accentColor="amber"
                />
              </div>
            </div>

            {/* References, Tags & Optional Media */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs space-y-6">
              <DynamicStringList
                label={t.casePage.uzReferencesTitle}
                placeholder="Masalan: O'zR FK 985-modda"
                items={uzLegalReferences}
                onChange={setUzLegalReferences}
                addButtonText={t.admin.addPoint}
                accentColor="navy"
              />

              <DynamicStringList
                label={t.casePage.tagsTitle}
                placeholder="Masalan: Delikt, Precedent, Shartnoma"
                items={tags}
                onChange={setTags}
                addButtonText={t.admin.addPoint}
                accentColor="slate"
              />

              <div className="space-y-3 border-t border-slate-100 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    {t.casePage.attachmentsTitle} (Ixtiyoriy URL yoki fayl)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
                    <FileUp className="h-3.5 w-3.5" />
                    {uploading ? "Yuklanmoqda..." : "Fayl yuklash"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml,application/pdf"
                      className="hidden"
                      onChange={handleFileUpload}
                      disabled={uploading}
                    />
                  </label>
                </div>

                <DynamicStringList
                  label=""
                  placeholder="https://... yoki /uploads/..."
                  items={attachments}
                  onChange={setAttachments}
                  addButtonText="+ URL qo'shish"
                  accentColor="slate"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
