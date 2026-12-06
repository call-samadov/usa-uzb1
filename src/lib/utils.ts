import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generates an SEO-friendly slug from a legal case title and optional year.
 */
export function slugifyCaseTitle(title: string, year?: number | string): string {
  const base = title
    .toLowerCase()
    .replace(/['’"`]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

  if (!base) return "";
  const yearSuffix = year ? String(year).trim() : "";
  if (yearSuffix && !base.endsWith(`-${yearSuffix}`)) {
    return `${base}-${yearSuffix}`;
  }
  return base;
}
