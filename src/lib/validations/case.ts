import { z } from "zod";

export const caseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Sarlavha kamida 3 ta belgidan iborat bo'lishi kerak")
    .max(240),
  slug: z
    .string()
    .trim()
    .min(3, "Slug kamida 3 ta belgidan iborat bo'lishi kerak")
    .max(120)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug faqat kichik lotin harflari, raqamlar va '-' dan iborat bo'lishi kerak"
    ),
  citation: z.string().trim().max(180).optional().nullable(),
  courtName: z
    .string()
    .trim()
    .min(2, "Sud nomi kiritilishi shart")
    .max(180),
  decisionYear: z.coerce
    .number()
    .int()
    .min(1700, "Yil 1700 dan katta bo'lishi kerak")
    .max(2100, "Yil 2100 dan kichik bo'lishi kerak"),
  category: z.enum(["ECONOMIC", "CIVIL", "CRIMINAL", "ADMINISTRATIVE"]),
  summary: z
    .string()
    .trim()
    .min(20, "Qisqacha mazmun kamida 20 ta belgidan iborat bo'lishi kerak"),
  usAnalysis: z
    .string()
    .trim()
    .min(20, "AQSH huquqi bo'yicha tahlil kiritilishi shart"),
  uzComparison: z
    .string()
    .trim()
    .min(20, "O'zbekiston qonunchiligi bilan qiyosiy tahlil kiritilishi shart"),
  similarities: z
    .array(z.string().trim().min(1))
    .min(1, "Kamida 1 ta o'xshashlik punkti kiriting"),
  differences: z
    .array(z.string().trim().min(1))
    .min(1, "Kamida 1 ta farq punkti kiriting"),
  uzLegalReferences: z.array(z.string().trim().min(1)).default([]),
  tags: z.array(z.string().trim().min(1)).default([]),
  attachments: z.array(z.string().trim().min(1)).default([]),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
});

export type CaseInput = z.infer<typeof caseSchema>;
