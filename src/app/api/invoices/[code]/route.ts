import { NextRequest, NextResponse } from "next/server";
import { getInvoiceByCode } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: { code: string } }
) {
  const invoice = await getInvoiceByCode(params.code);
  if (!invoice) {
    return NextResponse.json({ error: "Invoice tidak ditemukan" }, { status: 404 });
  }
  return NextResponse.json({ invoice });
}
