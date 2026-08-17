"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ManualPaymentActions({ code }: { code: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/invoices/${code}/confirm-manual`, {
        method: "POST",
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Gagal mengonfirmasi pembayaran.");
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Terjadi kesalahan jaringan.");
      setLoading(false);
    }
  }

  return (
    <div style={{ marginTop: 14 }}>
      {error && <p className="form-error">{error}</p>}
      <button className="buy-button" onClick={confirm} disabled={loading}>
        {loading ? "Mengirim..." : "Saya Sudah Transfer"}
      </button>
    </div>
  );
}
