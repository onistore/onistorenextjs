import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import { getProductsByCategory } from "@/data/products";

export const metadata: Metadata = { title: "ONISTORE - Suntik Sosmed" };

export default function SuntikPage() {
  return (
    <>
      <h2 className="page-heading">Suntik Sosmed</h2>
      <ProductGrid products={getProductsByCategory("suntik")} showSearch />
    </>
  );
}
