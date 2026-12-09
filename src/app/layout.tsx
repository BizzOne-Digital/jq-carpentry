import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { business } from "@/config/business";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { MobileContactBar } from "@/components/shared/MobileContactBar";
import { MotionProvider } from "@/components/shared/AnimatedSection";
import { JsonLd, businessJsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: { default: `${business.name} | Kitchen & Bathroom Remodeling, Tile & Custom Cabinets`, template: `%s | ${business.name}` },
  description: business.description,
  applicationName: business.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#101E2C", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="pb-[calc(64px+env(safe-area-inset-bottom))] md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <MotionProvider>
          <TopBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
          <MobileContactBar />
        </MotionProvider>
        <JsonLd data={businessJsonLd()} />
      </body>
    </html>
  );
}
