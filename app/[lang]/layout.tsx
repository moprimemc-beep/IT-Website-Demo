import type { Metadata, Viewport } from "next";
import { poppins, inter, jetbrainsMono } from "@/lib/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE } from "@/lib/constants";
import { LOCALES, resolveLocale } from "@/lib/i18n";
import { getDictionary } from "@/dictionaries";
import "../globals.css";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);
  const url = lang === "en" ? SITE.url : `${SITE.url}/de`;

  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: `${SITE.shortName} – ${SITE.claim}`,
      template: `%s – ${dict.meta.titleSuffix}`,
    },
    description: dict.meta.defaultDescription,
    alternates: {
      canonical: url,
      languages: {
        en: SITE.url,
        de: `${SITE.url}/de`,
        "x-default": SITE.url,
      },
    },
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : "de_DE",
      url,
      siteName: SITE.shortName,
      title: `${SITE.shortName} – ${SITE.claim}`,
      description: dict.meta.defaultDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE.shortName} – ${SITE.claim}`,
      description: dict.meta.defaultDescription,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
  colorScheme: "dark",
  themeColor: "#070a14",
};

export default async function RootLayout({ children, params }: Props) {
  const lang = resolveLocale((await params).lang);
  const dict = getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-bg-deep font-body text-paper antialiased">
        <a href="#main-content" className="skip-link">
          {dict.skipLink}
        </a>
        <Navbar lang={lang} dict={dict} />
        <main id="main-content" className="flex-1 pt-18">
          {children}
        </main>
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
