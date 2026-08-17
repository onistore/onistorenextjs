import { Product, ProductOption } from "@/types";

/**
 * Default pricing tiers, ported 1:1 from the original site's product-detail
 * template (allproduk/*/index.html used the exact same hargaMap on every
 * product page it had filled in). Edit per-product below if you want
 * different real prices / options for each item.
 */
function defaultOptions(): ProductOption[] {
  return [
    {
      value: "1m-seller",
      label: "1 Bulan Akun Store",
      tiers: [
        { minQty: 1, price: 3000 },
        { minQty: 6, price: 2500 },
        { minQty: 12, price: 2000 },
      ],
    },
    {
      value: "1y-seller",
      label: "1 Tahun Akun Store",
      tiers: [
        { minQty: 1, price: 8000 },
        { minQty: 6, price: 7500 },
        { minQty: 12, price: 7000 },
      ],
    },
    {
      value: "1y-buyer",
      label: "1 Tahun Akun Sendiri",
      tiers: [
        { minQty: 1, price: 10000 },
        { minQty: 6, price: 9500 },
        { minQty: 12, price: 9000 },
      ],
    },
  ];
}

function cloudOptions(): ProductOption[] {
  return [
    {
      value: "bulanan",
      label: "Paket Bulanan",
      tiers: [
        { minQty: 1, price: 25000 },
        { minQty: 3, price: 23000 },
        { minQty: 6, price: 20000 },
      ],
    },
    {
      value: "tahunan",
      label: "Paket Tahunan",
      tiers: [
        { minQty: 1, price: 250000 },
        { minQty: 3, price: 230000 },
      ],
    },
  ];
}

function suntikOptions(): ProductOption[] {
  return [
    {
      value: "reguler",
      label: "Reguler (per 100)",
      tiers: [
        { minQty: 1, price: 5000 },
        { minQty: 6, price: 4500 },
        { minQty: 12, price: 4000 },
      ],
    },
    {
      value: "premium",
      label: "Premium / Real Active (per 100)",
      tiers: [
        { minQty: 1, price: 9000 },
        { minQty: 6, price: 8500 },
        { minQty: 12, price: 8000 },
      ],
    },
  ];
}

const DESC_PREMIUM = [
  "Bayar terlebih dahulu",
  "Private Akun",
  "Garansi 2 Bulan untuk 1 Tahun Akun Store",
  "Garansi 1 Minggu untuk 1 Bulan Akun Store",
  "Dilarang otak atik billing",
  "Unlink akun = garansi hangus",
];

const DESC_GAME = [
  "Proses top up otomatis setelah pembayaran terkonfirmasi",
  "Pastikan ID & Server sudah benar sebelum checkout",
  "Item / diamond tidak dapat dibatalkan setelah masuk akun",
  "Kendala top up silakan hubungi CS melalui WhatsApp",
];

const DESC_CLOUD = [
  "Setup dilakukan setelah pembayaran dikonfirmasi",
  "Garansi penuh selama masa aktif paket",
  "Spesifikasi & detail teknis dapat disesuaikan, hubungi CS",
  "Dilarang menyalahgunakan layanan untuk aktivitas ilegal",
];

const DESC_SUNTIK = [
  "Proses 1x24 jam setelah pembayaran dikonfirmasi",
  "Akun/target wajib publik (tidak private) selama proses",
  "Tidak menjamin retensi 100% untuk paket reguler",
  "Garansi refill 7 hari untuk paket premium",
];

export const PRODUCTS: Product[] = [
  // ===== All Produk / Top Up Game =====
  { slug: "mobile-legends", name: "Mobile Legends", category: "allproduk", image: "mobile-legends.png", description: DESC_GAME, options: defaultOptions(), popular: true },
  { slug: "free-fire", name: "Free Fire", category: "allproduk", image: "free-fire.png", description: DESC_GAME, options: defaultOptions(), popular: true },
  { slug: "valorant", name: "Valorant", category: "allproduk", image: "valorant.png", description: DESC_GAME, options: defaultOptions() },
  { slug: "genshin-impact", name: "Genshin Impact", category: "allproduk", image: "genshin-impact.png", description: DESC_GAME, options: defaultOptions() },
  { slug: "honor-of-kings", name: "Honor of Kings", category: "allproduk", image: "honor-of-kings.png", description: DESC_GAME, options: defaultOptions() },
  { slug: "point-blank", name: "Point Blank", category: "allproduk", image: "point-blank.png", description: DESC_GAME, options: defaultOptions() },
  { slug: "clash-of-clans", name: "Clash of Clans", category: "allproduk", image: "clash-of-clans.png", description: DESC_GAME, options: defaultOptions() },

  // ===== App Premium =====
  { slug: "alight-motion", name: "Alight Motion", category: "premium", image: "alight-motion.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "amazon-prime-video", name: "Amazon Prime Video", category: "premium", image: "amazon-prime-video.png", description: DESC_PREMIUM, options: defaultOptions(), popular: true },
  { slug: "bstation", name: "Bstation", category: "premium", image: "bstation.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "canva-pro", name: "Canva Pro", category: "premium", image: "canva.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "capcut-pro", name: "CapCut Pro", category: "premium", image: "capcut-pro.png", description: DESC_PREMIUM, options: defaultOptions(), popular: true },
  { slug: "chatgpt-plus", name: "ChatGPT Plus", category: "premium", image: "chatgpt.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "crunchyroll", name: "Crunchyroll", category: "premium", image: "crunchyroll.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "disney-hotstar", name: "Disney Hotstar", category: "premium", image: "disney-hotstar.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "fizzo", name: "Fizzo", category: "premium", image: "fizzo.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "getcontact", name: "GetContact", category: "premium", image: "getcontact.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "loklok", name: "Loklok", category: "premium", image: "loklok.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "netflix", name: "Netflix", category: "premium", image: "netflix.png", description: DESC_PREMIUM, options: defaultOptions(), popular: true },
  { slug: "picsart", name: "PicsArt", category: "premium", image: "picsart.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "scribd", name: "Scribd", category: "premium", image: "scribd.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "spotify", name: "Spotify", category: "premium", image: "spotify.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "vidio", name: "Vidio", category: "premium", image: "vidio.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "vision", name: "Vision+", category: "premium", image: "vision.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "viu", name: "VIU", category: "premium", image: "viu.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "wattpad", name: "Wattpad", category: "premium", image: "wattpad.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "webtoon", name: "Webtoon", category: "premium", image: "webtoon.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "wetv", name: "WeTV", category: "premium", image: "wetv.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "wink", name: "Wink", category: "premium", image: "wink.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "youku", name: "Youku", category: "premium", image: "youku.png", description: DESC_PREMIUM, options: defaultOptions() },
  { slug: "youtube-premium", name: "YouTube Premium", category: "premium", image: "youtube-premium.png", description: DESC_PREMIUM, options: defaultOptions(), popular: true },
  { slug: "zoom", name: "Zoom", category: "premium", image: "zoom.png", description: DESC_PREMIUM, options: defaultOptions() },

  // ===== Cloud =====
  { slug: "deploy-website", name: "Deploy Website", category: "cloud", image: "deploy-web.png", description: DESC_CLOUD, options: cloudOptions() },
  { slug: "domain", name: "Domain", category: "cloud", image: "domain.png", description: DESC_CLOUD, options: cloudOptions() },
  { slug: "rdp", name: "Remote Desktop Protocol", category: "cloud", image: "rdp.png", description: DESC_CLOUD, options: cloudOptions() },
  { slug: "vpn", name: "VPN", category: "cloud", image: "vpn.png", description: DESC_CLOUD, options: cloudOptions() },
  { slug: "vps", name: "Virtual Private Server", category: "cloud", image: "vps.png", description: DESC_CLOUD, options: cloudOptions() },
  { slug: "service-pterodactyl", name: "Service Pterodactyl", category: "cloud", image: "service-pterodactyl.png", description: DESC_CLOUD, options: cloudOptions() },

  // ===== Suntik Sosmed =====
  { slug: "instagram", name: "Instagram Suntik", category: "suntik", image: "instagram-suntik.png", description: DESC_SUNTIK, options: suntikOptions(), popular: true },
  { slug: "tiktok", name: "TikTok Suntik", category: "suntik", image: "tiktok-suntik.png", description: DESC_SUNTIK, options: suntikOptions() },
  { slug: "youtube", name: "YouTube Suntik", category: "suntik", image: "youtube-suntik.png", description: DESC_SUNTIK, options: suntikOptions() },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getPopularProducts(): Product[] {
  return PRODUCTS.filter((p) => p.popular);
}
