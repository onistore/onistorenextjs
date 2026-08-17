import { NextRequest, NextResponse } from "next/server";
import { getInvoiceByMidtransOrderId, setInvoiceStatus } from "@/lib/db";
import {
  MidtransNotification,
  mapMidtransStatus,
  verifyMidtransSignature,
} from "@/lib/payment";

export async function POST(req: NextRequest) {
  let notif: MidtransNotification;
  try {
    notif = await req.json();
  } catch {
    return NextResponse.json({ error: "Body tidak valid" }, { status: 400 });
  }

  if (!verifyMidtransSignature(notif)) {
    return NextResponse.json({ error: "Signature tidak valid" }, { status: 403 });
  }

  const invoice = await getInvoiceByMidtransOrderId(notif.order_id);
  if (!invoice) {
    return NextResponse.json({ error: "Invoice tidak ditemukan" }, { status: 404 });
  }

  const status = mapMidtransStatus(notif.transaction_status, notif.fraud_status);
  await setInvoiceStatus(
    invoice.code,
    status,
    `Notifikasi Midtrans: ${notif.transaction_status}`
  );

  return NextResponse.json({ ok: true });
}
