# ONISTORE (TypeScript / Next.js)

Rewrite penuh dari situs statis ONISTORE (HTML/CSS/JS biasa) menjadi aplikasi
**Next.js 14 + TypeScript**, dengan tampilan asli (warna, layout, font,
struktur kartu produk) dipertahankan, ditambah dua fitur baru:

1. **Bayar langsung di web** — checkout membuat *invoice* nyata, lalu bisa
   dibayar via **Midtrans Snap** (kalau kamu isi API key) atau otomatis
   fallback ke **transfer manual / QRIS** kalau Midtrans belum diaktifkan.
2. **Lacak Invoice** — halaman `/lacak-invoice` untuk pembeli cek status
   pesanan pakai kode invoice atau nomor WhatsApp, plus halaman `/admin`
   sederhana untuk kamu (penjual) mengubah status invoice.

## Menjalankan secara lokal

```bash
npm install
cp .env.example .env.local   # lalu edit sesuai kebutuhan
npm run dev
```

Buka http://localhost:3000

> Proyek ini dibuat tanpa akses internet di sisi saya, jadi `npm install`
> belum pernah dijalankan/divalidasi di sini. Setelah `npm install`, kalau
> ada error TypeScript kecil, itu biasanya karena versi paket — beri tahu
> saya pesan errornya dan saya bantu perbaiki.

## Struktur proyek

```
src/
  app/                  # Next.js App Router
    page.tsx            # Home
    allproduk/          # Semua produk + search
    premium/ cloud/ suntik/   # Halaman kategori
    produk/[slug]/       # Detail produk + form beli
    invoice/[code]/      # Halaman invoice (status & pembayaran)
    lacak-invoice/        # Tracker invoice untuk pembeli
    admin/                # Dashboard admin (ubah status invoice)
    api/
      orders/                        # POST -> buat invoice baru
      invoices/[code]/               # GET invoice
      invoices/[code]/confirm-manual # POST -> pembeli konfirmasi transfer
      invoices/[code]/admin          # POST -> admin ubah status (butuh secret)
      invoices/                      # GET ?query= untuk tracker / admin list
      payment/webhook/               # POST -> notifikasi Midtrans
  components/            # Header, Footer, ProductGrid, BuyPanel, dst.
  data/products.ts       # Katalog produk (ganti harga/varian di sini)
  lib/
    pricing.ts           # Logika harga bertingkat (grosir), sama seperti versi asli
    db.ts                # Penyimpanan invoice berbasis file JSON (data/orders.json)
    payment.ts            # Integrasi Midtrans Snap + info transfer manual
    invoice-code.ts        # Generator kode invoice (ONI-YYYYMMDD-XXXXXX)
  types/index.ts          # Semua tipe TypeScript (Product, Invoice, dst.)
data/orders.json          # "Database" invoice (JSON file)
public/images/            # Semua gambar produk yang ada di zip asli
```

## Alur pembelian

1. Pembeli buka `/produk/[slug]`, pilih varian & jumlah — harga terhitung
   otomatis persis seperti logika situs lama (harga turun kalau beli banyak).
2. Klik **BELI SEKARANG** → muncul form kecil (nama + no. WhatsApp) →
   `POST /api/orders` membuat invoice asli di `data/orders.json`.
3. Pembeli diarahkan ke `/invoice/[code]`:
   - Kalau Midtrans aktif → tombol **BAYAR SEKARANG** ke halaman Snap.
   - Kalau tidak → info transfer manual/QRIS + tombol **Saya Sudah Transfer**
     (status invoice berubah jadi `MENUNGGU_VERIFIKASI`).
4. Kamu (admin) verifikasi transfer secara manual lewat `/admin`, atau
   biarkan Midtrans webhook (`/api/payment/webhook`) mengubah status
   otomatis saat pembayaran online berhasil.
5. Pembeli bisa cek status kapan saja lewat `/lacak-invoice`.

## Mengaktifkan pembayaran Midtrans (opsional)

Kosongkan variabel ini → situs otomatis pakai mode transfer manual.
Isi keduanya → situs otomatis pakai Midtrans Snap:

```
MIDTRANS_SERVER_KEY=Mid-server-xxxxxxxxxxxx
MIDTRANS_CLIENT_KEY=Mid-client-xxxxxxxxxxxx
MIDTRANS_IS_PRODUCTION=false   # ganti true saat sudah live
```

Daftar akun & ambil key di https://dashboard.midtrans.com (sandbox gratis
untuk testing). Setelah live, set URL webhook di dashboard Midtrans ke:
`https://domainmu.com/api/payment/webhook`.

## Variabel lingkungan penting

| Variabel | Fungsi |
|---|---|
| `ADMIN_SECRET` | **Wajib diganti.** Password untuk `/admin` dan endpoint admin. |
| `NEXT_PUBLIC_WA_NUMBER` | Nomor WhatsApp CS di footer & tombol kontak. |
| `NEXT_PUBLIC_BANK_*`, `NEXT_PUBLIC_QRIS_IMAGE_URL` | Info rekening/QRIS untuk mode transfer manual. |
| `MIDTRANS_SERVER_KEY` / `MIDTRANS_CLIENT_KEY` | Aktifkan pembayaran online otomatis. |

## Catatan penting soal penyimpanan data

Invoice disimpan di `data/orders.json` (bukan database sungguhan) supaya
proyek ini bisa langsung jalan tanpa setup database. Ini **cocok untuk VPS /
hosting Node.js biasa** (`npm run start`), tapi **tidak cocok untuk hosting
serverless seperti Vercel** karena filesystem-nya sementara (data bisa
hilang). Untuk produksi skala besar, ganti isi `src/lib/db.ts` dengan
database sungguhan (Postgres/Supabase/SQLite di volume persisten) — semua
halaman & API route lain tidak perlu diubah karena hanya memanggil fungsi
dari file ini.

## Data harga & varian produk

Karena file produk asli di zip sebagian besar kosong (hanya 2 dari puluhan
halaman produk yang benar-benar terisi), harga & varian di
`src/data/products.ts` untuk sebagian besar produk memakai **nilai contoh**
yang meniru struktur template aslinya. **Silakan edit langsung di file
tersebut** untuk memasukkan harga/varian asli tiap produk.

## Menyesuaikan tampilan

Semua CSS asli (warna `#0f172a` / `#ff6a3d`, layout header/footer/kartu)
dipindahkan apa adanya ke `src/app/globals.css`, ditambah beberapa kelas baru
untuk modal checkout, halaman invoice, tracker, dan admin — memakai palet
warna yang sama supaya menyatu dengan tampilan asli.

## Build untuk produksi

```bash
npm run build
npm run start
```
