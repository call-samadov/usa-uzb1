import type { Metadata } from "next";
import { JetBrains_Mono, Lora, Plus_Jakarta_Sans } from "next/font/google";
import { auth } from "@/auth";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { getServerLocale } from "@/lib/locale-server";
import { messages } from "@/lib/i18n";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin", "cyrillic"],
  variable: "--font-lora",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const t = messages[locale];
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${t.siteName} — ${t.siteTagline}`,
      template: `%s | ${t.siteName}`,
    },
    description: t.home.heroSubtitle,
    openGraph: {
      title: `${t.siteName} — ${t.siteTagline}`,
      description: t.home.heroSubtitle,
      type: "website",
      locale: locale === "uz" ? "uz_UZ" : "en_US",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [locale, session] = await Promise.all([
    getServerLocale(),
    auth().catch(() => null),
  ]);

  const isAdminAuthenticated =
    Boolean(session?.user) &&
    (session?.user as { role?: string } | undefined)?.role === "ADMIN";

  return (
    <html
      lang={locale}
      className={`${plusJakarta.variable} ${lora.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-900">
        <Navbar
          locale={locale}
          isAdminAuthenticated={isAdminAuthenticated}
        />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
