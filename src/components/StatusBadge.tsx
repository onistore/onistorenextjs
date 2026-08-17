import { InvoiceStatus } from "@/types";

const LABELS: Record<InvoiceStatus, string> = {
  MENUNGGU_PEMBAYARAN: "Menunggu Pembayaran",
  MENUNGGU_VERIFIKASI: "Menunggu Verifikasi",
  DIBAYAR: "Dibayar",
  DIPROSES: "Diproses",
  SELESAI: "Selesai",
  DIBATALKAN: "Dibatalkan",
};

export default function StatusBadge({ status }: { status: InvoiceStatus }) {
  return (
    <span className={`status-badge status-${status}`}>{LABELS[status]}</span>
  );
}
