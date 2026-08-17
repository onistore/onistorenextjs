import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug } from "@/data/products";
import { calculatePrice } from "@/lib/pricing";
import { createInvoice, updateInvoice } from "@/lib/db";
import { createMidtransTransaction, isMidtransConfigured } from "@/lib/payment";
import { CreateOrderInput, Invoice } from "@/types";

export async function POST(req: NextRequest) {
  let body: CreateOrderInput;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body tidak valid" }, { status: 400 });
  }

  const { slug, optionValue, qty, customerName, customerContact, notes } = body;

  if (!slug || !optionValue || !customerName?.trim() || !customerContact?.trim()) {
    return NextResponse.json({ error: "Data pesanan belum lengkap" }, { status: 400 });
  }

  const product = getProductBySlug(slug);
  if (!product) {
    return NextResponse.json({ error: "Produk tidak ditemukan" }, { status: 404 });
  }

  const option = product.options.find((o) => o.value === optionValue);
  if (!option) {
    return NextResponse.json({ error: "Varian produk tidak valid" }, { status: 400 });
  }

  const safeQty = Number(qty);
  if (!Number.isFinite(safeQty) || safeQty < 1) {
    return NextResponse.json({ error: "Jumlah tidak valid" }, { status: 400 });
  }

  const { unitPrice, totalPrice } = calculatePrice(option, safeQty);
  const midtransEnabled = isMidtransConfigured();

  const invoiceBase: Omit<Invoice, "code" | "createdAt" | "updatedAt" | "history"> = {
    productSlug: product.slug,
    productName: product.name,
    optionValue: option.value,
    optionLabel: option.label,
    qty: safeQty,
    unitPrice,
    totalPrice,
    customerName: customerName.trim(),
    customerContact: customerContact.trim(),
    notes: notes?.trim() || undefined,
    status: "MENUNGGU_PEMBAYARAN",
    paymentMethod: midtransEnabled ? "MIDTRANS" : "MANUAL",
  };

  let invoice = await createInvoice(invoiceBase);

  if (midtransEnabled) {
    try {
      const tx = await createMidtransTransaction(invoice);
      const updated = await updateInvoice(invoice.code, (inv) => ({
        ...inv,
        paymentUrl: tx.redirectUrl,
        midtransOrderId: inv.code,
      }));
      if (updated) invoice = updated;
    } catch (err) {
      // Fall back to manual transfer if Midtrans errors out, so checkout
      // never gets stuck for the customer.
      const updated = await updateInvoice(invoice.code, (inv) => ({
        ...inv,
        paymentMethod: "MANUAL",
      }));
      if (updated) invoice = updated;
      console.error("Midtrans error, falling back to manual:", err);
    }
  }

  return NextResponse.json({ invoice }, { status: 201 });
}
