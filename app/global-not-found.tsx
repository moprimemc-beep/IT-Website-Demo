import { headers } from "next/headers";
import { poppins, inter, jetbrainsMono } from "@/lib/fonts";
import { NotFoundBody } from "@/components/sections/NotFoundBody";
import { getDictionary } from "@/dictionaries";
import { isLocale, DEFAULT_LOCALE } from "@/lib/i18n";
import "./globals.css";

export const metadata = {
  title: "404",
  robots: { index: false, follow: true },
};

// Bypasses the normal app/[lang]/layout.tsx tree entirely (there's no
// single static root layout to compose a 404 page from, since ours is a
// dynamic [lang] segment), so it renders its own complete <html>/<body>
// document, fonts, and stylesheet. Handles URLs that don't match any route
// at all; app/[lang]/not-found.tsx handles explicit notFound() calls from
// within an already-matched route (e.g. an unknown blog slug).
export default async function GlobalNotFound() {
  const headersList = await headers();
  const headerLocale = headersList.get("x-locale");
  const lang = headerLocale && isLocale(headerLocale) ? headerLocale : DEFAULT_LOCALE;
  const dict = getDictionary(lang);

  return (
    <html lang={lang} className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-bg-deep font-body text-paper antialiased">
        <NotFoundBody lang={lang} dict={dict} />
      </body>
    </html>
  );
}
