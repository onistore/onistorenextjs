import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import { getAllProducts } from "@/data/products";

export const metadata: Metadata = { title: "ONISTORE - All Produk" };

export default function AllProdukPage() {
  return (
    <>
      <h2 className="page-heading">All Produk</h2>
      <ProductGrid products={getAllProducts()} showSearch />
    </>
  );
}
