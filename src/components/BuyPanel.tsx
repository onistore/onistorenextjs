"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/types";
import { calculatePrice, formatRupiah } from "@/lib/pricing";

export default function BuyPanel({ product }: { product: Product }) {
  const router = useRouter();
  const [optionValue, setOptionValue] = useState(product.options[0]?.value ?? "");
  const [qty, setQty] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedOption = useMemo(
    () => product.options.find((o) => o.value === optionValue) ?? product.options[0],
    [product.options, optionValue]
  );

  const { unitPrice, totalPrice, isGrosir } = useMemo(
    () => calculatePrice(selectedOption, qty),
    [selectedOption, qty]
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!customerName.trim() || !customerContact.trim()) {
      setError("Nama dan nomor WhatsApp wajib diisi.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: product.slug,
          optionValue: selectedOption.value,
          qty,
          customerName,
          customerContact,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal membuat invoice, coba lagi.");
        setLoading(false);
        return;
      }

      router.push(`/invoice/${data.invoice.code}`);
    } catch {
      setError("Terjadi kesalahan jaringan. Coba lagi.");
      setLoading(false);
    }
  }

  return (
    <div className="right-content">
      <div className="product-title">{product.name}</div>

      <label className="option-label">Pilih:</label>
      <select
        className="select-box"
        value={optionValue}
        onChange={(e) => setOptionValue(e.target.value)}
      >
        {product.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      <label className="option-label">Jumlah:</label>
      <input
        type="number"
        className="text-input"
        min={1}
        value={qty}
        onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
      />

      <label className="option-label">Harga:</label>
      <section className="price-box">
        <span className="price-display">{formatRupiah(totalPrice)}</span>
        {isGrosir && (
          <span className="grosir-status">🔥 YOO MASUK HARGA GROSIR CUY</span>
        )}
      </section>

      <button className="buy-button" onClick={() => setShowModal(true)}>
        BELI SEKARANG
      </button>

      {showModal && (
        <div className="modal-overlay" onClick={() => !loading && setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>Selesaikan Pesanan</h3>
            <p className="modal-summary">
              {product.name} &middot; {selectedOption.label} &middot; {qty}x
              <br />
              Total: <strong>{formatRupiah(totalPrice)}</strong> (
              {formatRupiah(unitPrice)}/item)
            </p>

            <form onSubmit={handleSubmit}>
              <label className="option-label">Nama</label>
              <input
                className="text-input"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama kamu"
              />

              <label className="option-label">Nomor WhatsApp</label>
              <input
                className="text-input"
                value={customerContact}
                onChange={(e) => setCustomerContact(e.target.value)}
                placeholder="08xxxxxxxxxx"
              />

              <label className="option-label">Catatan (opsional)</label>
              <input
                className="text-input"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="ID game, akun tujuan, dll"
              />

              {error && <p className="form-error">{error}</p>}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setShowModal(false)}
                  disabled={loading}
                >
                  Batal
                </button>
                <button className="buy-button" disabled={loading}>
                  {loading ? "Memproses..." : "Buat Invoice & Bayar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
