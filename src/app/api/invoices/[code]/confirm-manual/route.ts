import { NextRequest, NextResponse } from "next/server";
import { getInvoiceByCode, setInvoiceStatus } from "@/lib/db";

export async function POST(
  _req: NextRequest,
  { params }: { params: { code: string } }
) {
  const invoice = await getInvoiceByCode(params.code);
  if (!invoice) {
    return NextResponse.json({ error: "Invoice tidak ditemukan" }, { status: 404 });
  }

  if (invoice.paymentMethod !== "MANUAL") {
    return NextResponse.json(
      { error: "Invoice ini tidak menggunakan metode transfer manual" },
      { status: 400 }
    );
  }

  if (invoice.status !== "MENUNGGU_PEMBAYARAN") {
    return NextResponse.json({ invoice });
  }

  const updated = await setInvoiceStatus(
    invoice.code,
    "MENUNGGU_VERIFIKASI",
    "Pembeli mengonfirmasi telah transfer, menunggu verifikasi admin"
  );

  return NextResponse.json({ invoice: updated });
}
