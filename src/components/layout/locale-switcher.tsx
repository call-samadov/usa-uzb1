"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { setLocaleAction } from "@/app/actions/locale";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSelect = (next: Locale) => {
    if (next === locale) return;
    startTransition(async () => {
      await setLocaleAction(next);
      router.refresh();
    });
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold",
        isPending && "opacity-70"
      )}
      aria-label="Language switcher"
    >
      <span className="px-1.5 text-slate-400 hidden sm:inline-flex items-center">
        <Languages className="h-3.5 w-3.5" />
      </span>
      <button
        type="button"
        onClick={() => handleSelect("uz")}
        disabled={isPending}
        className={cn(
          "rounded-md px-2 py-1 transition-colors cursor-pointer",
          locale === "uz"
            ? "bg-[#0F172A] text-white shadow-2xs"
            : "text-slate-600 hover:text-slate-900"
        )}
      >
        O&apos;Z
      </button>
      <button
        type="button"
        onClick={() => handleSelect("en")}
        disabled={isPending}
        className={cn(
          "rounded-md px-2 py-1 transition-colors cursor-pointer",
          locale === "en"
            ? "bg-[#0F172A] text-white shadow-2xs"
            : "text-slate-600 hover:text-slate-900"
        )}
      >
        EN
      </button>
    </div>
  );
}
