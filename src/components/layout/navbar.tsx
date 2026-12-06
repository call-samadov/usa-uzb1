"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Scale, ShieldCheck, X } from "lucide-react";
import { messages, type Locale } from "@/lib/i18n";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { cn } from "@/lib/utils";

interface NavbarProps {
  locale: Locale;
  isAdminAuthenticated?: boolean;
}

export function Navbar({ locale, isAdminAuthenticated }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const t = messages[locale];

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/cases", label: t.nav.catalog },
    { href: "/methodology", label: t.nav.methodology },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-900 hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] text-white shadow-2xs">
            <Scale className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[#0F172A] sm:text-base">
              {t.siteName}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              {t.siteTagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-slate-100 text-[#1E3A8A]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <LocaleSwitcher locale={locale} />

          <Link
            href={isAdminAuthenticated ? "/admin" : "/admin/login"}
            className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1E3A8A]/40 hover:text-[#1E3A8A] sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.nav.admin}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col space-y-1">
            {links.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium",
                    active
                      ? "bg-slate-100 text-[#1E3A8A]"
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={isAdminAuthenticated ? "/admin" : "/admin/login"}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <ShieldCheck className="h-4 w-4 text-[#1E3A8A]" />
              {t.nav.admin}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
