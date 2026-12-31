/**
 * Parser & normalizer murni untuk baris data dari Google Sheets.
 *
 * Dirancang defensif terhadap format input non-teknis (mis. "Rp 450.000",
 * huruf kecil pada status "tersedia"), tetapi tetap menolak data yang
 * tidak valid atau berisiko menghasilkan NaN/Infinity/desimal.
 */

import { AppError } from "@/lib/errors/api-error";
import type {
  AddonCategory,
  CatalogAddon,
  CatalogBag,
  ItemStatus,
} from "@/types/api";

export type SheetCell = string | number | boolean | null | undefined;
export type SheetRow = readonly SheetCell[];

function toCleanString(value: SheetCell): string {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function invalidCatalogError(message: string): AppError {
  return new AppError({
    code: "CATALOG_UNAVAILABLE",
    statusCode: 502,
    message,
  });
}

/**
 * Mengubah nilai sel harga (mis. `450000`, `"450000"`, `"Rp 450.000"`,
 * `"450.000"`) menjadi bilangan bulat aman Rupiah (>= 0).
 * Menolak angka desimal, negatif, kosong, NaN, atau melebihi MAX_SAFE_INTEGER.
 */
export function parseRupiahCell(raw: SheetCell, label: string): number {
  if (typeof raw === "number") {
    if (!Number.isSafeInteger(raw) || raw < 0) {
      throw invalidCatalogError(
        `Format harga tidak valid pada ${label}. Harus bilangan bulat aman >= 0.`
      );
    }
    return raw;
  }

  const text = toCleanString(raw);
  if (!text) {
    throw invalidCatalogError(`Harga kosong pada ${label}.`);
  }

  // Tolak eksplisit jika tampak mengandung koma/desimal sen atau minus
  if (text.includes("-") || /,\d{1,2}$/.test(text)) {
    throw invalidCatalogError(
      `Format harga tidak valid pada ${label}: tidak boleh negatif atau desimal.`
    );
  }

  // Hapus awalan "Rp" / "IDR", spasi, dan pemisah ribuan titik
  const stripped = text
    .replace(/^(rp|idr)\s*/i, "")
    .replace(/\s+/g, "")
    .replace(/\./g, "");

  if (!/^\d+$/.test(stripped)) {
    throw invalidCatalogError(
      `Format harga tidak valid pada ${label}: nilai harus berupa angka Rupiah bulat.`
    );
  }

  const parsed = Number(stripped);
  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    throw invalidCatalogError(
      `Harga pada ${label} melebihi batas bilangan bulat aman.`
    );
  }

  return parsed;
}

/** Normalisasi status stok Google Sheets (`Tersedia` / `Habis`). */
export function parseItemStatus(raw: SheetCell, label: string): ItemStatus {
  const normalized = toCleanString(raw).toLowerCase();
  if (normalized === "tersedia") return "Tersedia";
  if (normalized === "habis") return "Habis";
  throw invalidCatalogError(
    `Status stok tidak valid pada ${label}: gunakan 'Tersedia' atau 'Habis'.`
  );
}

/** Normalisasi kategori add-on menjadi `"charm"` atau `"strap"`. */
export function parseAddonCategory(
  raw: SheetCell,
  label: string
): AddonCategory {
  const normalized = toCleanString(raw).toLowerCase();
  if (
    normalized === "charm" ||
    normalized === "charm & tassel" ||
    normalized === "charm/tassel" ||
    normalized === "tassel"
  ) {
    return "charm";
  }
  if (
    normalized === "strap" ||
    normalized === "handle / strap" ||
    normalized === "handle/strap" ||
    normalized === "handle" ||
    normalized === "tali"
  ) {
    return "strap";
  }
  throw invalidCatalogError(
    `Kategori add-on tidak valid pada ${label}: gunakan kategori charm atau strap.`
  );
}

/** Mengubah nilai sel koordinat menjadi angka berhingga (default 0 jika kosong). */
export function parseCoordinateCell(raw: SheetCell, label: string): number {
  const text = toCleanString(raw);
  if (!text) return 0;

  const normalized = text.replace(",", ".");
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    throw invalidCatalogError(`Koordinat tidak valid pada ${label}.`);
  }
  return parsed;
}

/** Mengubah nilai sel boolean (`true`/`ya`/`1` atau `false`/`tidak`/`0`). */
export function parseBooleanCell(
  raw: SheetCell,
  defaultValue: boolean
): boolean {
  const text = toCleanString(raw).toLowerCase();
  if (!text) return defaultValue;
  if (text === "true" || text === "ya" || text === "1" || text === "yes") {
    return true;
  }
  if (text === "false" || text === "tidak" || text === "0" || text === "no") {
    return false;
  }
  return defaultValue;
}

/**
 * Mengindeks baris header (baris 0) secara case-insensitive
 * sehingga urutan kolom Google Sheets yang sedikit berubah tetap aman.
 */
function buildHeaderIndex(headerRow: SheetRow): Map<string, number> {
  const map = new Map<string, number>();
  headerRow.forEach((cell, idx) => {
    const key = toCleanString(cell).toLowerCase();
    if (key) {
      map.set(key, idx);
    }
  });
  return map;
}

function getCellByHeader(
  row: SheetRow,
  headers: Map<string, number>,
  columnName: string
): SheetCell {
  const idx = headers.get(columnName.toLowerCase());
  if (idx === undefined) return undefined;
  return row[idx];
}

function isEmptyRow(row: SheetRow): boolean {
  return row.every((cell) => toCleanString(cell).length === 0);
}

/** Memetakan baris tab `Katalog_Tas` menjadi `CatalogBag[]`. */
export function mapBagRows(rows: readonly SheetRow[]): CatalogBag[] {
  if (rows.length <= 1) return [];
  const headers = buildHeaderIndex(rows[0]);
  const bags: CatalogBag[] = [];

  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i];
    if (!row || isEmptyRow(row)) continue;

    const rowLabel = `Katalog_Tas baris ${i + 1}`;
    const id = toCleanString(getCellByHeader(row, headers, "id"));
    const name = toCleanString(getCellByHeader(row, headers, "nama"));
    const fabric = toCleanString(getCellByHeader(row, headers, "kain"));
    const imageUrl = toCleanString(getCellByHeader(row, headers, "gambar_url"));

    if (!id || !name || !fabric) {
      throw invalidCatalogError(
        `Kolom wajib (id/nama/kain) kosong pada ${rowLabel}.`
      );
    }

    const priceRp = parseRupiahCell(
      getCellByHeader(row, headers, "harga_rp"),
      `${rowLabel} (harga_rp)`
    );
    const status = parseItemStatus(
      getCellByHeader(row, headers, "status"),
      `${rowLabel} (status)`
    );
    const embroideryX = parseCoordinateCell(
      getCellByHeader(row, headers, "embroidery_x"),
      `${rowLabel} (embroidery_x)`
    );
    const embroideryY = parseCoordinateCell(
      getCellByHeader(row, headers, "embroidery_y"),
      `${rowLabel} (embroidery_y)`
    );
    const charmX = parseCoordinateCell(
      getCellByHeader(row, headers, "charm_x"),
      `${rowLabel} (charm_x)`
    );
    const charmY = parseCoordinateCell(
      getCellByHeader(row, headers, "charm_y"),
      `${rowLabel} (charm_y)`
    );

    const hasBisaSulamCol = headers.has("bisa_sulam");
    const embroideryAllowed = hasBisaSulamCol
      ? parseBooleanCell(getCellByHeader(row, headers, "bisa_sulam"), true)
      : undefined;

    bags.push({
      id,
      name,
      fabric,
      priceRp,
      imageUrl,
      status,
      embroideryAnchor: { x: embroideryX, y: embroideryY },
      charmAnchor: { x: charmX, y: charmY },
      ...(embroideryAllowed !== undefined ? { embroideryAllowed } : {}),
    });
  }

  return bags;
}

/** Memetakan baris tab `Katalog_Addon` menjadi `CatalogAddon[]`. */
export function mapAddonRows(rows: readonly SheetRow[]): CatalogAddon[] {
  if (rows.length <= 1) return [];
  const headers = buildHeaderIndex(rows[0]);
  const addons: CatalogAddon[] = [];

  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i];
    if (!row || isEmptyRow(row)) continue;

    const rowLabel = `Katalog_Addon baris ${i + 1}`;
    const id = toCleanString(getCellByHeader(row, headers, "id"));
    const name = toCleanString(getCellByHeader(row, headers, "nama"));
    const overlayUrl = toCleanString(
      getCellByHeader(row, headers, "overlay_url")
    );

    if (!id || !name) {
      throw invalidCatalogError(
        `Kolom wajib (id/nama) kosong pada ${rowLabel}.`
      );
    }

    const category = parseAddonCategory(
      getCellByHeader(row, headers, "kategori"),
      `${rowLabel} (kategori)`
    );
    const priceRp = parseRupiahCell(
      getCellByHeader(row, headers, "harga_rp"),
      `${rowLabel} (harga_rp)`
    );
    const status = parseItemStatus(
      getCellByHeader(row, headers, "status"),
      `${rowLabel} (status)`
    );

    addons.push({
      id,
      category,
      name,
      priceRp,
      overlayUrl,
      status,
    });
  }

  return addons;
}

export interface ParsedStoreSettings {
  whatsappNumber: string;
  embroideryFeeRp: number;
  embroideryEnabled: boolean;
}

/** Memetakan baris key-value tab `Pengaturan`. */
export function mapSettingsRows(
  rows: readonly SheetRow[]
): ParsedStoreSettings {
  const settingsMap = new Map<string, SheetCell>();

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    if (!row || isEmptyRow(row)) continue;
    const key = toCleanString(row[0]).toLowerCase();
    if (!key || key === "key") continue;
    settingsMap.set(key, row[1]);
  }

  const rawWhatsapp = toCleanString(settingsMap.get("whatsapp_number"));
  const whatsappNumber = rawWhatsapp.replace(/[^\d]/g, "");
  if (!whatsappNumber) {
    throw invalidCatalogError(
      "Pengaturan 'whatsapp_number' belum diisi pada tab Pengaturan."
    );
  }

  const rawFee = settingsMap.get("embroidery_fee_rp");
  const embroideryFeeRp =
    rawFee !== undefined && toCleanString(rawFee).length > 0
      ? parseRupiahCell(rawFee, "Pengaturan (embroidery_fee_rp)")
      : 0;

  const embroideryEnabled = parseBooleanCell(
    settingsMap.get("embroidery_enabled"),
    true
  );

  return {
    whatsappNumber,
    embroideryFeeRp,
    embroideryEnabled,
  };
}

/**
 * Menetralkan teks input pengguna agar aman dari spreadsheet formula injection
 * saat ditulis ke Google Sheets (walaupun valueInputOption diset "RAW").
 */
export function sanitizeSheetTextCell(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.length === 0) return "-";
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}
