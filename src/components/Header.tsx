"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <h1 className="logo">
        <Link href="/">ONISTORE</Link>
      </h1>
      <div className="menu-toggle" onClick={() => setOpen((v) => !v)}>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <nav>
        <ul id="navLinks" className={open ? "show" : ""}>
          <li>
            <Link href="/allproduk" onClick={() => setOpen(false)}>
              All Produk
            </Link>
          </li>
          <li>
            <Link href="/premium" onClick={() => setOpen(false)}>
              App Premium
            </Link>
          </li>
          <li>
            <Link href="/cloud" onClick={() => setOpen(false)}>
              Cloud
            </Link>
          </li>
          <li>
            <Link href="/suntik" onClick={() => setOpen(false)}>
              Suntik Sosmed
            </Link>
          </li>
          <li>
            <Link href="/lacak-invoice" onClick={() => setOpen(false)}>
              Lacak Invoice
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
