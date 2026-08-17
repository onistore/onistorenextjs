import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInvoiceByCode } from "@/lib/db";
import { formatRupiah } from "@/lib/pricing";
import { manualPaymentInfo } from "@/lib/payment";
import StatusBadge from "@/components/StatusBadge";
import ManualPaymentActions from "@/components/ManualPaymentActions";

export const metadata: Metadata = { title: "Invoice - ONISTORE" };
export const dynamic = "force-dynamic";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || "6283896816700";

export default async function InvoicePage({
  params,
}: {
  params: { code: string };
}) {
  const invoice = await getInvoiceByCode(params.code);
  if (!invoice) notFound();

  const bank = manualPaymentInfo();
  const waMessage = encodeURIComponent(
    `Halo, saya ingin menanyakan invoice ${invoice.code} (${invoice.productName}).`
  );

  return (
    <div className="invoice-container">
      <div className="invoice-header">
        <div>
          <div className="invoice-code">{invoice.code}</div>
          <div className="invoice-date">Dibuat {formatDate(invoice.createdAt)}</div>
        </div>
        <StatusBadge status={invoice.status} />
      </div>

      <div className="invoice-row">
        <span>Produk</span>
        <span>{invoice.productName}</span>
      </div>
      <div className="invoice-row">
        <span>Varian</span>
        <span>{invoice.optionLabel}</span>
      </div>
      <div className="invoice-row">
        <span>Jumlah</span>
        <span>{invoice.qty}</span>
      </div>
      <div className="invoice-row">
        <span>Harga Satuan</span>
        <span>{formatRupiah(invoice.unitPrice)}</span>
      </div>
      <div className="invoice-row">
        <span>Nama Pembeli</span>
        <span>{invoice.customerName}</span>
      </div>
      <div className="invoice-row">
        <span>Kontak</span>
        <span>{invoice.customerContact}</span>
      </div>
      {invoice.notes && (
        <div className="invoice-row">
          <span>Catatan</span>
          <span>{invoice.notes}</span>
        </div>
      )}

      <div className="invoice-total">
        <span>Total</span>
        <span>{formatRupiah(invoice.totalPrice)}</span>
      </div>

      {invoice.status === "MENUNGGU_PEMBAYARAN" && invoice.paymentMethod === "MIDTRANS" && (
        <div className="payment-box">
          <h4>Pembayaran Online</h4>
          <p>Selesaikan pembayaran melalui halaman pembayaran Midtrans berikut.</p>
          {invoice.paymentUrl ? (
            <a
              className="buy-button"
              style={{ display: "block", textAlign: "center", marginTop: 12 }}
              href={invoice.paymentUrl}
              target="_blank"
              rel="noreferrer"
            >
              BAYAR SEKARANG
            </a>
          ) : (
            <p className="form-error">
              Link pembayaran belum tersedia, silakan hubungi CS.
            </p>
          )}
        </div>
      )}

      {invoice.status === "MENUNGGU_PEMBAYARAN" && invoice.paymentMethod === "MANUAL" && (
        <div className="payment-box">
          <h4>Transfer Manual</h4>
          <p>
            Transfer tepat sebesar <strong>{formatRupiah(invoice.totalPrice)}</strong> ke:
          </p>
          <div className="invoice-row">
            <span>Bank</span>
            <span>{bank.bankName}</span>
          </div>
          <div className="invoice-row">
            <span>No. Rekening</span>
            <span>{bank.accountNumber}</span>
          </div>
          <div className="invoice-row">
            <span>Atas Nama</span>
            <span>{bank.accountName}</span>
          </div>
          {bank.qrisImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={bank.qrisImageUrl} alt="QRIS" className="qris-image" />
          )}
          <ManualPaymentActions code={invoice.code} />
        </div>
      )}

      {invoice.status === "MENUNGGU_VERIFIKASI" && (
        <div className="payment-box">
          <h4>Menunggu Verifikasi</h4>
          <p>
            Terima kasih, konfirmasi pembayaranmu sudah kami terima. Admin
            akan memverifikasi transfer dan memperbarui status invoice ini.
          </p>
        </div>
      )}

      {(invoice.status === "DIBAYAR" ||
        invoice.status === "DIPROSES" ||
        invoice.status === "SELESAI") && (
        <div className="payment-box">
          <h4>Status Pesanan</h4>
          <p>
            {invoice.status === "SELESAI"
              ? "Pesananmu sudah selesai diproses. Terima kasih sudah belanja di ONISTORE!"
              : "Pembayaran diterima, pesananmu sedang kami proses."}
          </p>
        </div>
      )}

      {invoice.status === "DIBATALKAN" && (
        <div className="payment-box">
          <h4>Invoice Dibatalkan</h4>
          <p>Invoice ini dibatalkan. Hubungi CS jika ini tidak sesuai.</p>
        </div>
      )}

      <div className="payment-box">
        <h4>Riwayat Status</h4>
        <ul className="history-list">
          {invoice.history.map((h, i) => (
            <li key={i}>
              <StatusBadge status={h.status} />
              {h.note ? ` — ${h.note}` : ""}
              <span className="history-at">{formatDate(h.at)}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        className="secondary-button"
        style={{ display: "block", textAlign: "center", marginTop: 16 }}
        href={`https://wa.me/${WA_NUMBER}?text=${waMessage}`}
        target="_blank"
        rel="noreferrer"
      >
        Hubungi CS via WhatsApp
      </a>
    </div>
  );
}
