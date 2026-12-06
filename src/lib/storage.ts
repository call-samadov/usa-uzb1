import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const ALLOWED_MIME_TYPES = new Map<string, string>([
  ["image/png", ".png"],
  ["image/jpeg", ".jpg"],
  ["image/webp", ".webp"],
  ["image/svg+xml", ".svg"],
  ["application/pdf", ".pdf"],
]);

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export interface StoredFileResult {
  url: string;
  filename: string;
  size: number;
  mimeType: string;
}

/**
 * Saves an uploaded file to local `public/uploads`.
 * Structured as a single storage adapter so Cloudinary or Supabase Storage can replace it cleanly.
 */
export async function saveUploadedFile(file: File): Promise<StoredFileResult> {
  const ext = ALLOWED_MIME_TYPES.get(file.type);
  if (!ext) {
    throw new Error("Unsupported file type. Allowed: PNG, JPG, WEBP, SVG, PDF.");
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("File size exceeds 5 MB limit.");
  }

  await mkdir(UPLOAD_DIR, { recursive: true });
  const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  const targetPath = path.join(UPLOAD_DIR, uniqueName);
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(targetPath, buffer);

  return {
    url: `/uploads/${uniqueName}`,
    filename: file.name,
    size: file.size,
    mimeType: file.type,
  };
}
