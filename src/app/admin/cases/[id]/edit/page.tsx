import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { CaseEditorForm } from "@/components/admin/case-editor-form";
import { getAdminCaseById } from "@/lib/cases-service";
import { messages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return {
    title: messages[locale].admin.editCase,
    robots: { index: false, follow: false },
  };
}

export default async function EditCasePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    redirect("/admin/login");
  }

  const { id } = await params;
  const [locale, existing] = await Promise.all([
    getServerLocale(),
    getAdminCaseById(id),
  ]);

  if (!existing) {
    notFound();
  }

  return <CaseEditorForm locale={locale} initialCase={existing} />;
}
