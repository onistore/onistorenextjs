import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONISTORE - Home",
  description:
    "ONISTORE menyediakan berbagai produk digital: top up game, suntik sosial media, cloud, dan lainnya.",
  keywords: [
    "top up game",
    "suntik follower",
    "produk digital",
    "cloud",
    "premium",
    "onistore",
  ],
  icons: {
    icon: "/images/logo-store.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
