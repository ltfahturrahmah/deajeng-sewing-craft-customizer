/**
 * Validator payload server-side untuk `POST /api/orders`.
 *
 * Acuan: PRD US-001, US-005, US-008, FR-4, FR-7.
 * Menggunakan TypeScript murni tanpa ketergantungan eksternal dan
 * tidak mempercayai field total harga atau status dari frontend.
 */

import {
  DEFAULT_EMBROIDERY_MAX_LENGTH,
  OFFICIAL_THREAD_COLOR_IDS,
} from "@/lib/config/constants";
import type {
  ApiFieldErrors,
  CreateOrderRequest,
  OrderEmbroideryInput,
  ThreadColorId,
} from "@/types/api";

export type OrderValidationResult =
  | { ok: true; data: CreateOrderRequest }
  | { ok: false; message: string; fieldErrors: ApiFieldErrors };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Memvalidasi dan menormalisasi body request `POST /api/orders`.
 * Field tambahan dari frontend (mis. `totalPrice`) sengaja diabaikan.
 */
export function validateCreateOrderRequest(
  payload: unknown,
  maxEmbroideryLength: number = DEFAULT_EMBROIDERY_MAX_LENGTH
): OrderValidationResult {
  const fieldErrors: ApiFieldErrors = {};

  if (!isRecord(payload)) {
    return {
      ok: false,
      message: "Format data pesanan tidak valid.",
      fieldErrors: { body: "Payload harus berupa objek JSON." },
    };
  }

  // customerName (wajib, min 2 karakter)
  let customerName = "";
  if (typeof payload.customerName !== "string") {
    fieldErrors.customerName = "Nama pemesan wajib diisi.";
  } else {
    customerName = payload.customerName.trim();
    if (customerName.length < 2) {
      fieldErrors.customerName = "Nama pemesan minimal 2 karakter.";
    }
  }

  // customerAddress (wajib, min 5 karakter)
  let customerAddress = "";
  if (typeof payload.customerAddress !== "string") {
    fieldErrors.customerAddress = "Alamat atau kota pengiriman wajib diisi.";
  } else {
    customerAddress = payload.customerAddress.trim();
    if (customerAddress.length < 5) {
      fieldErrors.customerAddress =
        "Alamat atau kota pengiriman minimal 5 karakter.";
    }
  }

  // notes (opsional)
  let notes: string | undefined;
  if (payload.notes !== undefined && payload.notes !== null) {
    if (typeof payload.notes !== "string") {
      fieldErrors.notes = "Catatan tambahan harus berupa teks.";
    } else {
      const trimmedNotes = payload.notes.trim();
      notes = trimmedNotes.length > 0 ? trimmedNotes : undefined;
    }
  }

  // bagId (wajib)
  let bagId = "";
  if (typeof payload.bagId !== "string" || payload.bagId.trim().length === 0) {
    fieldErrors.bagId = "Tas preset wajib dipilih.";
  } else {
    bagId = payload.bagId.trim();
  }

  // addonIds (opsional, array string unik tanpa duplikasi)
  const addonIds: string[] = [];
  if (payload.addonIds !== undefined) {
    if (!Array.isArray(payload.addonIds)) {
      fieldErrors.addonIds = "Daftar add-on harus berupa array.";
    } else {
      const seen = new Set<string>();
      for (const item of payload.addonIds) {
        if (typeof item !== "string" || item.trim().length === 0) {
          fieldErrors.addonIds = "Setiap ID add-on harus berupa teks non-kosong.";
          break;
        }
        const normalizedId = item.trim();
        if (seen.has(normalizedId)) {
          fieldErrors.addonIds = `Add-on '${normalizedId}' tidak boleh dipilih lebih dari satu kali.`;
          break;
        }
        seen.add(normalizedId);
        addonIds.push(normalizedId);
      }
    }
  }

  // embroidery (opsional)
  let embroidery: OrderEmbroideryInput | undefined;
  if (payload.embroidery !== undefined && payload.embroidery !== null) {
    if (!isRecord(payload.embroidery)) {
      fieldErrors.embroidery = "Data Sulam Nama tidak valid.";
    } else if (typeof payload.embroidery.enabled !== "boolean") {
      fieldErrors["embroidery.enabled"] =
        "Status aktif Sulam Nama harus berupa boolean.";
    } else {
      const enabled = payload.embroidery.enabled;
      const rawText = payload.embroidery.text;
      const rawThreadColorId = payload.embroidery.threadColorId;

      if (typeof rawText !== "string") {
        fieldErrors["embroidery.text"] = "Teks Sulam Nama harus berupa teks.";
      }

      const text = typeof rawText === "string" ? rawText.trim() : "";

      if (enabled && text.length > maxEmbroideryLength) {
        fieldErrors["embroidery.text"] = `Teks Sulam Nama maksimal ${maxEmbroideryLength} karakter.`;
      }

      if (
        typeof rawThreadColorId !== "string" ||
        !OFFICIAL_THREAD_COLOR_IDS.has(rawThreadColorId as ThreadColorId)
      ) {
        fieldErrors["embroidery.threadColorId"] =
          "Pilihan warna benang tidak valid. Gunakan: emas, ivory, atau maroon.";
      }

      if (
        !fieldErrors["embroidery.text"] &&
        !fieldErrors["embroidery.threadColorId"]
      ) {
        embroidery = {
          enabled,
          text,
          threadColorId: rawThreadColorId as ThreadColorId,
        };
      }
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Data pesanan belum lengkap atau tidak valid.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      customerName,
      customerAddress,
      ...(notes !== undefined ? { notes } : {}),
      bagId,
      addonIds,
      ...(embroidery !== undefined ? { embroidery } : {}),
    },
  };
}
