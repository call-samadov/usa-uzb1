import Link from "next/link";
import type { Metadata } from "next";
import type { CaseCategory } from "@prisma/client";
import { Filter, Info, RotateCcw, Search } from "lucide-react";
import { CaseCard } from "@/components/cases/case-card";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { getPublishedCases } from "@/lib/cases-service";
import { CATEGORY_ORDER, messages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const t = messages[locale];
  return {
    title: t.catalog.title,
    description: t.catalog.subtitle,
  };
}

interface CatalogPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    year?: string;
    court?: string;
    tag?: string;
    page?: string;
  }>;
}

export default async function CasesCatalogPage({
  searchParams,
}: CatalogPageProps) {
  const params = await searchParams;
  const locale = await getServerLocale();
  const t = messages[locale];

  const validCategory = CATEGORY_ORDER.includes(params.category as CaseCategory)
    ? (params.category as CaseCategory)
    : undefined;

  const parsedYear = params.year ? Number(params.year) : undefined;
  const validYear =
    parsedYear && Number.isInteger(parsedYear) ? parsedYear : undefined;

  const parsedPage = params.page ? Number(params.page) : 1;
  const page = parsedPage > 0 && Number.isInteger(parsedPage) ? parsedPage : 1;

  const result = await getPublishedCases({
    q: params.q,
    category: validCategory,
    year: validYear,
    court: params.court || undefined,
    tag: params.tag || undefined,
    page,
    pageSize: 9,
  });

  const buildPageHref = (targetPage: number) => {
    const sp = new URLSearchParams();
    if (params.q) sp.set("q", params.q);
    if (validCategory) sp.set("category", validCategory);
    if (validYear) sp.set("year", String(validYear));
    if (params.court) sp.set("court", params.court);
    if (params.tag) sp.set("tag", params.tag);
    sp.set("page", String(targetPage));
    return `/cases?${sp.toString()}`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {t.catalog.title}
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {t.catalog.subtitle}
          </p>
        </div>

        {result.usingSampleData && (
          <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs font-medium text-[#1E3A8A]">
            <Info className="h-4 w-4 shrink-0" />
            <span>{t.home.demoBanner}</span>
          </div>
        )}

        {/* Filter Bar */}
        <form
          action="/cases"
          method="GET"
          className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                {t.catalog.searchLabel}
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  type="search"
                  name="q"
                  defaultValue={params.q ?? ""}
                  placeholder={t.catalog.searchPlaceholder}
                  className="pl-9"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                {t.catalog.categoryLabel}
              </label>
              <Select name="category" defaultValue={validCategory ?? ""}>
                <option value="">{t.catalog.allCategories}</option>
                {CATEGORY_ORDER.map((cat) => (
                  <option key={cat} value={cat}>
                    {t.categories[cat].label}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                {t.catalog.yearLabel}
              </label>
              <Select
                name="year"
                defaultValue={validYear ? String(validYear) : ""}
              >
                <option value="">{t.catalog.allYears}</option>
                {result.availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                {t.catalog.courtLabel}
              </label>
              <Select name="court" defaultValue={params.court ?? ""}>
                <option value="">{t.catalog.allCourts}</option>
                {result.availableCourts.map((court) => (
                  <option key={court} value={court}>
                    {court}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 sm:w-72">
              <Select name="tag" defaultValue={params.tag ?? ""}>
                <option value="">{t.catalog.allTags}</option>
                {result.availableTags.map((tg) => (
                  <option key={tg} value={tg}>
                    #{tg}
                  </option>
                ))}
              </Select>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href="/cases"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.catalog.resetFilters}
              </Link>
              <Button type="submit" variant="navy">
                <Filter className="h-4 w-4" />
                {t.catalog.applyFilters}
              </Button>
            </div>
          </div>
        </form>

        {/* Results Count */}
        <div className="mb-5 flex items-center justify-between text-sm text-slate-600">
          <span className="font-medium">
            {result.total} {t.catalog.resultsFound}
          </span>
          {result.totalPages > 1 && (
            <span>
              {t.catalog.pageOf}: {result.page} / {result.totalPages}
            </span>
          )}
        </div>

        {/* Grid or Empty State */}
        {result.cases.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h3 className="text-lg font-semibold text-[#0F172A]">
              {t.catalog.noResultsTitle}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              {t.catalog.noResultsDesc}
            </p>
            <Link
              href="/cases"
              className="mt-4 inline-flex h-9 items-center rounded-lg bg-[#0F172A] px-4 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
            >
              {t.catalog.resetFilters}
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {result.cases.map((item) => (
              <CaseCard key={item.id} legalCase={item} locale={locale} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {result.totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {result.page > 1 && (
              <Link
                href={buildPageHref(result.page - 1)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t.catalog.previous}
              </Link>
            )}
            {Array.from({ length: result.totalPages }, (_, i) => i + 1).map(
              (p) => (
                <Link
                  key={p}
                  href={buildPageHref(p)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold ${
                    p === result.page
                      ? "bg-[#0F172A] text-white"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {p}
                </Link>
              )
            )}
            {result.page < result.totalPages && (
              <Link
                href={buildPageHref(result.page + 1)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t.catalog.next}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
