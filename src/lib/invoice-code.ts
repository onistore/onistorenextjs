import { randomBytes } from "crypto";

/** e.g. ONI-20260817-8F3K1Q */
export function generateInvoiceCode(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const random = randomBytes(4)
    .toString("hex")
    .toUpperCase()
    .slice(0, 6);
  return `ONI-${y}${m}${d}-${random}`;
}
