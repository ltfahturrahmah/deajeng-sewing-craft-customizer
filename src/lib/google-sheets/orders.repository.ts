/**
 * Repository pencatatan pesanan ke tab `Pesanan` pada Google Sheets API v4.
 *
 * Urutan 11 kolom sesuai PRD FR-8 & Bagian 7:
 * timestamp | order_id | nama_pemesan | alamat_kota | tas_preset | addon |
 * sulam_nama | warna_benang | catatan | total_estimasi_rp | status
 */

import { INITIAL_ORDER_STATUS, SHEET_RANGES } from "@/lib/config/constants";
import { AppError } from "@/lib/errors/api-error";
import {
  getSheetsClientContext,
  withTimeout,
  type SheetsClientContext,
} from "@/lib/google-sheets/client";
import { sanitizeSheetTextCell } from "@/lib/google-sheets/normalizers";
import {
  generateNextOrderId,
  runInOrderWriteQueue,
} from "@/lib/google-sheets/order-id";
import type { OrderStatus } from "@/types/api";

export interface OrderRecordToPersist {
  customerName: string;
  customerAddress: string;
  notes?: string;
  bagLabel: string;
  addonSummary: string;
  embroideryText: string;
  embroideryThreadLabel: string;
  totalEstimasiRp: number;
}

export interface PersistedOrderResult {
  orderId: string;
  status: OrderStatus;
  createdAt: string;
}

export interface OrdersRepositoryDeps {
  getClientContext?: () => SheetsClientContext;
  now?: () => Date;
}

/**
 * Mencatat satu pesanan baru ke tab `Pesanan` dengan Order ID `DAJ-YYYYMMDD-XXX`
 * dan status awal `Menunggu Konfirmasi WA`.
 *
 * Menggunakan `valueInputOption: "RAW"` + sanitasi teks untuk mencegah formula injection.
 */
export async function appendOrderToSheets(
  record: OrderRecordToPersist,
  deps: OrdersRepositoryDeps = {}
): Promise<PersistedOrderResult> {
  const getContext = deps.getClientContext ?? getSheetsClientContext;
  const now = deps.now ?? (() => new Date());

  return runInOrderWriteQueue(async () => {
    const { sheets, sheetId, timeoutMs } = getContext();
    const createdDate = now();
    const createdAt = createdDate.toISOString();

    let existingOrderIds: string[] = [];
    try {
      const idRes = await withTimeout(
        sheets.spreadsheets.values.get({
          spreadsheetId: sheetId,
          range: SHEET_RANGES.ORDERS_IDS,
          valueRenderOption: "FORMATTED_VALUE",
        }),
        timeoutMs,
        "membaca daftar Order ID sebelumnya"
      );

      const rows = idRes.data.values ?? [];
      existingOrderIds = rows
        .map((row) => (row && row[0] !== undefined ? String(row[0]) : ""))
        .filter((val) => val.length > 0);
    } catch (err) {
      if (err instanceof AppError) {
        throw err;
      }
      throw new AppError({
        code: "ORDER_LOG_FAILED",
        statusCode: 502,
        message:
          "Gagal menyiapkan nomor pesanan di Google Sheets. Anda tetap dapat melanjutkan ke WhatsApp.",
      });
    }

    const orderId = generateNextOrderId(existingOrderIds, createdDate);

    const rowValues: Array<string | number> = [
      createdAt,
      orderId,
      sanitizeSheetTextCell(record.customerName),
      sanitizeSheetTextCell(record.customerAddress),
      sanitizeSheetTextCell(record.bagLabel),
      sanitizeSheetTextCell(record.addonSummary),
      sanitizeSheetTextCell(record.embroideryText),
      sanitizeSheetTextCell(record.embroideryThreadLabel),
      sanitizeSheetTextCell(record.notes ?? ""),
      record.totalEstimasiRp,
      INITIAL_ORDER_STATUS,
    ];

    try {
      await withTimeout(
        sheets.spreadsheets.values.append({
          spreadsheetId: sheetId,
          range: SHEET_RANGES.ORDERS_APPEND,
          valueInputOption: "RAW",
          insertDataOption: "INSERT_ROWS",
          requestBody: {
            values: [rowValues],
          },
        }),
        timeoutMs,
        "menyimpan pesanan ke Google Sheets"
      );
    } catch (err) {
      if (err instanceof AppError) {
        throw err;
      }
      throw new AppError({
        code: "ORDER_LOG_FAILED",
        statusCode: 502,
        message:
          "Gagal mencatat pesanan ke Google Sheets. Anda tetap dapat melanjutkan ke WhatsApp.",
      });
    }

    return {
      orderId,
      status: INITIAL_ORDER_STATUS,
      createdAt,
    };
  });
}
