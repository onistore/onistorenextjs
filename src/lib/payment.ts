import crypto from "crypto";
import { Invoice } from "@/types";

export function isMidtransConfigured(): boolean {
  return Boolean(process.env.MIDTRANS_SERVER_KEY);
}

function midtransBaseUrl(): string {
  const isProd = process.env.MIDTRANS_IS_PRODUCTION === "true";
  return isProd
    ? "https://app.midtrans.com/snap/v1/transactions"
    : "https://app.sandbox.midtrans.com/snap/v1/transactions";
}

export interface MidtransTransaction {
  token: string;
  redirectUrl: string;
}

/**
 * Creates a Midtrans Snap transaction via their REST API (no SDK dependency
 * needed). Requires MIDTRANS_SERVER_KEY to be set in the environment.
 */
export async function createMidtransTransaction(invoice: Invoice): Promise<MidtransTransaction> {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) {
    throw new Error("MIDTRANS_SERVER_KEY belum diatur");
  }

  const auth = Buffer.from(`${serverKey}:`).toString("base64");

  const res = await fetch(midtransBaseUrl(), {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Basic ${auth}`,
    },
    body: JSON.stringify({
      transaction_details: {
        order_id: invoice.code,
        gross_amount: invoice.totalPrice,
      },
      customer_details: {
        first_name: invoice.customerName,
        phone: invoice.customerContact,
      },
      item_details: [
        {
          id: invoice.productSlug,
          price: invoice.unitPrice,
          quantity: invoice.qty,
          name: `${invoice.productName} - ${invoice.optionLabel}`.slice(0, 50),
        },
      ],
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Gagal membuat transaksi Midtrans (${res.status}): ${body}`);
  }

  const json = (await res.json()) as { token: string; redirect_url: string };
  return { token: json.token, redirectUrl: json.redirect_url };
}

export interface MidtransNotification {
  order_id: string;
  status_code: string;
  gross_amount: string;
  signature_key: string;
  transaction_status: string;
  fraud_status?: string;
}

export function verifyMidtransSignature(notif: MidtransNotification): boolean {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) return false;

  const expected = crypto
    .createHash("sha512")
    .update(notif.order_id + notif.status_code + notif.gross_amount + serverKey)
    .digest("hex");

  return expected === notif.signature_key;
}

/**
 * Maps a Midtrans `transaction_status` (+ optional fraud_status) to our
 * internal invoice status.
 */
export function mapMidtransStatus(
  transactionStatus: string,
  fraudStatus?: string
): "DIBAYAR" | "MENUNGGU_PEMBAYARAN" | "DIBATALKAN" {
  if (transactionStatus === "capture") {
    return fraudStatus === "challenge" ? "MENUNGGU_PEMBAYARAN" : "DIBAYAR";
  }
  if (transactionStatus === "settlement") return "DIBAYAR";
  if (["cancel", "deny", "expire", "failure"].includes(transactionStatus)) {
    return "DIBATALKAN";
  }
  return "MENUNGGU_PEMBAYARAN";
}

export function manualPaymentInfo() {
  return {
    bankName: process.env.NEXT_PUBLIC_BANK_NAME || "Bank Jago",
    accountNumber: process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER || "1234567890",
    accountName: process.env.NEXT_PUBLIC_BANK_ACCOUNT_NAME || "ONISTORE",
    qrisImageUrl: process.env.NEXT_PUBLIC_QRIS_IMAGE_URL || "",
  };
}
