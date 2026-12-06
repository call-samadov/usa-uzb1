import Link from "next/link";
import type { LegalCase } from "@prisma/client";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { CATEGORY_STYLE } from "@/components/cases/category-meta";
import { Badge } from "@/components/ui/badge";
import { messages, type Locale } from "@/lib/i18n";
import { estimateReadingTimeMinutes } from "@/lib/sanitize";

interface CaseCardProps {
  legalCase: LegalCase;
  locale: Locale;
}

export function CaseCard({ legalCase, locale }: CaseCardProps) {
  const t = messages[locale];
  const style = CATEGORY_STYLE[legalCase.category];
  const readTime = estimateReadingTimeMinutes(
    legalCase.summary,
    legalCase.usAnalysis,
    legalCase.uzComparison
  );

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-[#1E3A8A]/40 hover:shadow-md">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${style.badgeClass}`}
          >
            <style.Icon className="h-3.5 w-3.5" />
            {t.categories[legalCase.category].label}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Calendar className="h-3.5 w-3.5" />
            {legalCase.decisionYear}
          </span>
        </div>

        <Link href={`/cases/${legalCase.slug}`} className="block">
          <h3 className="font-serif text-xl font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#1E3A8A]">
            {legalCase.title}
          </h3>
        </Link>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span className="font-medium text-slate-700">
            {legalCase.courtName}
          </span>
          {legalCase.citation && (
            <>
              <span>&middot;</span>
              <span className="font-mono text-[11px] text-slate-500">
                {legalCase.citation}
              </span>
            </>
          )}
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {legalCase.summary}
        </p>

        {legalCase.uzLegalReferences.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {legalCase.uzLegalReferences.slice(0, 2).map((refItem) => (
              <Badge key={refItem} variant="navy" className="max-w-full truncate">
                <BookOpen className="h-3 w-3 shrink-0" />
                <span className="truncate">{refItem}</span>
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="h-3.5 w-3.5" />
          {readTime} {t.casePage.readingTime}
        </span>

        <Link
          href={`/cases/${legalCase.slug}`}
          className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] transition-transform group-hover:translate-x-0.5"
        >
          {t.home.readCase}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
