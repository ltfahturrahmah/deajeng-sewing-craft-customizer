/**
 * Kontrak tipe data API untuk komunikasi frontend dan backend
 * De Ajeng Sewing Craft — Interactive Bag Customizer & Cash Register (MVP v1).
 *
 * Acuan:
 * - docs/tasks/prd-interactive-bag-customizer.md
 * - docs/tasks/mvp-scope-interactive-bag-customizer.md
 * - docs/tasks/client-kickoff-checklist-deajeng.md
 */

/** Status ketersediaan item pada katalog Google Sheets. */
export type ItemStatus = "Tersedia" | "Habis";

/**
 * Kategori add-on:
 * - "charm": Charm & Tassel (dapat dipilih lebih dari satu)
 * - "strap": Handle / Strap (saling menggantikan / mutual exclusion)
 */
export type AddonCategory = "charm" | "strap";

/** Pilihan warna benang Sulam Nama sesuai PRD & MVP. */
export type ThreadColorId = "emas" | "ivory" | "maroon";

/** Status awal pesanan yang dicatat ke tab `Pesanan`. */
export type OrderStatus = "Menunggu Konfirmasi WA";

/** Koordinat posisi overlay pada stage tas (dipetakan dari kolom *_x, *_y). */
export interface OverlayPoint {
  x: number;
  y: number;
}

/** Opsi warna benang untuk Sulam Nama. */
export interface EmbroideryThreadOption {
  id: ThreadColorId;
  label: string;
  hex: string;
}

/** Struktur data satu tas preset dari tab `Katalog_Tas`. */
export interface CatalogBag {
  id: string;
  name: string;
  fabric: string;
  priceRp: number;
  imageUrl: string;
  status: ItemStatus;
  embroideryAnchor: OverlayPoint;
  charmAnchor: OverlayPoint;
  /** Opsional: dipetakan dari `bisa_sulam` jika kolom tersebut dikonfirmasi. */
  embroideryAllowed?: boolean;
}

/** Struktur data satu add-on dari tab `Katalog_Addon`. */
export interface CatalogAddon {
  id: string;
  category: AddonCategory;
  name: string;
  priceRp: number;
  overlayUrl: string;
  status: ItemStatus;
}

/** Pengaturan fitur Sulam Nama dari tab `Pengaturan` / konfigurasi MVP. */
export interface EmbroideryConfig {
  enabled: boolean;
  feeRp: number;
  maxLength: number;
  threadColors: EmbroideryThreadOption[];
}

/** Pengaturan toko dari tab `Pengaturan`. */
export interface StoreConfig {
  whatsappNumber: string;
}

/** Response sukses untuk `GET /api/catalog`. */
export interface CatalogResponse {
  bags: CatalogBag[];
  addons: CatalogAddon[];
  embroidery: EmbroideryConfig;
  store: StoreConfig;
  fetchedAt: string;
}

/** Pilihan Sulam Nama pada payload pesanan. */
export interface OrderEmbroideryInput {
  enabled: boolean;
  text: string;
  threadColorId: ThreadColorId;
}

/** Request payload untuk `POST /api/orders`. */
export interface CreateOrderRequest {
  customerName: string;
  customerAddress: string;
  notes?: string;
  bagId: string;
  addonIds: string[];
  embroidery?: OrderEmbroideryInput;
}

/** Response sukses (`201 Created`) untuk `POST /api/orders`. */
export interface CreateOrderResponse {
  orderId: string;
  status: OrderStatus;
  totalEstimasiRp: number;
  createdAt: string;
}

/** Kode error terstandar dari endpoint API backend. */
export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "INVALID_ITEM"
  | "ITEM_OUT_OF_STOCK"
  | "INVALID_ADDON_SELECTION"
  | "CATALOG_UNAVAILABLE"
  | "ORDER_LOG_FAILED"
  | "TIMEOUT"
  | "INTERNAL_ERROR";

/** Peta pesan error validasi per field (Bahasa Indonesia). */
export type ApiFieldErrors = Record<string, string>;

/** Detail error pada response API. */
export interface ApiErrorDetail {
  code: ApiErrorCode;
  message: string;
  fieldErrors?: ApiFieldErrors;
}

/** Struktur response error konsisten untuk seluruh endpoint API. */
export interface ApiErrorResponse {
  error: ApiErrorDetail;
}
