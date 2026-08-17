import { NextRequest, NextResponse } from "next/server";
import { setInvoiceStatus } from "@/lib/db";
import { InvoiceStatus } from "@/types";

const VALID_STATUSES: InvoiceStatus[] = [
  "MENUNGGU_PEMBAYARAN",
  "MENUNGGU_VERIFIKASI",
  "DIBAYAR",
  "DIPROSES",
  "SELESAI",
  "DIBATALKAN",
];

export async function POST(
  req: NextRequest,
  { params }: { params: { code: string } }
) {
  const secret = req.headers.get("x-admin-secret");
  if (!process.env.ADMIN_SECRET || secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  }

  let body: { status?: string; note?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body tidak valid" }, { status: 400 });
  }

  if (!body.status || !VALID_STATUSES.includes(body.status as InvoiceStatus)) {
    return NextResponse.json({ error: "Status tidak valid" }, { status: 400 });
  }

  const updated = await setInvoiceStatus(
    params.code,
    body.status as InvoiceStatus,
    body.note || "Diperbarui oleh admin"
  );

  if (!updated) {
    return NextResponse.json({ error: "Invoice tidak ditemukan" }, { status: 404 });
  }

  return NextResponse.json({ invoice: updated });
}
