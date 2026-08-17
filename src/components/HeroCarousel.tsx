"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroCarousel({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 3500);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <div className="swiper">
      <Image
        src={images[index]}
        alt="ONISTORE"
        width={1200}
        height={400}
        style={{ width: "100%", height: "auto", display: "block" }}
        priority
      />
      <div className="swiper-pagination">
        {images.map((_, i) => (
          <button
            key={i}
            aria-label={`Slide ${i + 1}`}
            className={
              "swiper-pagination-bullet" +
              (i === index ? " swiper-pagination-bullet-active" : "")
            }
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
