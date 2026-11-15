import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/store-context";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = new URL(getSiteUrl());

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${site.nome} — Materiais de construção em ${site.cidade}`,
    template: `%s | ${site.nome}`,
  },
  description:
    "Cimento, areia, tijolo, tintas, elétrica, hidráulica e muito mais. Monte sua lista e receba o orçamento pelo WhatsApp. 3 lojas em Francisco Morato/SP.",
  keywords: [
    "materiais de construção",
    "Francisco Morato",
    "depósito de materiais",
    "cimento",
    "areia",
    "tijolo",
    "orçamento de materiais",
    "Depósito Ebenezer",
  ],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
    title: `${site.nome} — Materiais de construção em ${site.cidade}`,
    description:
      "Monte sua lista e receba o orçamento pelo WhatsApp. 3 lojas em Francisco Morato/SP.",
    images: ["/android-chrome-512x512.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#265591",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen font-sans">
        <StoreProvider>
          <a
            href="#conteudo"
            className="sr-only rounded-lg bg-brand-800 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
          >
            Pular para o conteúdo
          </a>
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
