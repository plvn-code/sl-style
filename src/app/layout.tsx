import type { Metadata, Viewport } from "next";
import { Commissioner } from "next/font/google";
import { Suspense } from "react";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import "./globals.css";

// onebyone.ua is set in TT Norms Pro (a paid TypeType font). Commissioner is its closest free twin with
// Cyrillic: same geometric grotesk construction and widths. Licensed TT Norms Pro can replace it later.
const sans = Commissioner({ subsets: ["latin", "cyrillic"], weight: ["200", "300", "400", "500", "600"], variable: "--font-sans", display: "swap" });

const description =
  "СТИЛЬ — жіночий одяг і чоловічий одяг CLIMBER B.C.: пальта, пуховики, трикотаж з вовни та кашеміру, костюми, джинси. Усе в наявності, швидка доставка по Україні, є обмін. Магазин у Славуті, вул. Соборності, 26.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "СТИЛЬ — жіночий і чоловічий одяг · Славута", template: "%s — СТИЛЬ" },
  description,
  openGraph: { title: "СТИЛЬ — стильні образи на кожен день", description, locale: "uk_UA", type: "website" },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={sans.variable}>
      <body>
        <StoreProvider>
          <a href="#main" className="skip">
            До змісту
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
          <Suspense>
            <Reveal />
          </Suspense>
        </StoreProvider>
      </body>
    </html>
  );
}
