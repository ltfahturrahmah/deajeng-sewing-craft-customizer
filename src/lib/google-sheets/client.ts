/**
 * Client Google Sheets API v4 menggunakan Google Cloud Service Account.
 * File ini HANYA boleh dijalankan di lingkungan server (Node.js runtime).
 */

import { sheets as createGoogleSheets, type sheets_v4 } from "@googleapis/sheets";
import { JWT } from "google-auth-library";
import { getGoogleSheetsEnv } from "@/lib/config/env";
import { AppError } from "@/lib/errors/api-error";

export interface SheetsClientContext {
  sheets: sheets_v4.Sheets;
  sheetId: string;
  timeoutMs: number;
}

let cachedContext: SheetsClientContext | null = null;

/** Membuat atau memakai ulang instance Google Sheets client pada proses server. */
export function getSheetsClientContext(): SheetsClientContext {
  if (cachedContext) {
    return cachedContext;
  }

  const env = getGoogleSheetsEnv();
  const auth = new JWT({
    email: env.serviceAccountEmail,
    key: env.privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = createGoogleSheets({ version: "v4", auth });
  cachedContext = {
    sheets,
    sheetId: env.sheetId,
    timeoutMs: env.timeoutMs,
  };

  return cachedContext;
}

/**
 * Membungkus promise operasi eksternal dengan batas timeout agar endpoint API
 * tidak menggantung dan dapat segera mengembalikan response error terstruktur.
 */
export async function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
  operationLabel: string
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(
        new AppError({
          code: "TIMEOUT",
          statusCode: 504,
          message: `Koneksi ke Google Sheets melebihi batas waktu saat ${operationLabel}.`,
        })
      );
    }, timeoutMs);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer !== undefined) {
      clearTimeout(timer);
    }
  }
}
