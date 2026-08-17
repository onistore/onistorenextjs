import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import { getPopularProducts } from "@/data/products";

export default function HomePage() {
  const popular = getPopularProducts();

  return (
    <>
      <div className="hero">
        <h2 style={{ textAlign: "center" }}>Selamat Datang di ONISTORE</h2>
      </div>

      <HeroCarousel
        images={["/images/logo-store.png", "/images/logo-store.png", "/images/logo-store.png"]}
      />

      <div className="popular">
        <p className="title">PRODUK POPULER KAMI</p>

        <div className="container">
          {popular.map((p) => (
            <Link key={p.slug} href={`/produk/${p.slug}`}>
              <div className="card" data-name={p.name}>
                <Image
                  src={`/images/${p.image}`}
                  alt={p.name}
                  width={200}
                  height={200}
                  style={{ width: "100%", height: "auto" }}
                />
                <h3>{p.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
