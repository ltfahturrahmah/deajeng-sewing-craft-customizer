/**
 * Utilitas error terstandar backend agar seluruh endpoint API
 * mengembalikan struktur `ApiErrorResponse` yang konsisten dan
 * tidak membocorkan stack trace maupun kredensial.
 */

import type {
  ApiErrorCode,
  ApiErrorResponse,
  ApiFieldErrors,
} from "@/types/api";

export class AppError extends Error {
  public readonly code: ApiErrorCode;
  public readonly statusCode: number;
  public readonly fieldErrors?: ApiFieldErrors;

  constructor(options: {
    code: ApiErrorCode;
    message: string;
    statusCode: number;
    fieldErrors?: ApiFieldErrors;
  }) {
    super(options.message);
    this.name = "AppError";
    this.code = options.code;
    this.statusCode = options.statusCode;
    this.fieldErrors = options.fieldErrors;
  }
}

export interface NormalizedApiError {
  statusCode: number;
  body: ApiErrorResponse;
}

/**
 * Mengonversi error apa pun menjadi response JSON aman tanpa stack trace.
 */
export function toApiErrorResponse(err: unknown): NormalizedApiError {
  if (err instanceof AppError) {
    return {
      statusCode: err.statusCode,
      body: {
        error: {
          code: err.code,
          message: err.message,
          ...(err.fieldErrors ? { fieldErrors: err.fieldErrors } : {}),
        },
      },
    };
  }

  if (err instanceof RangeError) {
    return {
      statusCode: 502,
      body: {
        error: {
          code: "CATALOG_UNAVAILABLE",
          message: "Data harga pada katalog tidak valid. Silakan coba beberapa saat lagi.",
        },
      },
    };
  }

  return {
    statusCode: 500,
    body: {
      error: {
        code: "INTERNAL_ERROR",
        message: "Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.",
      },
    },
  };
}
