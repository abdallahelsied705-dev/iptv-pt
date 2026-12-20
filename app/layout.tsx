import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { siteConfig } from "@/config/site";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { ScrollToTop } from "@/components/scroll-to-top";
import { CookieBanner } from "@/components/cookie-banner";
import { GoogleAnalytics } from "@/components/google-analytics";
import { ConsentedAnalytics } from "@/components/consented-analytics";
import { ChristmasPromo } from "@/components/christmas-promo";
import { PROMO } from "@/lib/promo-config";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.brand}` },
  description: siteConfig.description,
  // Deixa o Google mostrar a miniatura grande da página nos resultados (sem isto pode escolher uma pequena ou nenhuma).
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brand,
    title: "IPTV PT | Futebol em direto, filmes e séries",
    description: "Mais de 25.000 canais, futebol em direto, filmes e séries em 4K. Planos desde 15€/mês, sem fidelização e com apoio em português.",
    images: [{ url: "/og/share", width: 1200, height: 630, type: "image/png", alt: "IPTV Portugal (IPTV PT) — futebol em direto, cinema a pedido e planos desde 15€/mês" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPTV PT | Futebol em direto, filmes e séries",
    description: "Mais de 25.000 canais, filmes e séries em 4K, desde 15€/mês.",
    images: ["/og/share"],
  },
  // Ícones pequenos (o logo-icon.png original tem 1254px/187KB e era descarregado em todas as páginas).
  icons: {
    // /favicon.ico (16/32/48) vem de app/favicon.ico automaticamente.
    icon: [{ url: "/icon-192.png", type: "image/png", sizes: "192x192" }],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#081426",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-PT" className={geist.variable} suppressHydrationWarning>
      <head>
        {/* Evita o flash de cores: aplica o tema de Natal antes da primeira pintura. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(${PROMO.enabled}&&Date.now()<${new Date(PROMO.endsAt).getTime()}){var d=document.documentElement;d.dataset.xmas="a";try{if(!sessionStorage.getItem("xmas-banner-closed"))d.style.setProperty("--promo-h","40px")}catch(e){}}`,
          }}
        />
      </head>
      <body>
        {children}
        <WhatsAppFloat />
        <ScrollToTop />
        <CookieBanner />
        <GoogleAnalytics />
        <ConsentedAnalytics />
        <ChristmasPromo />
      </body>
    </html>
  );
}
