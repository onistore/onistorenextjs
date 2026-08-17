import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import { getProductsByCategory } from "@/data/products";

export const metadata: Metadata = { title: "ONISTORE - App Premium" };

export default function PremiumPage() {
  return (
    <>
      <h2 className="page-heading">App Premium</h2>
      <ProductGrid products={getProductsByCategory("premium")} showSearch />
    </>
  );
}
