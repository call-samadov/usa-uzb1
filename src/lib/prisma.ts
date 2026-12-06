import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: [],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return false;

  // On Vercel serverless, a localhost DATABASE_URL cannot be reached.
  if (
    process.env.VERCEL === "1" &&
    (url.includes("localhost") || url.includes("127.0.0.1"))
  ) {
    return false;
  }

  return url.startsWith("postgres://") || url.startsWith("postgresql://");
}
