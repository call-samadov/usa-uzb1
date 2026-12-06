import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { CaseEditorForm } from "@/components/admin/case-editor-form";
import { messages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return {
    title: messages[locale].admin.newCase,
    robots: { index: false, follow: false },
  };
}

export default async function NewCasePage() {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    redirect("/admin/login");
  }

  const locale = await getServerLocale();
  return <CaseEditorForm locale={locale} />;
}
