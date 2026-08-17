import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import { getProductsByCategory } from "@/data/products";

export const metadata: Metadata = { title: "ONISTORE - Cloud" };

export default function CloudPage() {
  return (
    <>
      <h2 className="page-heading">Cloud</h2>
      <ProductGrid products={getProductsByCategory("cloud")} showSearch />
    </>
  );
}
