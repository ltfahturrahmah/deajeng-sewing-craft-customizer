/**
 * Service layer untuk validasi bisnis, kalkulasi harga server-side,
 * dan pencatatan pesanan (`POST /api/orders`).
 */

import { AppError } from "@/lib/errors/api-error";
import { fetchCatalogFromSheets } from "@/lib/google-sheets/catalog.repository";
import {
  appendOrderToSheets,
  type OrderRecordToPersist,
  type PersistedOrderResult,
} from "@/lib/google-sheets/orders.repository";
import {
  calculateOrderPriceBreakdown,
  formatRupiah,
  isEmbroideryChargeable,
} from "@/lib/services/pricing";
import { validateCreateOrderRequest } from "@/lib/validators/order.schema";
import type {
  CatalogAddon,
  CatalogResponse,
  CreateOrderResponse,
} from "@/types/api";

export interface OrderServiceDeps {
  fetchCatalog?: () => Promise<CatalogResponse>;
  persistOrder?: (
    record: OrderRecordToPersist
  ) => Promise<PersistedOrderResult>;
}

/**
 * Menangani pembuatan pesanan custom bag secara penuh di server:
 * 1. Validasi payload dasar (`CreateOrderRequest`).
 * 2. Ambil katalog resmi dari Google Sheets.
 * 3. Validasi keberadaan & status stok tas dan seluruh add-on.
 * 4. Terapkan aturan maksimal 1 add-on kategori `strap` (mutual exclusion).
 * 5. Validasi kelayakan, batas karakter, dan warna benang Sulam Nama.
 * 6. Hitung ulang total harga server-side (`pricing.ts`).
 * 7. Catat pesanan ke tab `Pesanan` dengan status `Menunggu Konfirmasi WA`.
 */
export async function createOrder(
  rawPayload: unknown,
  deps: OrderServiceDeps = {}
): Promise<CreateOrderResponse> {
  const validation = validateCreateOrderRequest(rawPayload);
  if (!validation.ok) {
    throw new AppError({
      code: "VALIDATION_ERROR",
      statusCode: 400,
      message: validation.message,
      fieldErrors: validation.fieldErrors,
    });
  }

  const orderInput = validation.data;
  const fetchCatalog = deps.fetchCatalog ?? (() => fetchCatalogFromSheets());
  const persistOrder = deps.persistOrder ?? ((rec) => appendOrderToSheets(rec));

  const catalog = await fetchCatalog();

  // Validasi tas preset
  const selectedBag = catalog.bags.find((bag) => bag.id === orderInput.bagId);
  if (!selectedBag) {
    throw new AppError({
      code: "INVALID_ITEM",
      statusCode: 422,
      message: `Tas preset '${orderInput.bagId}' tidak ditemukan di katalog.`,
      fieldErrors: { bagId: "Tas preset yang dipilih tidak tersedia." },
    });
  }
  if (selectedBag.status !== "Tersedia") {
    throw new AppError({
      code: "ITEM_OUT_OF_STOCK",
      statusCode: 409,
      message: `Tas '${selectedBag.name}' sedang habis dan tidak dapat dipesan.`,
      fieldErrors: { bagId: "Tas yang dipilih sedang habis." },
    });
  }

  // Validasi add-on (keberadaan, stok, dan maksimal 1 strap)
  const addonById = new Map<string, CatalogAddon>(
    catalog.addons.map((addon) => [addon.id, addon])
  );
  const selectedAddons: CatalogAddon[] = [];
  let selectedStrapCount = 0;

  for (const addonId of orderInput.addonIds) {
    const addon = addonById.get(addonId);
    if (!addon) {
      throw new AppError({
        code: "INVALID_ITEM",
        statusCode: 422,
        message: `Add-on '${addonId}' tidak ditemukan di katalog.`,
        fieldErrors: { addonIds: `Add-on '${addonId}' tidak valid.` },
      });
    }
    if (addon.status !== "Tersedia") {
      throw new AppError({
        code: "ITEM_OUT_OF_STOCK",
        statusCode: 409,
        message: `Add-on '${addon.name}' sedang habis dan tidak dapat dipilih.`,
        fieldErrors: { addonIds: `Add-on '${addon.name}' sedang habis.` },
      });
    }
    if (addon.category === "strap") {
      selectedStrapCount += 1;
      if (selectedStrapCount > 1) {
        throw new AppError({
          code: "INVALID_ADDON_SELECTION",
          statusCode: 422,
          message:
            "Hanya dapat memilih maksimal 1 handle/strap dalam satu pesanan.",
          fieldErrors: {
            addonIds: "Pilih maksimal 1 add-on kategori handle/strap.",
          },
        });
      }
    }
    selectedAddons.push(addon);
  }

  // Validasi aturan Sulam Nama terhadap konfigurasi resmi katalog
  const embroideryActive = isEmbroideryChargeable(
    catalog.embroidery,
    orderInput.embroidery
  );
  let embroideryText = "-";
  let embroideryThreadLabel = "-";

  if (orderInput.embroidery?.enabled) {
    const trimmedText = orderInput.embroidery.text.trim();
    if (trimmedText.length > 0) {
      if (!catalog.embroidery.enabled) {
        throw new AppError({
          code: "VALIDATION_ERROR",
          statusCode: 422,
          message: "Layanan Sulam Nama saat ini sedang tidak tersedia.",
          fieldErrors: {
            "embroidery.enabled": "Layanan Sulam Nama sedang dinonaktifkan.",
          },
        });
      }
      if (selectedBag.embroideryAllowed === false) {
        throw new AppError({
          code: "VALIDATION_ERROR",
          statusCode: 422,
          message: `Model '${selectedBag.name}' tidak mendukung Sulam Nama.`,
          fieldErrors: {
            "embroidery.enabled": "Tas ini tidak mendukung Sulam Nama.",
          },
        });
      }
      if (trimmedText.length > catalog.embroidery.maxLength) {
        throw new AppError({
          code: "VALIDATION_ERROR",
          statusCode: 400,
          message: `Teks Sulam Nama maksimal ${catalog.embroidery.maxLength} karakter.`,
          fieldErrors: {
            "embroidery.text": `Maksimal ${catalog.embroidery.maxLength} karakter.`,
          },
        });
      }

      const threadOption = catalog.embroidery.threadColors.find(
        (color) => color.id === orderInput.embroidery?.threadColorId
      );
      if (!threadOption) {
        throw new AppError({
          code: "VALIDATION_ERROR",
          statusCode: 400,
          message: "Pilihan warna benang Sulam Nama tidak tersedia.",
          fieldErrors: {
            "embroidery.threadColorId": "Pilih warna benang yang tersedia.",
          },
        });
      }

      if (embroideryActive) {
        embroideryText = trimmedText;
        embroideryThreadLabel = threadOption.label;
      }
    }
  }

  // Kalkulasi ulang total harga resmi di server
  const breakdown = calculateOrderPriceBreakdown({
    bag: selectedBag,
    addons: selectedAddons,
    embroideryConfig: catalog.embroidery,
    embroideryInput: orderInput.embroidery,
  });

  const addonSummary =
    selectedAddons.length > 0
      ? selectedAddons
          .map((addon) => `${addon.name} (${formatRupiah(addon.priceRp)})`)
          .join(", ")
      : "-";

  const persisted = await persistOrder({
    customerName: orderInput.customerName,
    customerAddress: orderInput.customerAddress,
    notes: orderInput.notes,
    bagLabel: `${selectedBag.name} (${formatRupiah(selectedBag.priceRp)})`,
    addonSummary,
    embroideryText,
    embroideryThreadLabel,
    totalEstimasiRp: breakdown.totalEstimasiRp,
  });

  return {
    orderId: persisted.orderId,
    status: persisted.status,
    totalEstimasiRp: breakdown.totalEstimasiRp,
    createdAt: persisted.createdAt,
  };
}
