"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import type { CaseStatus, LegalCase } from "@prisma/client";
import {
  Database,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  LogOut,
  Plus,
  Search,
  Send,
  Trash2,
  TrendingUp,
} from "lucide-react";
import {
  deleteCaseAction,
  toggleCaseStatusAction,
} from "@/app/actions/cases";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import type { AdminDashboardData } from "@/lib/cases-service";
import { getStatusLabel, messages, type Locale } from "@/lib/i18n";

interface AdminDashboardClientProps {
  data: AdminDashboardData;
  locale: Locale;
  adminEmail: string;
}

export function AdminDashboardClient({
  data,
  locale,
  adminEmail,
}: AdminDashboardClientProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [cases, setCases] = useState<LegalCase[]>(data.cases);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const t = messages[locale];

  const filteredCases = cases.filter((item) => {
    if (statusFilter !== "ALL" && item.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.slug.toLowerCase().includes(q) ||
      item.courtName.toLowerCase().includes(q)
    );
  });

  const handleToggleStatus = (item: LegalCase) => {
    const nextStatus: CaseStatus =
      item.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    setActionError(null);
    startTransition(async () => {
      const res = await toggleCaseStatusAction(item.id, nextStatus);
      if (!res.ok) {
        setActionError(res.error ?? "Status update failed");
        return;
      }
      setCases((prev) =>
        prev.map((c) => (c.id === item.id ? { ...c, status: nextStatus } : c))
      );
      router.refresh();
    });
  };

  const handleDelete = (item: LegalCase) => {
    if (!window.confirm(t.admin.confirmDelete)) return;
    setActionError(null);
    startTransition(async () => {
      const res = await deleteCaseAction(item.id);
      if (!res.ok) {
        setActionError(res.error ?? "Delete failed");
        return;
      }
      setCases((prev) => prev.filter((c) => c.id !== item.id));
      router.refresh();
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {t.admin.panelTitle}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{adminEmail}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/cases"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <ExternalLink className="h-4 w-4" />
              {t.admin.viewSite}
            </Link>
            <Link
              href="/admin/cases/new"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-4 text-sm font-semibold text-white hover:bg-[#172554]"
            >
              <Plus className="h-4 w-4" />
              {t.admin.newCase}
            </Link>
            <Button
              variant="outline"
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
            >
              <LogOut className="h-4 w-4" />
              {t.admin.logout}
            </Button>
          </div>
        </div>

        {!data.dbConnected && (
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <Database className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold">{t.admin.dbNotConnectedTitle}</p>
              <p className="mt-0.5 text-xs">{t.admin.dbNotConnectedDesc}</p>
            </div>
          </div>
        )}

        {actionError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {actionError}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.admin.statsTotal}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="text-3xl font-bold text-[#0F172A]">
                {cases.length}
              </span>
              <FileText className="h-6 w-6 text-slate-400" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                {t.admin.statsPublished}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="text-3xl font-bold text-emerald-700">
                {cases.filter((c) => c.status === "PUBLISHED").length}
              </span>
              <Send className="h-6 w-6 text-emerald-500" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                {t.admin.statsDrafts}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="text-3xl font-bold text-amber-700">
                {cases.filter((c) => c.status === "DRAFT").length}
              </span>
              <Edit3 className="h-6 w-6 text-amber-500" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                {t.admin.statsViews}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="text-3xl font-bold text-[#1E3A8A]">
                {cases.reduce((acc, c) => acc + c.views, 0)}
              </span>
              <Eye className="h-6 w-6 text-[#1E3A8A]/70" />
            </CardContent>
          </Card>
        </div>

        {/* Top Viewed Cases */}
        {data.topCases.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-4 w-4 text-[#1E3A8A]" />
                {t.admin.topViewedTitle}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {data.topCases.map((top) => (
                  <div
                    key={top.id}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
                  >
                    <Link
                      href={`/admin/cases/${top.id}/edit`}
                      className="truncate font-medium text-[#0F172A] hover:text-[#1E3A8A]"
                    >
                      {top.title}
                    </Link>
                    <span className="ml-2 shrink-0 text-xs font-semibold text-slate-500">
                      {top.views} {t.casePage.views}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Cases Management Table */}
        <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>{t.admin.tableTitle}</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.admin.searchTablePlaceholder}
                  className="pl-9"
                />
              </div>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="sm:w-44"
              >
                <option value="ALL">{t.admin.allStatuses}</option>
                <option value="PUBLISHED">{t.admin.statusPublished}</option>
                <option value="DRAFT">{t.admin.statusDraft}</option>
              </Select>
            </div>
          </CardHeader>

          <CardContent>
            {filteredCases.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
                {t.catalog.noResultsTitle}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                      <th className="py-3 pr-4 font-semibold">
                        {t.admin.colTitle}
                      </th>
                      <th className="py-3 pr-4 font-semibold">
                        {t.admin.colCategory}
                      </th>
                      <th className="py-3 pr-4 font-semibold">
                        {t.admin.colYear}
                      </th>
                      <th className="py-3 pr-4 font-semibold">
                        {t.admin.colStatus}
                      </th>
                      <th className="py-3 pr-4 font-semibold">
                        {t.admin.colViews}
                      </th>
                      <th className="py-3 text-right font-semibold">
                        {t.admin.colActions}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredCases.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 pr-4">
                          <div className="font-semibold text-[#0F172A]">
                            {item.title}
                          </div>
                          <div className="font-mono text-xs text-slate-500">
                            /{item.slug}
                          </div>
                        </td>
                        <td className="py-3.5 pr-4">
                          <Badge variant="navy">
                            {t.categories[item.category].short}
                          </Badge>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-600">
                          {item.decisionYear}
                        </td>
                        <td className="py-3.5 pr-4">
                          <Badge
                            variant={
                              item.status === "PUBLISHED" ? "emerald" : "amber"
                            }
                          >
                            {getStatusLabel(item.status, locale)}
                          </Badge>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-600">
                          {item.views}
                        </td>
                        <td className="py-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={isPending}
                              onClick={() => handleToggleStatus(item)}
                            >
                              {item.status === "PUBLISHED"
                                ? t.admin.unpublish
                                : t.admin.publish}
                            </Button>
                            <Link
                              href={`/admin/cases/${item.id}/edit`}
                              className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              {t.admin.edit}
                            </Link>
                            <Button
                              size="sm"
                              variant="ghost"
                              disabled={isPending}
                              onClick={() => handleDelete(item)}
                              className="text-red-600 hover:bg-red-50 hover:text-red-700"
                              title={t.admin.delete}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
