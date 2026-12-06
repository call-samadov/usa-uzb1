"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { LOCALE_COOKIE_NAME, normalizeLocale, type Locale } from "@/lib/i18n";

export async function setLocaleAction(nextLocale: Locale): Promise<void> {
  const cookieStore = await cookies();
  const safeLocale = normalizeLocale(nextLocale);
  cookieStore.set(LOCALE_COOKIE_NAME, safeLocale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  revalidatePath("/", "layout");
}
