import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Clock,
  Eye,
  FileText,
  Landmark,
  Scale,
  Tag,
} from "lucide-react";
import { CATEGORY_STYLE } from "@/components/cases/category-meta";
import { ComparativeMatrix } from "@/components/cases/comparative-matrix";
import { Badge } from "@/components/ui/badge";
import { getPublishedCaseBySlug } from "@/lib/cases-service";
import { messages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale-server";
import { estimateReadingTimeMinutes, sanitizeHtml } from "@/lib/sanitize";

export const dynamic = "force-dynamic";

interface CaseDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CaseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [{ legalCase }, locale] = await Promise.all([
    getPublishedCaseBySlug(slug, false),
    getServerLocale(),
  ]);

  if (!legalCase) {
    return {
      title: "Case Not Found",
    };
  }

  const catLabel = messages[locale].categories[legalCase.category].label;
  const description = legalCase.summary.slice(0, 160);

  return {
    title: `${legalCase.title} (${legalCase.decisionYear})`,
    description,
    openGraph: {
      title: `${legalCase.title} — ${catLabel}`,
      description,
      type: "article",
    },
  };
}

export default async function CaseDetailPage({ params }: CaseDetailPageProps) {
  const { slug } = await params;
  const [locale, { legalCase }] = await Promise.all([
    getServerLocale(),
    getPublishedCaseBySlug(slug, true),
  ]);

  if (!legalCase) {
    notFound();
  }

  const t = messages[locale];
  const style = CATEGORY_STYLE[legalCase.category];
  const readTime = estimateReadingTimeMinutes(
    legalCase.summary,
    legalCase.usAnalysis,
    legalCase.uzComparison
  );

  const safeUsHtml = sanitizeHtml(legalCase.usAnalysis);
  const safeUzHtml = sanitizeHtml(legalCase.uzComparison);

  return (
    <article className="min-h-screen bg-white pb-16">
      {/* Academic Case Header */}
      <header className="border-b border-slate-200 bg-[#F8FAFC] py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/cases"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#1E3A8A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.casePage.backToCatalog}
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${style.badgeClass}`}
            >
              <style.Icon className="h-3.5 w-3.5" />
              {t.categories[legalCase.category].label}
            </span>

            {legalCase.citation && (
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700">
                {legalCase.citation}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            {legalCase.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
              <Landmark className="h-4 w-4 text-[#1E3A8A]" />
              {legalCase.courtName}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-slate-400" />
              {legalCase.decisionYear}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-slate-400" />
              {readTime} {t.casePage.readingTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-slate-400" />
              {legalCase.views} {t.casePage.views}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl space-y-10 px-4 pt-10 sm:px-6 lg:px-8">
        {/* Facts Summary */}
        <section className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1E3A8A]">
            <FileText className="h-4 w-4" />
            {t.casePage.factsTitle}
          </h2>
          <p className="font-serif text-base leading-relaxed text-slate-800 sm:text-lg">
            {legalCase.summary}
          </p>
        </section>

        {/* US Analysis (IRAC) */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3 text-xl font-bold text-[#0F172A] sm:text-2xl">
            <Scale className="h-5 w-5 text-[#1E3A8A]" />
            {t.casePage.usAnalysisTitle}
          </h2>
          <div
            className="legal-prose"
            dangerouslySetInnerHTML={{ __html: safeUsHtml }}
          />
        </section>

        {/* Comparative Matrix: Similarities & Differences */}
        <ComparativeMatrix
          similarities={legalCase.similarities}
          differences={legalCase.differences}
          locale={locale}
        />

        {/* Uzbekistan Comparative Analysis */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3 text-xl font-bold text-[#0F172A] sm:text-2xl">
            <BookOpen className="h-5 w-5 text-[#1E3A8A]" />
            {t.casePage.uzComparisonTitle}
          </h2>
          <div
            className="legal-prose"
            dangerouslySetInnerHTML={{ __html: safeUzHtml }}
          />
        </section>

        {/* Normative References */}
        {legalCase.uzLegalReferences.length > 0 && (
          <section className="rounded-xl border border-blue-200 bg-blue-50/50 p-6">
            <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-[#0F172A]">
              <BookOpen className="h-4 w-4 text-[#1E3A8A]" />
              {t.casePage.uzReferencesTitle}
            </h2>
            <ul className="space-y-2">
              {legalCase.uzLegalReferences.map((refItem) => (
                <li
                  key={refItem}
                  className="flex items-start gap-2 text-sm font-medium text-slate-800"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E3A8A]" />
                  <span>{refItem}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Attachments */}
        {legalCase.attachments && legalCase.attachments.length > 0 && (
          <section className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="mb-3 text-base font-bold text-[#0F172A]">
              {t.casePage.attachmentsTitle}
            </h2>
            <ul className="space-y-2 text-sm">
              {legalCase.attachments.map((url) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1E3A8A] underline underline-offset-4 hover:text-[#0F172A]"
                  >
                    {url}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Tags */}
        {legalCase.tags.length > 0 && (
          <section className="border-t border-slate-200 pt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                <Tag className="h-3.5 w-3.5" />
                {t.casePage.tagsTitle}:
              </span>
              {legalCase.tags.map((tg) => (
                <Link
                  key={tg}
                  href={`/cases?tag=${encodeURIComponent(tg)}`}
                >
                  <Badge
                    variant="slate"
                    className="hover:border-[#1E3A8A]/40 hover:text-[#1E3A8A]"
                  >
                    #{tg}
                  </Badge>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
