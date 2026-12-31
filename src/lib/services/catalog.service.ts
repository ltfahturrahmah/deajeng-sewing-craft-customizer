/**
 * Service layer untuk pengambilan katalog (`GET /api/catalog`).
 */

import { fetchCatalogFromSheets } from "@/lib/google-sheets/catalog.repository";
import type { CatalogResponse } from "@/types/api";

export interface CatalogServiceDeps {
  fetchCatalog?: () => Promise<CatalogResponse>;
}

/** Mengambil katalog lengkap untuk response `GET /api/catalog`. */
export async function getCatalog(
  deps: CatalogServiceDeps = {}
): Promise<CatalogResponse> {
  const fetchCatalog = deps.fetchCatalog ?? (() => fetchCatalogFromSheets());
  return fetchCatalog();
}
