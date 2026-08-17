"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Invoice } from "@/types";
import { formatRupiah } from "@/lib/pricing";
import StatusBadge from "@/components/StatusBadge";

export default function LacakInvoicePage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Invoice[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (query.trim().length < 3) {
      setError("Masukkan minimal 3 karakter (kode invoice atau nomor WA).");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/invoices?query=${encodeURIComponent(query.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mencari invoice.");
        setResults(null);
      } else {
        setResults(data.invoices);
      }
    } catch {
      setError("Terjadi kesalahan jaringan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="tracker-container">
      <h2 className="page-heading" style={{ padding: 0, marginBottom: 8 }}>
        Lacak Invoice
      </h2>
      <p style={{ color: "#94a3b8", marginBottom: 20 }}>
        Masukkan kode invoice (contoh: ONI-20260817-8F3K1Q) atau nomor
        WhatsApp yang kamu gunakan saat memesan.
      </p>

      <form className="tracker-form" onSubmit={handleSearch}>
        <input
          className="text-input"
          style={{ marginBottom: 0 }}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Kode invoice / nomor WhatsApp"
        />
        <button className="buy-button" style={{ width: "auto" }} disabled={loading}>
          {loading ? "Mencari..." : "Cari"}
        </button>
      </form>

      {error && <p className="form-error">{error}</p>}

      {results !== null && results.length === 0 && !error && (
        <p className="empty-state">Tidak ada invoice yang cocok.</p>
      )}

      {results?.map((inv) => (
        <Link key={inv.code} href={`/invoice/${inv.code}`}>
          <div className="tracker-result-card">
            <div>
              <strong>{inv.code}</strong>
              <div style={{ color: "#94a3b8", fontSize: 13 }}>
                {inv.productName} &middot; {inv.optionLabel} &middot; {inv.qty}x
              </div>
              <div style={{ color: "#22c55e", fontWeight: 600 }}>
                {formatRupiah(inv.totalPrice)}
              </div>
            </div>
            <StatusBadge status={inv.status} />
          </div>
        </Link>
      ))}
    </div>
  );
}
