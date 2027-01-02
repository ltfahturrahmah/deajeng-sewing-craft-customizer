/**
 * Route Handler: `GET /api/catalog`
 * Mengambil katalog tas preset, add-on, konfigurasi Sulam Nama, dan nomor WA
 * dari Google Sheets dengan header cache sesuai PRD (60s s-maxage, 300s SWR).
 */

import { NextResponse } from "next/server";
import { CATALOG_CACHE_CONTROL } from "@/lib/config/constants";
import { toApiErrorResponse } from "@/lib/errors/api-error";
import { getCatalog } from "@/lib/services/catalog.service";

export const runtime = "nodejs";

export async function GET(): Promise<NextResponse> {
  try {
    const catalog = await getCatalog();
    return NextResponse.json(catalog, {
      status: 200,
      headers: {
        "Cache-Control": CATALOG_CACHE_CONTROL,
      },
    });
  } catch (err) {
    const { statusCode, body } = toApiErrorResponse(err);
    return NextResponse.json(body, {
      status: statusCode,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }
}
