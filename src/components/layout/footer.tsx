import Link from "next/link";
import { Scale } from "lucide-react";
import { CATEGORY_ORDER, messages, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const t = messages[locale];

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                <Scale className="h-4 w-4" />
              </span>
              <span className="font-bold text-[#0F172A]">{t.siteName}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.home.categoriesTitle}
            </h4>
            <ul className="space-y-2 text-sm">
              {CATEGORY_ORDER.map((category) => (
                <li key={category}>
                  <Link
                    href={`/cases?category=${category}`}
                    className="text-slate-600 transition-colors hover:text-[#1E3A8A]"
                  >
                    {t.categories[category].label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.nav.methodology}
            </h4>
            <p className="text-xs leading-relaxed text-slate-500">
              {t.footer.disclaimer}
            </p>
            <div className="flex gap-4 pt-1 text-xs font-medium text-[#1E3A8A]">
              <Link href="/cases" className="hover:underline">
                {t.nav.catalog}
              </Link>
              <Link href="/methodology" className="hover:underline">
                {t.nav.methodology}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            &copy; {new Date().getFullYear()} {t.footer.rights}
          </span>
          <span>IRAC &amp; Comparative Legal Research</span>
        </div>
      </div>
    </footer>
  );
}
