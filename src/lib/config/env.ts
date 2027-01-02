/**
 * Pembacaan & validasi environment variables server-side untuk Google Sheets API v4.
 *
 * File ini HANYA boleh diimpor dari modul server (Route Handlers / repository).
 * Tidak pernah mengekspos nilai kredensial ke response API maupun pesan error.
 */

import { DEFAULT_SHEETS_TIMEOUT_MS } from "@/lib/config/constants";
import { AppError } from "@/lib/errors/api-error";

export interface GoogleSheetsEnvConfig {
  serviceAccountEmail: string;
  privateKey: string;
  sheetId: string;
  timeoutMs: number;
}

/**
 * Menormalisasi format private key yang sering tersimpan sebagai literal `\n`
 * pada environment variable Vercel atau `.env.local`.
 */
function normalizePrivateKey(rawKey: string): string {
  return rawKey.replace(/\\n/g, "\n").trim();
}

/**
 * Mengambil konfigurasi Google Sheets dari `process.env`.
 * Melempar `AppError` yang aman jika variabel wajib belum tersedia.
 */
export function getGoogleSheetsEnv(): GoogleSheetsEnvConfig {
  const serviceAccountEmail =
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? "";
  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY ?? "";
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim() ?? "";

  const missing: string[] = [];
  if (!serviceAccountEmail) missing.push("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  if (!rawPrivateKey.trim()) missing.push("GOOGLE_PRIVATE_KEY");
  if (!sheetId) missing.push("GOOGLE_SHEET_ID");

  if (missing.length > 0) {
    throw new AppError({
      code: "CATALOG_UNAVAILABLE",
      statusCode: 503,
      message:
        "Konfigurasi koneksi Google Sheets belum lengkap pada server.",
    });
  }

  const rawTimeout = process.env.GOOGLE_SHEETS_TIMEOUT_MS?.trim();
  let timeoutMs = DEFAULT_SHEETS_TIMEOUT_MS;
  if (rawTimeout) {
    const parsedTimeout = Number(rawTimeout);
    if (
      Number.isSafeInteger(parsedTimeout) &&
      parsedTimeout >= 500 &&
      parsedTimeout <= 30000
    ) {
      timeoutMs = parsedTimeout;
    }
  }

  return {
    serviceAccountEmail,
    privateKey: normalizePrivateKey(rawPrivateKey),
    sheetId,
    timeoutMs,
  };
}
