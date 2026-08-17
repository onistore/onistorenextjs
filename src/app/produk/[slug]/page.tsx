import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import BuyPanel from "@/components/BuyPanel";
import { getAllProducts, getProductBySlug } from "@/data/products";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProductBySlug(params.slug);
  return { title: product ? `${product.name} - ONISTORE` : "ONISTORE" };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <div className="product-container">
      <div className="product-section">
        <div className="left-content">
          <Image
            src={`/images/${product.image}`}
            alt={product.name}
            width={500}
            height={500}
            className="product-image"
          />
        </div>

        <BuyPanel product={product} />
      </div>

      <div className="description">
        <h3>Deskripsi Produk</h3>
        <ul>
          {product.description.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
