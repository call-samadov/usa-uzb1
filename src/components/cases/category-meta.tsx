import type { CaseCategory } from "@prisma/client";
import { Briefcase, Gavel, Landmark, Scale } from "lucide-react";

export const CATEGORY_STYLE: Record<
  CaseCategory,
  {
    badgeClass: string;
    iconBgClass: string;
    iconTextClass: string;
    Icon: typeof Scale;
  }
> = {
  ECONOMIC: {
    badgeClass: "border-blue-200 bg-blue-50 text-[#1E3A8A]",
    iconBgClass: "bg-blue-50",
    iconTextClass: "text-[#1E3A8A]",
    Icon: Briefcase,
  },
  CIVIL: {
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
    iconBgClass: "bg-emerald-50",
    iconTextClass: "text-emerald-700",
    Icon: Scale,
  },
  CRIMINAL: {
    badgeClass: "border-rose-200 bg-rose-50 text-rose-800",
    iconBgClass: "bg-rose-50",
    iconTextClass: "text-rose-700",
    Icon: Gavel,
  },
  ADMINISTRATIVE: {
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    iconBgClass: "bg-amber-50",
    iconTextClass: "text-amber-700",
    Icon: Landmark,
  },
};
