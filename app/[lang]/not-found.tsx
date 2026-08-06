import { headers } from "next/headers";
import { NotFoundBody } from "@/components/sections/NotFoundBody";
import { getDictionary } from "@/dictionaries";
import { isLocale, DEFAULT_LOCALE } from "@/lib/i18n";

// Handles explicit notFound() calls thrown from within an already-matched
// app/[lang]/* route (e.g. an unknown blog or job slug). This file does not
// receive route params, so the locale set by proxy.ts is read from headers
// instead — see app/global-not-found.tsx for the "URL matches no route at
// all" case, which needs its own full <html> document for the same reason.
export default async function NotFound() {
  const headersList = await headers();
  const headerLocale = headersList.get("x-locale");
  const lang = headerLocale && isLocale(headerLocale) ? headerLocale : DEFAULT_LOCALE;
  const dict = getDictionary(lang);

  return <NotFoundBody lang={lang} dict={dict} />;
}
