import type { Metadata, Viewport } from "next";
import { poppins, inter, jetbrainsMono } from "@/lib/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.shortName} – ${SITE.claim}`,
    template: `%s – ${SITE.shortName}`,
  },
  description: SITE.description,
  keywords: [
    "IT-Dienstleister Mannheim",
    "Softwareentwicklung",
    "Cloud Solutions",
    "Cyber Security",
    "KI Beratung",
    "IT Consulting",
  ],
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.shortName,
    title: `${SITE.shortName} – ${SITE.claim}`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.shortName} – ${SITE.claim}`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
  colorScheme: "dark",
  themeColor: "#070a14",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="de"
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-bg-deep font-body text-paper antialiased">
        <a href="#main-content" className="skip-link">
          Zum Inhalt springen
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 pt-18">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
