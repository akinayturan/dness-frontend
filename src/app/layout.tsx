import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store";
import { Header, Footer } from "@/components/shell";

export const metadata: Metadata = {
  title: {
    default: "Dness Butik — Küçük detaylar, kocaman mutluluklar.",
    template: "%s | Dness Butik",
  },
  description:
    "Takı, saç aksesuarları ve küçük mutluluklar. Dness Butik’in özenle seçilmiş koleksiyonunu keşfet.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" data-scroll-behavior="smooth">
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
      </head>
      <body>
        <StoreProvider>
          <a className="skip-link" href="#main">
            İçeriğe geç
          </a>
          <Header />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
