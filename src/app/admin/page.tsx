import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { AdminDashboardClient } from "@/components/admin/admin-dashboard-client";
import { getAdminDashboardData } from "@/lib/cases-service";
import { messages } from "@/lib/i18n";
import { getServerLocale } from "@/lib/locale-server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return {
    title: messages[locale].admin.dashboard,
    robots: { index: false, follow: false },
  };
}

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    redirect("/admin/login");
  }

  const [locale, data] = await Promise.all([
    getServerLocale(),
    getAdminDashboardData(),
  ]);

  return (
    <AdminDashboardClient
      data={data}
      locale={locale}
      adminEmail={session.user.email ?? "Admin"}
    />
  );
}
