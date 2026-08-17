"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Product } from "@/types";

export default function ProductGrid({
  products,
  showSearch = false,
}: {
  products: Product[];
  showSearch?: boolean;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return products;
    const q = query.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, query]);

  return (
    <>
      {showSearch && (
        <div className="search-box">
          <input
            type="text"
            placeholder="Cari produk..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      )}

      <div className="container">
        {filtered.map((p) => (
          <Link key={p.slug} href={`/produk/${p.slug}`}>
            <div className="card" data-name={p.name}>
              <Image
                src={`/images/${p.image}`}
                alt={p.name}
                width={200}
                height={200}
                style={{ width: "100%", height: "auto" }}
              />
              <h4>{p.name}</h4>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="empty-state">Produk tidak ditemukan.</p>
      )}
    </>
  );
}
