/**
 * Konstanta konfigurasi MVP backend sesuai PRD dan MVP Scope.
 * Tidak berisi data produk atau harga rekaan.
 */

import type { EmbroideryThreadOption, OrderStatus, ThreadColorId } from "@/types/api";

/** Batas maksimal karakter Sulam Nama sesuai PRD US-005 & FR-4. */
export const DEFAULT_EMBROIDERY_MAX_LENGTH = 15;

/** Status awal setiap pesanan yang dicatat ke tab `Pesanan`. */
export const INITIAL_ORDER_STATUS: OrderStatus = "Menunggu Konfirmasi WA";

/**
 * Timeout default request ke Google Sheets (ms).
 * Ditetapkan < 5000ms agar sesuai kebutuhan fallback US-009.
 */
export const DEFAULT_SHEETS_TIMEOUT_MS = 4500;

/** Header cache untuk GET /api/catalog sesuai PRD Bagian 7. */
export const CATALOG_CACHE_CONTROL =
  "public, s-maxage=60, stale-while-revalidate=300";

/**
 * Pilihan warna benang resmi MVP.
 * Catatan: nilai hex mengikuti prototype saat ini dan menunggu
 * konfirmasi akhir tim UI/UX & klien.
 */
export const OFFICIAL_THREAD_COLORS: readonly EmbroideryThreadOption[] = [
  { id: "emas", label: "Emas", hex: "#E8C77B" },
  { id: "ivory", label: "Putih Gading", hex: "#FFFDF7" },
  { id: "maroon", label: "Maroon", hex: "#F2A7B5" },
] as const;

export const OFFICIAL_THREAD_COLOR_IDS: ReadonlySet<ThreadColorId> = new Set(
  OFFICIAL_THREAD_COLORS.map((color) => color.id)
);

/** Nama range Google Sheets sesuai skema PRD Bagian 7 & FR-8. */
export const SHEET_RANGES = {
  CATALOG_BAGS: "Katalog_Tas!A1:K",
  CATALOG_ADDONS: "Katalog_Addon!A1:F",
  SETTINGS: "Pengaturan!A1:B",
  ORDERS_IDS: "Pesanan!B2:B",
  ORDERS_APPEND: "Pesanan!A:K",
} as const;
