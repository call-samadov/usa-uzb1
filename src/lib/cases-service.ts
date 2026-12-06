import type { CaseCategory, CaseStatus, LegalCase, Prisma } from "@prisma/client";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { SAMPLE_CASES } from "@/lib/sample-cases";
import { sanitizeHtml } from "@/lib/sanitize";
import type { CaseInput } from "@/lib/validations/case";

export interface PublicCaseFilters {
  q?: string;
  category?: CaseCategory;
  year?: number;
  court?: string;
  tag?: string;
  page?: number;
  pageSize?: number;
}

export interface CatalogResult {
  cases: LegalCase[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  availableYears: number[];
  availableCourts: string[];
  availableTags: string[];
  usingSampleData: boolean;
}

function filterSampleCases(filters: PublicCaseFilters): CatalogResult {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.max(1, Math.min(24, filters.pageSize ?? 9));

  const published = SAMPLE_CASES.filter((c) => c.status === "PUBLISHED");

  const availableYears = Array.from(
    new Set(published.map((c) => c.decisionYear))
  ).sort((a, b) => b - a);
  const availableCourts = Array.from(
    new Set(published.map((c) => c.courtName))
  ).sort();
  const availableTags = Array.from(
    new Set(published.flatMap((c) => c.tags))
  ).sort();

  const q = filters.q?.trim().toLowerCase();
  const filtered = published
    .filter((c) => {
      if (filters.category && c.category !== filters.category) return false;
      if (filters.year && c.decisionYear !== filters.year) return false;
      if (filters.court && c.courtName !== filters.court) return false;
      if (filters.tag && !c.tags.includes(filters.tag)) return false;
      if (q) {
        const haystack = [
          c.title,
          c.citation ?? "",
          c.courtName,
          c.summary,
          ...c.uzLegalReferences,
          ...c.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;

  return {
    cases: filtered.slice(start, start + pageSize),
    total,
    page,
    pageSize,
    totalPages,
    availableYears,
    availableCourts,
    availableTags,
    usingSampleData: true,
  };
}

export async function getPublishedCases(
  filters: PublicCaseFilters = {}
): Promise<CatalogResult> {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.max(1, Math.min(24, filters.pageSize ?? 9));

  if (!isDatabaseConfigured()) {
    return filterSampleCases(filters);
  }

  try {
    const where: Prisma.LegalCaseWhereInput = {
      status: "PUBLISHED",
    };

    if (filters.category) where.category = filters.category;
    if (filters.year) where.decisionYear = filters.year;
    if (filters.court) where.courtName = filters.court;
    if (filters.tag) where.tags = { has: filters.tag };

    const q = filters.q?.trim();
    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { citation: { contains: q, mode: "insensitive" } },
        { courtName: { contains: q, mode: "insensitive" } },
        { summary: { contains: q, mode: "insensitive" } },
        { tags: { has: q } },
        { uzLegalReferences: { has: q } },
      ];
    }

    const [cases, total, metaRows] = await Promise.all([
      prisma.legalCase.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.legalCase.count({ where }),
      prisma.legalCase.findMany({
        where: { status: "PUBLISHED" },
        select: { decisionYear: true, courtName: true, tags: true },
      }),
    ]);

    const availableYears = Array.from(
      new Set(metaRows.map((r) => r.decisionYear))
    ).sort((a, b) => b - a);
    const availableCourts = Array.from(
      new Set(metaRows.map((r) => r.courtName))
    ).sort();
    const availableTags = Array.from(
      new Set(metaRows.flatMap((r) => r.tags))
    ).sort();

    return {
      cases,
      total,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
      availableYears,
      availableCourts,
      availableTags,
      usingSampleData: false,
    };
  } catch {
    return filterSampleCases(filters);
  }
}

export async function getCategoryCounts(): Promise<{
  counts: Record<CaseCategory, number>;
  usingSampleData: boolean;
}> {
  const counts: Record<CaseCategory, number> = {
    ECONOMIC: 0,
    CIVIL: 0,
    CRIMINAL: 0,
    ADMINISTRATIVE: 0,
  };

  if (!isDatabaseConfigured()) {
    for (const item of SAMPLE_CASES) {
      if (item.status === "PUBLISHED") {
        counts[item.category] += 1;
      }
    }
    return { counts, usingSampleData: true };
  }

  try {
    const grouped = await prisma.legalCase.groupBy({
      by: ["category"],
      where: { status: "PUBLISHED" },
      _count: { _all: true },
    });

    for (const row of grouped) {
      counts[row.category] = row._count._all;
    }

    return { counts, usingSampleData: false };
  } catch {
    for (const item of SAMPLE_CASES) {
      if (item.status === "PUBLISHED") {
        counts[item.category] += 1;
      }
    }
    return { counts, usingSampleData: true };
  }
}

export async function getPublishedCaseBySlug(
  slug: string,
  incrementViews = false
): Promise<{ legalCase: LegalCase | null; usingSampleData: boolean }> {
  if (!isDatabaseConfigured()) {
    const sample =
      SAMPLE_CASES.find((c) => c.slug === slug && c.status === "PUBLISHED") ??
      null;
    return { legalCase: sample, usingSampleData: true };
  }

  try {
    const found = await prisma.legalCase.findFirst({
      where: { slug, status: "PUBLISHED" },
    });

    if (!found) {
      return { legalCase: null, usingSampleData: false };
    }

    if (incrementViews) {
      await prisma.legalCase
        .update({
          where: { id: found.id },
          data: { views: { increment: 1 } },
        })
        .catch(() => null);
    }

    return { legalCase: found, usingSampleData: false };
  } catch {
    const sample =
      SAMPLE_CASES.find((c) => c.slug === slug && c.status === "PUBLISHED") ??
      null;
    return { legalCase: sample, usingSampleData: true };
  }
}

export async function getPublishedSlugs(): Promise<
  Array<{ slug: string; updatedAt: Date }>
> {
  if (!isDatabaseConfigured()) {
    return SAMPLE_CASES.filter((c) => c.status === "PUBLISHED").map((c) => ({
      slug: c.slug,
      updatedAt: c.updatedAt,
    }));
  }

  try {
    return await prisma.legalCase.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    });
  } catch {
    return SAMPLE_CASES.filter((c) => c.status === "PUBLISHED").map((c) => ({
      slug: c.slug,
      updatedAt: c.updatedAt,
    }));
  }
}

export async function checkDatabaseConnection(): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;

  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

export interface AdminDashboardData {
  dbConnected: boolean;
  stats: {
    total: number;
    published: number;
    drafts: number;
    totalViews: number;
  };
  topCases: LegalCase[];
  cases: LegalCase[];
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  if (!isDatabaseConfigured()) {
    return {
      dbConnected: false,
      stats: { total: 0, published: 0, drafts: 0, totalViews: 0 },
      topCases: [],
      cases: [],
    };
  }

  try {
    const [cases, topCases] = await Promise.all([
      prisma.legalCase.findMany({ orderBy: { updatedAt: "desc" } }),
      prisma.legalCase.findMany({
        orderBy: { views: "desc" },
        take: 5,
      }),
    ]);

    const published = cases.filter((c) => c.status === "PUBLISHED").length;
    const drafts = cases.filter((c) => c.status === "DRAFT").length;
    const totalViews = cases.reduce((sum, c) => sum + c.views, 0);

    return {
      dbConnected: true,
      stats: {
        total: cases.length,
        published,
        drafts,
        totalViews,
      },
      topCases,
      cases,
    };
  } catch {
    return {
      dbConnected: false,
      stats: {
        total: 0,
        published: 0,
        drafts: 0,
        totalViews: 0,
      },
      topCases: [],
      cases: [],
    };
  }
}

export async function getAdminCaseById(id: string): Promise<LegalCase | null> {
  try {
    return await prisma.legalCase.findUnique({ where: { id } });
  } catch {
    return null;
  }
}

export async function createLegalCaseRecord(
  input: CaseInput
): Promise<LegalCase> {
  return prisma.legalCase.create({
    data: {
      title: input.title,
      slug: input.slug,
      citation: input.citation || null,
      courtName: input.courtName,
      decisionYear: input.decisionYear,
      category: input.category,
      summary: input.summary,
      usAnalysis: sanitizeHtml(input.usAnalysis),
      uzComparison: sanitizeHtml(input.uzComparison),
      similarities: input.similarities,
      differences: input.differences,
      uzLegalReferences: input.uzLegalReferences,
      tags: input.tags,
      attachments: input.attachments,
      status: input.status,
    },
  });
}

export async function updateLegalCaseRecord(
  id: string,
  input: CaseInput
): Promise<LegalCase> {
  return prisma.legalCase.update({
    where: { id },
    data: {
      title: input.title,
      slug: input.slug,
      citation: input.citation || null,
      courtName: input.courtName,
      decisionYear: input.decisionYear,
      category: input.category,
      summary: input.summary,
      usAnalysis: sanitizeHtml(input.usAnalysis),
      uzComparison: sanitizeHtml(input.uzComparison),
      similarities: input.similarities,
      differences: input.differences,
      uzLegalReferences: input.uzLegalReferences,
      tags: input.tags,
      attachments: input.attachments,
      status: input.status,
    },
  });
}

export async function updateLegalCaseStatus(
  id: string,
  status: CaseStatus
): Promise<LegalCase> {
  return prisma.legalCase.update({
    where: { id },
    data: { status },
  });
}

export async function deleteLegalCaseRecord(id: string): Promise<void> {
  await prisma.legalCase.delete({ where: { id } });
}
