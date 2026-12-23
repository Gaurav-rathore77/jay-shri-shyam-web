import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { StructuredData } from "@/components/common/StructuredData";
import { WhatsAppFloatingButton } from "@/components/common/WhatsAppFloatingButton";
import { Footer } from "@/components/layout/Footer";
import { GetCallTab } from "@/components/layout/GetCallTab";
import { Navbar } from "@/components/layout/Navbar";
import { getSiteContent } from "@/data/localized";
import { siteConfig } from "@/data/site";
import { getLang, htmlLang } from "@/lib/i18n";
import { ogImage, ogImageAlt, siteUrl } from "@/lib/metadata";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | Transport & Logistics Across India`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "transport service in Delhi",
    "all India transport service",
    "goods transportation services",
    "truck transportation",
    "packers and movers",
    "commercial transportation",
    "logistics services in India",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} | Transport & Logistics Across India`,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
    url: `${siteUrl}/`,
    siteName: siteConfig.name,
    images: [{ url: ogImage, width: 1200, height: 630, alt: ogImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Transport & Logistics Across India`,
    description: siteConfig.description,
    images: [ogImage],
  },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173A6B",
  colorScheme: "light",
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const lang = await getLang();
  const { navigation } = getSiteContent(lang);
  const skipLabel = lang === "hi" ? "मुख्य सामग्री पर जाएं" : "Skip to content";

  return (
    <html lang={htmlLang(lang)} className={`${jakarta.variable} ${devanagari.variable}`}>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-orange focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white focus:shadow-lift"
        >
          {skipLabel}
        </a>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
        <StructuredData lang={lang} />
        <Navbar lang={lang} navigation={navigation} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer lang={lang} />
        <WhatsAppFloatingButton lang={lang} />
        <GetCallTab lang={lang} />
      </body>
    </html>
  );
}
