import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/login-form";
import { checkDatabaseConnection } from "@/lib/cases-service";
import { messages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return {
    title: messages[locale].admin.loginTitle,
    robots: { index: false, follow: false },
  };
}

export default async function AdminLoginPage() {
  const [locale, dbConnected] = await Promise.all([
    getServerLocale(),
    checkDatabaseConnection(),
  ]);

  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center bg-[#F8FAFC] px-4 py-12">
      <AdminLoginForm locale={locale} dbConnected={dbConnected} />
    </div>
  );
}
