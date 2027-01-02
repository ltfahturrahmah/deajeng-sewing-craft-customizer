/**
 * Repository pembacaan katalog (`Katalog_Tas`, `Katalog_Addon`, `Pengaturan`)
 * dari Google Sheets API v4 menggunakan batchGet untuk meminimalkan latensi
 * dan kuota API.
 */

import {
  DEFAULT_EMBROIDERY_MAX_LENGTH,
  OFFICIAL_THREAD_COLORS,
  SHEET_RANGES,
} from "@/lib/config/constants";
import { AppError } from "@/lib/errors/api-error";
import {
  getSheetsClientContext,
  withTimeout,
  type SheetsClientContext,
} from "@/lib/google-sheets/client";
import {
  mapAddonRows,
  mapBagRows,
  mapSettingsRows,
  type SheetRow,
} from "@/lib/google-sheets/normalizers";
import type { CatalogResponse } from "@/types/api";

export interface CatalogRepositoryDeps {
  getClientContext?: () => SheetsClientContext;
  now?: () => Date;
}

/**
 * Mengambil seluruh data katalog dan pengaturan toko dari Google Sheets.
 */
export async function fetchCatalogFromSheets(
  deps: CatalogRepositoryDeps = {}
): Promise<CatalogResponse> {
  const getContext = deps.getClientContext ?? getSheetsClientContext;
  const now = deps.now ?? (() => new Date());

  const { sheets, sheetId, timeoutMs } = getContext();

  let valueRanges: Array<{ values?: SheetRow[] | null }>;
  try {
    const response = await withTimeout(
      sheets.spreadsheets.values.batchGet({
        spreadsheetId: sheetId,
        ranges: [
          SHEET_RANGES.CATALOG_BAGS,
          SHEET_RANGES.CATALOG_ADDONS,
          SHEET_RANGES.SETTINGS,
        ],
        valueRenderOption: "UNFORMATTED_VALUE",
      }),
      timeoutMs,
      "membaca katalog dari Google Sheets"
    );

    valueRanges = (response.data.valueRanges ?? []) as Array<{
      values?: SheetRow[] | null;
    }>;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    throw new AppError({
      code: "CATALOG_UNAVAILABLE",
      statusCode: 502,
      message:
        "Gagal mengambil katalog dari Google Sheets. Silakan coba beberapa saat lagi.",
    });
  }

  const bagRows = (valueRanges[0]?.values ?? []) as SheetRow[];
  const addonRows = (valueRanges[1]?.values ?? []) as SheetRow[];
  const settingRows = (valueRanges[2]?.values ?? []) as SheetRow[];

  const bags = mapBagRows(bagRows);
  const addons = mapAddonRows(addonRows);
  const settings = mapSettingsRows(settingRows);

  return {
    bags,
    addons,
    embroidery: {
      enabled: settings.embroideryEnabled,
      feeRp: settings.embroideryFeeRp,
      maxLength: DEFAULT_EMBROIDERY_MAX_LENGTH,
      threadColors: [...OFFICIAL_THREAD_COLORS],
    },
    store: {
      whatsappNumber: settings.whatsappNumber,
    },
    fetchedAt: now().toISOString(),
  };
}
