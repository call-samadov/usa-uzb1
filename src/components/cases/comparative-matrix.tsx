"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Columns2, Layers } from "lucide-react";
import { messages, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ComparativeMatrixProps {
  similarities: string[];
  differences: string[];
  locale: Locale;
}

export function ComparativeMatrix({
  similarities,
  differences,
  locale,
}: ComparativeMatrixProps) {
  const [viewMode, setViewMode] = useState<"split" | "tabs">("split");
  const [activeTab, setActiveTab] = useState<"similarities" | "differences">(
    "similarities"
  );
  const t = messages[locale].casePage;

  return (
    <section className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-7">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
            {t.comparativeTitle}
          </h2>
        </div>

        <div className="inline-flex self-start rounded-lg border border-slate-200 bg-white p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => setViewMode("split")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors cursor-pointer",
              viewMode === "split"
                ? "bg-[#0F172A] text-white"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <Columns2 className="h-3.5 w-3.5" />
            {t.splitView}
          </button>
          <button
            type="button"
            onClick={() => setViewMode("tabs")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors cursor-pointer",
              viewMode === "tabs"
                ? "bg-[#0F172A] text-white"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <Layers className="h-3.5 w-3.5" />
            {t.tabView}
          </button>
        </div>
      </div>

      {viewMode === "tabs" && (
        <div className="mb-4 flex gap-2 border-b border-slate-200 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("similarities")}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer",
              activeTab === "similarities"
                ? "bg-emerald-600 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50"
            )}
          >
            <CheckCircle2 className="h-4 w-4" />
            {t.similaritiesTitle} ({similarities.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("differences")}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer",
              activeTab === "differences"
                ? "bg-amber-500 text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-amber-50"
            )}
          >
            <AlertTriangle className="h-4 w-4" />
            {t.differencesTitle} ({differences.length})
          </button>
        </div>
      )}

      <div
        className={cn(
          "grid gap-5",
          viewMode === "split" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
        )}
      >
        {(viewMode === "split" || activeTab === "similarities") && (
          <div className="rounded-xl border border-emerald-200 bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-start gap-3 border-b border-emerald-100 pb-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/15 text-[#10B981]">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-bold text-emerald-950">
                  {t.similaritiesTitle}
                </h3>
                <p className="text-xs text-emerald-700">
                  {t.similaritiesSubtitle}
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              {similarities.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {(viewMode === "split" || activeTab === "differences") && (
          <div className="rounded-xl border border-amber-200 bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-start gap-3 border-b border-amber-100 pb-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#F59E0B]">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-bold text-amber-950">
                  {t.differencesTitle}
                </h3>
                <p className="text-xs text-amber-700">
                  {t.differencesSubtitle}
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              {differences.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F59E0B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
