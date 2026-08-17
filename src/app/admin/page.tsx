"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Invoice, InvoiceStatus } from "@/types";
import { formatRupiah } from "@/lib/pricing";
import StatusBadge from "@/components/StatusBadge";

const STATUSES: InvoiceStatus[] = [
  "MENUNGGU_PEMBAYARAN",
  "MENUNGGU_VERIFIKASI",
  "DIBAYAR",
  "DIPROSES",
  "SELESAI",
  "DIBATALKAN",
];

export default function AdminPage() {
  const [secret, setSecret] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("onistore_admin_secret") : null;
    if (saved) {
      setSecret(saved);
      setUnlocked(true);
    }
  }, []);

  useEffect(() => {
    if (unlocked) void loadInvoices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlocked]);

  async function loadInvoices() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/invoices`, {
        headers: { "x-admin-secret": secret },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memuat data. Cek secret kamu.");
        setUnlocked(false);
        localStorage.removeItem("onistore_admin_secret");
      } else {
        setInvoices(data.invoices);
      }
    } catch {
      setError("Terjadi kesalahan jaringan.");
    } finally {
      setLoading(false);
    }
  }

  function handleUnlock(e: FormEvent) {
    e.preventDefault();
    if (!secret.trim()) return;
    localStorage.setItem("onistore_admin_secret", secret.trim());
    setUnlocked(true);
  }

  async function updateStatus(code: string, status: InvoiceStatus) {
    setError(null);
    const res = await fetch(`/api/invoices/${code}/admin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-secret": secret,
      },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Gagal memperbarui status.");
      return;
    }
    setInvoices((prev) => prev.map((inv) => (inv.code === code ? data.invoice : inv)));
  }

  if (!unlocked) {
    return (
      <div className="tracker-container">
        <h2 className="page-heading" style={{ padding: 0 }}>Admin Login</h2>
        <form className="tracker-form" onSubmit={handleUnlock}>
          <input
            className="text-input"
            style={{ marginBottom: 0 }}
            type="password"
            placeholder="ADMIN_SECRET"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
          />
          <button className="buy-button" style={{ width: "auto" }}>Masuk</button>
        </form>
        {error && <p className="form-error">{error}</p>}
      </div>
    );
  }

  return (
    <div className="admin-container">
      <h2 className="page-heading" style={{ padding: 0 }}>Admin - Daftar Invoice</h2>
      {error && <p className="form-error">{error}</p>}
      {loading ? (
        <p>Memuat...</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Produk</th>
              <th>Pembeli</th>
              <th>Total</th>
              <th>Status</th>
              <th>Ubah Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.code}>
                <td>
                  <Link href={`/invoice/${inv.code}`}>{inv.code}</Link>
                </td>
                <td>
                  {inv.productName}
                  <br />
                  <small>{inv.optionLabel} x{inv.qty}</small>
                </td>
                <td>
                  {inv.customerName}
                  <br />
                  <small>{inv.customerContact}</small>
                </td>
                <td>{formatRupiah(inv.totalPrice)}</td>
                <td>
                  <StatusBadge status={inv.status} />
                </td>
                <td>
                  <select
                    value={inv.status}
                    onChange={(e) => updateStatus(inv.code, e.target.value as InvoiceStatus)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {!loading && invoices.length === 0 && (
        <p className="empty-state">Belum ada invoice.</p>
      )}
    </div>
  );
}
