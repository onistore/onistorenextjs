export type ProductCategory = "allproduk" | "premium" | "cloud" | "suntik";

/** One price tier: qty >= minQty gets `price` per unit. */
export interface PriceTier {
  minQty: number;
  price: number;
}

/** A selectable variant of a product (e.g. "1 Bulan Akun Store"). */
export interface ProductOption {
  value: string;
  label: string;
  tiers: PriceTier[];
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  /** filename inside /public/images */
  image: string;
  description: string[];
  options: ProductOption[];
  /** Show on the homepage "PRODUK POPULER" carousel/grid */
  popular?: boolean;
}

export type InvoiceStatus =
  | "MENUNGGU_PEMBAYARAN"
  | "MENUNGGU_VERIFIKASI"
  | "DIBAYAR"
  | "DIPROSES"
  | "SELESAI"
  | "DIBATALKAN";

export type PaymentMethod = "MIDTRANS" | "MANUAL";

export interface InvoiceHistoryEntry {
  status: InvoiceStatus;
  at: string;
  note?: string;
}

export interface Invoice {
  code: string;
  createdAt: string;
  updatedAt: string;

  productSlug: string;
  productName: string;
  optionValue: string;
  optionLabel: string;
  qty: number;
  unitPrice: number;
  totalPrice: number;

  customerName: string;
  customerContact: string;
  notes?: string;

  status: InvoiceStatus;
  paymentMethod: PaymentMethod;
  paymentUrl?: string;
  midtransOrderId?: string;
  paidAt?: string;

  history: InvoiceHistoryEntry[];
}

export interface CreateOrderInput {
  slug: string;
  optionValue: string;
  qty: number;
  customerName: string;
  customerContact: string;
  notes?: string;
}
