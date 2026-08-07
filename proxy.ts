import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * English is the default locale and stays unprefixed in the URL bar
 * (e.g. /leistungen). Requests are rewritten internally to /en/... so the
 * app/[lang] route tree can resolve them. German is explicit (/de/...)
 * and passes through untouched.
 *
 * An x-locale request header is also set so that special files without
 * access to route params (e.g. not-found.tsx) can still read the locale.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isGerman = pathname === "/de" || pathname.startsWith("/de/");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", isGerman ? "de" : "en");

  if (isGerman) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname}`;
  return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    // Skip Next internals, API routes, the dot-less opengraph-image route,
    // and — importantly — anything that looks like a static file (has a
    // dot in the last segment), which covers everything under public/
    // (public/images/*, public/logo/*, favicon.ico, manifest.webmanifest,
    // sitemap.xml, robots.txt, ...) without having to name each one.
    "/((?!_next|api|opengraph-image|.*\\..*).*)",
  ],
};
