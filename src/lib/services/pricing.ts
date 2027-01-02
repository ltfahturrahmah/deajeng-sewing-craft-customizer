/**
 * Modul logika perhitungan harga murni (server-side) dan format Rupiah.
 *
 * Acuan: PRD FR-5
 * totalPrice = baseBagPrice
 *            + sum(selectedAddonPrices)
 *            + (embroideryEnabled && embroideryText.trim().length > 0 ? embroideryFee : 0)
 *
 * Tidak menggunakan harga hardcode dan tidak mempercayai total dari frontend.
 */

import type {
  CatalogAddon,
  CatalogBag,
  EmbroideryConfig,
  OrderEmbroideryInput,
} from "@/types/api";

/** Input kalkulasi harga berdasarkan data katalog resmi dan pilihan pesanan. */
export interface CalculateOrderTotalInput {
  bag: Pick<CatalogBag, "priceRp">;
  addons: ReadonlyArray<Pick<CatalogAddon, "priceRp">>;
  embroideryConfig: Pick<EmbroideryConfig, "enabled" | "feeRp">;
  embroideryInput?: Pick<OrderEmbroideryInput, "enabled" | "text">;
}

/** Rincian komponen harga hasil perhitungan server-side. */
export interface OrderPriceBreakdown {
  baseBagPriceRp: number;
  addonsTotalRp: number;
  embroideryFeeRp: number;
  totalEstimasiRp: number;
}

/**
 * Memastikan nominal harga adalah bilangan bulat aman JavaScript
 * (bukan NaN, Infinity, desimal, atau melebihi Number.MAX_SAFE_INTEGER)
 * dan tidak bernilai negatif.
 */
function assertValidPriceRp(value: number, label: string): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value)) {
    throw new RangeError(
      `Harga tidak valid untuk ${label}: nilai harus berupa bilangan bulat aman (tanpa desimal, NaN, atau Infinity).`
    );
  }
  if (value < 0) {
    throw new RangeError(
      `Harga tidak valid untuk ${label}: nilai tidak boleh negatif.`
    );
  }
  return value;
}

/** Menentukan apakah biaya Sulam Nama dikenakan sesuai aturan FR-5. */
export function isEmbroideryChargeable(
  embroideryConfig: Pick<EmbroideryConfig, "enabled">,
  embroideryInput?: Pick<OrderEmbroideryInput, "enabled" | "text">
): boolean {
  if (!embroideryConfig.enabled || !embroideryInput?.enabled) {
    return false;
  }
  return embroideryInput.text.trim().length > 0;
}

/** Menghitung rincian komponen harga pesanan dari data resmi katalog. */
export function calculateOrderPriceBreakdown(
  input: CalculateOrderTotalInput
): OrderPriceBreakdown {
  const baseBagPriceRp = assertValidPriceRp(input.bag.priceRp, "tas preset");

  let addonsTotalRp = 0;
  for (let i = 0; i < input.addons.length; i += 1) {
    const addonPriceRp = assertValidPriceRp(
      input.addons[i].priceRp,
      `add-on indeks ${i}`
    );
    addonsTotalRp = assertValidPriceRp(
      addonsTotalRp + addonPriceRp,
      `akumulasi add-on indeks ${i}`
    );
  }

  const embroideryFeeRp = isEmbroideryChargeable(
    input.embroideryConfig,
    input.embroideryInput
  )
    ? assertValidPriceRp(input.embroideryConfig.feeRp, "biaya Sulam Nama")
    : 0;

  const totalEstimasiRp = assertValidPriceRp(
    baseBagPriceRp + addonsTotalRp + embroideryFeeRp,
    "total estimasi"
  );

  return {
    baseBagPriceRp,
    addonsTotalRp,
    embroideryFeeRp,
    totalEstimasiRp,
  };
}

/** Menghitung total estimasi harga pesanan dalam Rupiah (angka murni). */
export function calculateOrderTotalRp(
  input: CalculateOrderTotalInput
): number {
  return calculateOrderPriceBreakdown(input).totalEstimasiRp;
}

/**
 * Memformat angka Rupiah ke format tampilan PRD: `Rp X.XXX.XXX`
 * (pemisah ribuan titik, tanpa desimal).
 */
export function formatRupiah(amountRp: number): string {
  const safeAmount = assertValidPriceRp(amountRp, "format Rupiah");
  const formattedDigits = safeAmount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp ${formattedDigits}`;
}
