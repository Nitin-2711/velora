import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActions } from "@/components/layout/MobileActions";
import { AnalyticsBridge } from "@/components/layout/AnalyticsBridge";
import { RevealController } from "@/components/motion/RevealController";

const display = Cormorant_Garamond({
  variable: "--font-display-family",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body-family",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Velora Bareilly | Premium Chocolate Desserts & Café in Model Town",
    template: "%s | Velora Bareilly",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Velora Bareilly",
    "Velora Cafe Bareilly",
    "dessert cafe in Bareilly",
    "chocolate desserts in Bareilly",
    "Dubai Kunafa in Bareilly",
    "mini pancakes in Bareilly",
    "coffee in Model Town Bareilly",
    "dessert shop in Model Town Bareilly",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: "Velora Bareilly | Life Tastes Better Here",
    description: siteConfig.description,
    images: [
      {
        url: "/images/brand/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Velora by The Mark Chocolataria, Bareilly",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Velora Bareilly | Life Tastes Better Here",
    description: siteConfig.description,
    images: ["/images/brand/og-cover.svg"],
  },
  robots: { index: true, follow: true },
  category: "food",
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Bareilly",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-ivory text-espresso antialiased">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="pb-20 md:pb-0">
          {children}
        </main>
        <Footer />
        <MobileActions />
        <AnalyticsBridge />
        <RevealController />
      </body>
    </html>
  );
}
