import Link from "next/link";
import { ArrowRight, BookMarked, Info, Search } from "lucide-react";
import { CaseCard } from "@/components/cases/case-card";
import { CATEGORY_STYLE } from "@/components/cases/category-meta";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCategoryCounts, getPublishedCases } from "@/lib/cases-service";
import { CATEGORY_ORDER, messages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const locale = await getServerLocale();
  const t = messages[locale];

  const [catalogResult, categoryStats] = await Promise.all([
    getPublishedCases({ page: 1, pageSize: 6 }),
    getCategoryCounts(),
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#F8FAFC] via-white to-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#1E3A8A]">
              <BookMarked className="h-3.5 w-3.5" />
              {t.home.badge}
            </span>

            <h1 className="mt-5 font-serif text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-5xl">
              {t.home.heroTitle}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.home.heroSubtitle}
            </p>

            {/* Global Search Form */}
            <form
              action="/cases"
              method="GET"
              className="mt-8 flex flex-col gap-2.5 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  type="search"
                  name="q"
                  placeholder={t.home.searchPlaceholder}
                  className="h-12 pl-10 text-sm shadow-2xs"
                />
              </div>
              <Button type="submit" variant="navy" size="lg" className="h-12 px-7">
                {t.home.searchButton}
              </Button>
            </form>

            {/* Quick Tag Shortcuts */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
              {["Palsgraf", "Miranda", "O'zR FK 985-modda", "Chevron"].map(
                (sampleQuery) => (
                  <Link
                    key={sampleQuery}
                    href={`/cases?q=${encodeURIComponent(sampleQuery)}`}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-600 transition-colors hover:border-[#1E3A8A]/40 hover:text-[#1E3A8A]"
                  >
                    {sampleQuery}
                  </Link>
                )
              )}
            </div>
          </div>

          {catalogResult.usingSampleData && (
            <div className="mx-auto mt-8 flex max-w-3xl items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs font-medium text-[#1E3A8A]">
              <Info className="h-4 w-4 shrink-0" />
              <span>{t.home.demoBanner}</span>
            </div>
          )}
        </div>
      </section>

      {/* 4 Category Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
              {t.home.categoriesTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {t.home.categoriesSubtitle}
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_ORDER.map((category) => {
            const catText = t.categories[category];
            const style = CATEGORY_STYLE[category];
            const count = categoryStats.counts[category] ?? 0;

            return (
              <Link
                key={category}
                href={`/cases?category=${category}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-[#1E3A8A]/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.iconBgClass} ${style.iconTextClass}`}
                  >
                    <style.Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    {count} {t.home.casesCount}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#0F172A] group-hover:text-[#1E3A8A]">
                  {catText.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {catText.description}
                </p>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A]">
                  <span>{t.home.viewAll}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest Cases Feed */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                {t.home.latestTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {t.home.latestSubtitle}
              </p>
            </div>
            <Link
              href="/cases"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:underline"
            >
              {t.home.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {catalogResult.cases.map((item) => (
              <CaseCard key={item.id} legalCase={item} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
