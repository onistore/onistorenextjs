import { NextRequest, NextResponse } from "next/server";
import { findInvoices, listAllInvoices } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query");
  const secret = req.headers.get("x-admin-secret");

  // Admin dashboard: list every invoice.
  if (!query) {
    if (!process.env.ADMIN_SECRET || secret !== process.env.ADMIN_SECRET) {
      return NextResponse.json({ error: "query wajib diisi" }, { status: 400 });
    }
    const invoices = await listAllInvoices();
    return NextResponse.json({ invoices });
  }

  // Public invoice tracker: search by invoice code or contact (WA number/email).
  if (query.trim().length < 3) {
    return NextResponse.json(
      { error: "Masukkan minimal 3 karakter" },
      { status: 400 }
    );
  }

  const invoices = await findInvoices(query);
  return NextResponse.json({ invoices });
}
