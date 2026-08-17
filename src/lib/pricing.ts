import { ProductOption } from "@/types";

export interface PriceResult {
  unitPrice: number;
  totalPrice: number;
  isGrosir: boolean;
}

/**
 * Same logic as the original site's `updateHarga()`: walk the tier list in
 * order and keep the last tier whose `minQty` is <= the chosen quantity.
 */
export function calculatePrice(option: ProductOption, qty: number): PriceResult {
  const safeQty = Number.isFinite(qty) && qty > 0 ? Math.floor(qty) : 1;

  let unitPrice = option.tiers[0]?.price ?? 0;
  for (const tier of option.tiers) {
    if (safeQty >= tier.minQty) {
      unitPrice = tier.price;
    }
  }

  return {
    unitPrice,
    totalPrice: unitPrice * safeQty,
    isGrosir: safeQty >= 10,
  };
}

export function formatRupiah(value: number): string {
  return `Rp${new Intl.NumberFormat("id-ID").format(value)}`;
}
