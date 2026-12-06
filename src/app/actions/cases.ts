"use server";

import { revalidatePath } from "next/cache";
import type { CaseStatus } from "@prisma/client";
import { auth } from "@/auth";
import { caseSchema, type CaseInput } from "@/lib/validations/case";
import {
  createLegalCaseRecord,
  deleteLegalCaseRecord,
  updateLegalCaseRecord,
  updateLegalCaseStatus,
} from "@/lib/cases-service";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || (session.user as { role?: string }).role !== "ADMIN") {
    throw new Error("Unauthorized: Admin access required.");
  }
  return session;
}

export interface ActionResponse<T = unknown> {
  ok: boolean;
  data?: T;
  error?: string;
}

export async function createCaseAction(
  payload: CaseInput
): Promise<ActionResponse<{ id: string; slug: string }>> {
  try {
    await requireAdmin();
    const parsed = caseSchema.safeParse(payload);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid case data.",
      };
    }

    const created = await createLegalCaseRecord(parsed.data);
    revalidatePath("/");
    revalidatePath("/cases");
    revalidatePath(`/cases/${created.slug}`);
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");

    return { ok: true, data: { id: created.id, slug: created.slug } };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create legal case.";
    if (message.includes("Unique constraint")) {
      return {
        ok: false,
        error: "Ushbu slug bilan keys allaqachon mavjud. Boshqa slug tanlang.",
      };
    }
    return { ok: false, error: message };
  }
}

export async function updateCaseAction(
  id: string,
  payload: CaseInput
): Promise<ActionResponse<{ id: string; slug: string }>> {
  try {
    await requireAdmin();
    const parsed = caseSchema.safeParse(payload);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid case data.",
      };
    }

    const updated = await updateLegalCaseRecord(id, parsed.data);
    revalidatePath("/");
    revalidatePath("/cases");
    revalidatePath(`/cases/${updated.slug}`);
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");

    return { ok: true, data: { id: updated.id, slug: updated.slug } };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update legal case.";
    if (message.includes("Unique constraint")) {
      return {
        ok: false,
        error: "Ushbu slug bilan keys allaqachon mavjud. Boshqa slug tanlang.",
      };
    }
    return { ok: false, error: message };
  }
}

export async function toggleCaseStatusAction(
  id: string,
  nextStatus: CaseStatus
): Promise<ActionResponse> {
  try {
    await requireAdmin();
    const updated = await updateLegalCaseStatus(id, nextStatus);
    revalidatePath("/");
    revalidatePath("/cases");
    revalidatePath(`/cases/${updated.slug}`);
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Status update failed.",
    };
  }
}

export async function deleteCaseAction(id: string): Promise<ActionResponse> {
  try {
    await requireAdmin();
    await deleteLegalCaseRecord(id);
    revalidatePath("/");
    revalidatePath("/cases");
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Delete failed.",
    };
  }
}
