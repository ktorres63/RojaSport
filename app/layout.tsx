import type { Metadata } from "next";
import { Archivo_Black, Instrument_Sans } from "next/font/google";
import { CartProvider } from "@/components/cart/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const displayFont = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo-black",
  display: "swap",
});

const bodyFont = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ROJASPORT — Ropa deportiva de alta calidad",
    template: "%s — ROJASPORT",
  },
  description:
    "Ropa deportiva de YoungLA y Gymshark en Arequipa. Prendas para entrenar en serio, compra asistida por WhatsApp y recojo en tienda.",
  applicationName: "ROJASPORT",
  keywords: [
    "ropa deportiva",
    "sportswear",
    "Perú",
    "Arequipa",
    "ROJASPORT",
    "YoungLA",
    "Gymshark",
    "pantalones",
    "polos",
    "entrenamiento",
  ],
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "ROJASPORT",
    title: "ROJASPORT — Ropa deportiva de alta calidad",
    description:
      "Ropa de YoungLA y Gymshark en Arequipa. Compra asistida por WhatsApp y recojo en tienda.",
    images: [
      {
        url: "/images/logo-sign.jpg",
        width: 1040,
        height: 690,
        alt: "Letrero ROJASPORT, ropa de alta calidad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ROJASPORT — Ropa deportiva de alta calidad",
    description:
      "Ropa de YoungLA y Gymshark en Arequipa. Compra asistida por WhatsApp.",
    images: ["/images/logo-sign.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${displayFont.variable} ${bodyFont.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-bone">
        <CartProvider>
          <a
            href="#contenido"
            className="sr-only z-[100] bg-crimson px-4 py-3 text-sm font-semibold text-bone focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Saltar al contenido
          </a>
          <SiteHeader />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  );
}
