import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SAMPLE_CASES } from "../src/lib/sample-cases";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@comparativelaw.uz";
  const adminPassword = process.env.ADMIN_PASSWORD || "AdminPassword123!";
  const hashedPassword = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      password: hashedPassword,
      role: "ADMIN",
    },
    create: {
      email: adminEmail,
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log(`Seeded admin user: ${admin.email}`);

  for (const item of SAMPLE_CASES) {
    await prisma.legalCase.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        citation: item.citation,
        courtName: item.courtName,
        decisionYear: item.decisionYear,
        category: item.category,
        summary: item.summary,
        usAnalysis: item.usAnalysis,
        uzComparison: item.uzComparison,
        similarities: item.similarities,
        differences: item.differences,
        uzLegalReferences: item.uzLegalReferences,
        tags: item.tags,
        attachments: item.attachments,
        status: item.status,
      },
      create: {
        slug: item.slug,
        title: item.title,
        citation: item.citation,
        courtName: item.courtName,
        decisionYear: item.decisionYear,
        category: item.category,
        summary: item.summary,
        usAnalysis: item.usAnalysis,
        uzComparison: item.uzComparison,
        similarities: item.similarities,
        differences: item.differences,
        uzLegalReferences: item.uzLegalReferences,
        tags: item.tags,
        attachments: item.attachments,
        status: item.status,
        views: item.views,
      },
    });
  }

  console.log(`Seeded ${SAMPLE_CASES.length} comparative legal cases.`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
