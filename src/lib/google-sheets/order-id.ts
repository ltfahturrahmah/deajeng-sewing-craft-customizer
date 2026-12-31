/**
 * Generator Order ID berformat PRD: `DAJ-YYYYMMDD-XXX` (tanggal WIB / UTC+7).
 *
 * CATATAN KONKURENSI PENTING:
 * Google Sheets API v4 tidak memiliki transaksi atomik maupun unique constraint.
 * Modul ini:
 * 1. Menghitung nomor urut tertinggi untuk hari tersebut dari tab `Pesanan`.
 * 2. Menyediakan mutex in-process untuk menyerialkan request dalam 1 instance server.
 * Namun pada deployment serverless multi-instance (mis. Vercel dengan banyak cold/hot
 * instance bersamaan), keunikan lintas-instance 100% TIDAK dapat dijamin oleh Google
 * Sheets saja tanpa penyimpanan atomik eksternal (Redis/Postgres).
 */

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

/** Memformat tanggal ke `YYYYMMDD` berdasarkan zona waktu WIB (UTC+7). */
export function formatOrderDatePartWib(date: Date = new Date()): string {
  const wibTime = new Date(date.getTime() + WIB_OFFSET_MS);
  const year = wibTime.getUTCFullYear();
  const month = String(wibTime.getUTCMonth() + 1).padStart(2, "0");
  const day = String(wibTime.getUTCDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

/**
 * Menghasilkan Order ID berikutnya dengan format `DAJ-YYYYMMDD-XXX`
 * berdasarkan daftar Order ID yang sudah tercatat di tab `Pesanan`.
 */
export function generateNextOrderId(
  existingOrderIds: readonly string[],
  date: Date = new Date()
): string {
  const datePart = formatOrderDatePartWib(date);
  const prefix = `DAJ-${datePart}-`;
  let maxSequence = 0;

  for (const rawId of existingOrderIds) {
    if (typeof rawId !== "string") continue;
    const id = rawId.trim();
    if (!id.startsWith(prefix)) continue;

    const suffix = id.slice(prefix.length);
    if (!/^\d+$/.test(suffix)) continue;

    const parsed = Number(suffix);
    if (Number.isSafeInteger(parsed) && parsed > maxSequence) {
      maxSequence = parsed;
    }
  }

  const nextSequence = maxSequence + 1;
  return `${prefix}${String(nextSequence).padStart(3, "0")}`;
}

/**
 * Mutex sederhana in-process untuk menyerialkan proses baca-ID + append
 * dalam satu instance Node.js agar mengurangi risiko race condition.
 */
let orderWriteQueue: Promise<void> = Promise.resolve();

export async function runInOrderWriteQueue<T>(
  task: () => Promise<T>
): Promise<T> {
  const previous = orderWriteQueue;
  let release: () => void = () => {};
  orderWriteQueue = new Promise<void>((resolve) => {
    release = resolve;
  });

  await previous;
  try {
    return await task();
  } finally {
    release();
  }
}
