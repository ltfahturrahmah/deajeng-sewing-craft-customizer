/**
 * Route Handler: `POST /api/orders`
 * Memvalidasi pesanan, menghitung ulang harga di server, membuat Order ID,
 * dan mencatat pesanan ke tab `Pesanan` di Google Sheets.
 */

import { NextResponse } from "next/server";
import { AppError, toApiErrorResponse } from "@/lib/errors/api-error";
import { createOrder } from "@/lib/services/order.service";

export const runtime = "nodejs";

export async function POST(request: Request): Promise<NextResponse> {
  try {
    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      throw new AppError({
        code: "VALIDATION_ERROR",
        statusCode: 400,
        message: "Body request harus berupa JSON yang valid.",
      });
    }

    const created = await createOrder(payload);
    return NextResponse.json(created, {
      status: 201,
      headers: {
        "Cache-Control": "no-store",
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
