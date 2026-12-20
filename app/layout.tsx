import type { Metadata } from "next";
import { Anton, Poppins } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { SITE } from "@/lib/site";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-body",
  display: "swap",
});

const TITLE = "Satinados Kush House — Smoke shop · envíos a toda Colombia";
const DESCRIPTION =
  "Satinados Kush House (SKH): parafernalia y línea CBD. Pipas, bongs, grinders, papeles, vaporizadores y más. Envíos a toda Colombia. Mayores de 18 años.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: TITLE,
    template: "%s | Satinados Kush House",
  },
  description: DESCRIPTION,
  applicationName: "Satinados Kush House",
  keywords: [
    "smoke shop Colombia",
    "parafernalia",
    "pipas",
    "bongs",
    "grinders",
    "vaporizadores",
    "CBD Colombia",
    "Satinados Kush House",
    "SKH",
    "+18",
  ],
  creator: "marzaslab.com",
  authors: [{ name: "Satinados Kush House" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: SITE.baseUrl,
    siteName: "Satinados Kush House",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "shopping",
  other: {
    "geo.region": "CO-VAC",
    "geo.placename": "Valle del Cauca, Colombia",
  },
};

export const viewport = { themeColor: "#FDB813" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="bg-white font-body text-ink antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
